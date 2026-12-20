/* ai.js — Claude vision calls (through the /claude Pages Function) and the
 * barcode lookup chain. All parsing is defensive: the UI never trusts a reply
 * it couldn't parse, and falls back to manual search. */
import { AXES } from "./data.js";
import { Store } from "./store.js";
import { findByName } from "./engine.js";

const AXIS_KEYS = AXES.map(a => a.id).join(",");
const GIN_SCHEMA = `{"name":string,"distillery":string,"country":string,"style":"London Dry"|"Contemporary"|"Plymouth"|"Old Tom"|"Navy Strength"|"Genever"|"Flavoured"|"Sloe","abv":number,"botanicals":string[],"profile":{${AXES.map(a => `"${a.id}":0-10`).join(",")}},"sweet":0-10,"note":string,"serve":{"garnish":string,"tonic":"Indian"|"Light"|"Mediterranean"|"Elderflower"|"Aromatic"|"Half & half"|"Soda"|"Ginger ale"|"None","glass":string,"ratio":string}}`;

function bridge() {
  if (!window.claude || typeof window.claude.complete !== "function")
    throw new Error("The gin-ID service isn't connected. Deploy with the /claude function and an ANTHROPIC_API_KEY.");
  return window.claude;
}

function splitDataUrl(u) {
  const m = /^data:(image\/[a-z0-9.+-]+);base64,(.*)$/i.exec(u) || [];
  return { media_type: m[1] || "image/jpeg", data: m[2] || u.split(",")[1] || "" };
}

function parseJSON(raw) {
  const m = String(raw).match(/\{[\s\S]*\}/);
  try { return JSON.parse(m ? m[0] : raw); }
  catch { throw new Error("Couldn't read the reply. Try again, or search by name."); }
}

const catalogueHint = () => Store.gins().map(g => `${g.id}=${g.name}`).join("; ");

/** Make an AI-returned gin safe to store and render. */
export function cleanGin(o, fallbackName = "Unknown gin") {
  const name = String(o.name || fallbackName).slice(0, 80);
  const prof = {};
  AXES.forEach(a => { prof[a.id] = Math.max(0, Math.min(10, Number(o.profile?.[a.id]) || 0)); });
  const id = "x-" + name.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
  return {
    id, name, short: name.toUpperCase().slice(0, 14), custom: true,
    distillery: String(o.distillery || "").slice(0, 80),
    country: String(o.country || "").slice(0, 40),
    style: String(o.style || "Contemporary"),
    abv: Number(o.abv) || null,
    botanicals: Array.isArray(o.botanicals) ? o.botanicals.slice(0, 16).map(String) : [],
    profile: prof, sweet: Math.max(0, Math.min(10, Number(o.sweet) || 1)),
    note: String(o.note || "").slice(0, 200),
    serve: {
      garnish: String(o.serve?.garnish || "Lemon peel"),
      tonic: String(o.serve?.tonic || "Indian"),
      glass: String(o.serve?.glass || "Copa"),
      ratio: String(o.serve?.ratio || "1 : 3"),
    },
    bottle: { shape: "classic", glass: "#e6ecea", label: "#efe9dd", cap: "#2a2a2a", ink: "#2a2a2a" },
    image: o.image || null,
  };
}

/** Identify a gin from a bottle/label photo. Returns { gin, confidence, barcode }. */
export async function identifyLabel(dataUrl) {
  const { media_type, data } = splitDataUrl(dataUrl);
  const prompt = `You are a gin specialist. Identify the gin in this photo of a bottle or label. Read every legible word, including small print and embossing. If a barcode's digits are legible, report them.

Known catalogue (id=name): ${catalogueHint()}

Return ONLY a JSON object, no prose:
{"matchId": string|null, "confidence": 0-100, "barcode": string|null, "gin": ${GIN_SCHEMA}}

matchId: the catalogue id if this is exactly one of those gins (same expression, not just the same brand), else null.
gin: always fill it in, even when matched. profile axes (${AXIS_KEYS}) and sweet are 0-10 intensities. serve is the brand's recommended perfect serve if one exists, else the classic one for this style. note: one vivid sentence. If unsure, give your best guess and lower confidence.`;
  const raw = await bridge().complete({ messages: [{ role: "user", content: [
    { type: "image", source: { type: "base64", media_type, data } },
    { type: "text", text: prompt },
  ] }] });
  return resolve(parseJSON(raw));
}

/** Identify a gin from a typed name (search fallback). */
export async function identifyByName(query) {
  const prompt = `You are a gin specialist. A user searched for the gin "${String(query).slice(0, 120)}".
Known catalogue (id=name): ${catalogueHint()}
Return ONLY a JSON object: {"matchId": string|null, "confidence": 0-100, "gin": ${GIN_SCHEMA}}
matchId: the catalogue id if the search clearly means one of those gins, else null. If no real gin matches, set confidence below 30. profile axes (${AXIS_KEYS}) and sweet are 0-10.`;
  return resolve(parseJSON(await bridge().complete(prompt)));
}

function resolve(obj) {
  const confidence = Math.round(Number(obj.confidence) <= 1 ? Number(obj.confidence) * 100 : Number(obj.confidence) || 0);
  const barcode = obj.barcode ? String(obj.barcode).replace(/\D/g, "") || null : null;
  let gin = obj.matchId && Store.gin(obj.matchId);
  if (!gin && obj.gin?.name) {
    const local = findByName(obj.gin.name + " " + (obj.gin.distillery || ""), Store.gins());
    if (local && local.score > 0.8) gin = local.gin;
  }
  return { gin: gin || cleanGin(obj.gin || {}), known: !!gin, confidence, barcode };
}

/** Read a bar's gin list. Returns [{ raw, price, gin, known }] in menu order. */
export async function readMenu(dataUrl) {
  const { media_type, data } = splitDataUrl(dataUrl);
  const prompt = `This is a photo of a bar or restaurant drinks menu. List every GIN on it (skip other spirits and cocktails unless a gin is named as the base).
Known catalogue (id=name): ${catalogueHint()}
Return ONLY JSON: {"items":[{"raw": exact text on the menu, "price": string|null, "matchId": string|null, "gin": ${GIN_SCHEMA}}]}
matchId when the line is clearly one of the catalogue gins, else null. Always fill gin with your best knowledge of that gin's profile. If no gins are visible return {"items":[]}.`;
  const raw = await bridge().complete({ messages: [{ role: "user", content: [
    { type: "image", source: { type: "base64", media_type, data } },
    { type: "text", text: prompt },
  ] }] });
  const obj = parseJSON(raw);
  return (Array.isArray(obj.items) ? obj.items : []).slice(0, 40).map(it => {
    let gin = it.matchId && Store.gin(it.matchId);
    if (!gin) { const m = findByName(it.raw || it.gin?.name, Store.gins()); if (m && m.score > 0.75) gin = m.gin; }
    return { raw: String(it.raw || it.gin?.name || ""), price: it.price ? String(it.price) : null, gin: gin || cleanGin(it.gin || {}, it.raw), known: !!gin };
  });
}

/* ---------- barcodes ---------- */
export async function lookupBarcode(code) {
  code = String(code).replace(/\D/g, "");
  if (!code) return null;
  const learned = Store.barcodeGin(code);
  if (learned && Store.gin(learned)) return { gin: Store.gin(learned), known: true, source: "your scans" };
  const bundled = Store.gins().find(g => (g.barcodes || []).includes(code));
  if (bundled) return { gin: bundled, known: true, source: "catalogue" };

  // Open Food Facts is a free, open product database with good spirits coverage.
  let off = null;
  try {
    const r = await fetch(`https://world.openfoodfacts.org/api/v2/product/${code}.json?fields=product_name,brands,image_front_url,quantity,alcohol_value`);
    if (r.ok) { const j = await r.json(); if (j.status === 1) off = j.product; }
  } catch (e) { console.warn("[gintrest] OFF lookup failed", e); }
  if (off) {
    const name = [off.brands, off.product_name].filter(Boolean).join(" ");
    const m = findByName(name, Store.gins());
    if (m) return { gin: m.gin, known: true, source: "Open Food Facts", image: off.image_front_url || null };
    try {
      const ai = await identifyByName(name);
      if (off.image_front_url) ai.gin.image = off.image_front_url;
      return { ...ai, source: "Open Food Facts + AI", image: off.image_front_url || null };
    } catch { /* fall through */ }
  }
  return null;
}

let zxing = null;
/** Live barcode detection on a <video>. Uses the native BarcodeDetector where
 *  available (Chrome/Android), otherwise lazy-loads ZXing. Returns a stop fn. */
export async function watchBarcodes(video, onCode) {
  let stopped = false;
  if ("BarcodeDetector" in window) {
    const det = new window.BarcodeDetector({ formats: ["ean_13", "ean_8", "upc_a", "upc_e"] });
    const tick = async () => {
      if (stopped) return;
      try { const r = await det.detect(video); if (r.length) { onCode(r[0].rawValue); return; } } catch { /* frame not ready */ }
      setTimeout(tick, 250);
    };
    tick();
    return () => { stopped = true; };
  }
  try {
    zxing = zxing || await import("https://cdn.jsdelivr.net/npm/@zxing/browser@0.1.5/+esm");
    const reader = new zxing.BrowserMultiFormatReader();
    const ctl = await reader.decodeFromVideoElement(video, res => { if (res && !stopped) onCode(res.getText()); });
    return () => { stopped = true; try { ctl.stop(); } catch { /* already stopped */ } };
  } catch (e) {
    console.warn("[gintrest] no barcode decoder available", e);
    return null;
  }
}
