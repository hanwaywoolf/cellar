/* engine.js — flavour vectors, similarity, palate and recommendations.
 *
 * Every gin is a point in a 9-dimensional flavour space (the 8 AXES plus
 * sweetness). Similarity is cosine similarity after subtracting the catalogue
 * mean, so two juniper-heavy London Drys don't look identical just because
 * every gin has juniper. The same maths runs the neighbour, complement,
 * palate and bar-menu rankings.
 */
import { AXES } from "./data.js";

const KEYS = AXES.map(a => a.id);
const SWEET_WEIGHT = 0.7;

export function vec(g) {
  const p = g.profile || {};
  return [...KEYS.map(k => Number(p[k]) || 0), (Number(g.sweet) || 0) * SWEET_WEIGHT];
}

let MEAN = null;
export function setCatalogue(gins) {
  const vs = gins.map(vec);
  MEAN = vs[0].map((_, i) => vs.reduce((s, v) => s + v[i], 0) / vs.length);
}
const centre = v => v.map((x, i) => x - (MEAN ? MEAN[i] : 5));

function cosine(a, b) {
  let dot = 0, na = 0, nb = 0;
  for (let i = 0; i < a.length; i++) { dot += a[i] * b[i]; na += a[i] * a[i]; nb += b[i] * b[i]; }
  return na && nb ? dot / Math.sqrt(na * nb) : 0;
}

/** 0–100 match score between two raw vectors. */
export function matchScore(va, vb) {
  const c = cosine(centre(va), centre(vb));
  return Math.round(Math.max(0, Math.min(100, 50 + 50 * c)));
}
export const similarity = (a, b) => matchScore(vec(a), vec(b));

/** Top two or three axes that define a gin, for one-line descriptions. */
export function signature(g, n = 2) {
  const p = g.profile || {};
  return [...AXES].sort((a, b) => (p[b.id] || 0) - (p[a.id] || 0)).slice(0, n);
}

/** Why two gins are close: the axes where both score high. */
export function sharedNotes(a, b) {
  return AXES.map(x => ({ x, s: Math.min(a.profile[x.id] || 0, b.profile[x.id] || 0) }))
    .filter(o => o.s >= 4).sort((p, q) => q.s - p.s).slice(0, 2).map(o => o.x.label.toLowerCase());
}

/** The user's palate: a weighted blend built from ratings and what's on the shelf.
 *  Stars above 3 pull toward a gin, below 3 push away; an unrated owned bottle
 *  counts as a mild positive. Returns null until there's something to learn from. */
export function palate(gins, ratings, shelfIds) {
  const byId = Object.fromEntries(gins.map(g => [g.id, g]));
  const weights = {};
  for (const id of shelfIds) weights[id] = 0.5;
  for (const [id, r] of Object.entries(ratings)) if (r && r.stars) weights[id] = (r.stars - 2.5) / 2.5;
  const entries = Object.entries(weights).filter(([id, w]) => byId[id] && w !== 0);
  if (!entries.length) return null;
  const base = MEAN || vec(gins[0]).map(() => 5);
  const acc = base.map(() => 0);
  let tot = 0;
  for (const [id, w] of entries) {
    const c = centre(vec(byId[id]));
    c.forEach((x, i) => { acc[i] += w * x; });
    tot += Math.abs(w);
  }
  const v = base.map((m, i) => Math.max(0, Math.min(10, m + (acc[i] / tot) * 1.4)));
  const profile = Object.fromEntries(KEYS.map((k, i) => [k, +v[i].toFixed(1)]));
  return { profile, sweet: +(v[KEYS.length] / SWEET_WEIGHT).toFixed(1), basis: entries.length };
}

/** Narrow neighbours: the closest gins to a seed. */
export function neighbours(seed, gins, exclude = new Set(), n = 6) {
  return gins.filter(g => g.id !== seed.id && !exclude.has(g.id))
    .map(g => ({ gin: g, score: similarity(seed, g), why: sharedNotes(seed, g) }))
    .sort((a, b) => b.score - a.score).slice(0, n);
}

/** Gins ranked for a palate. */
export function forPalate(pal, gins, exclude = new Set(), n = 8) {
  if (!pal) return [];
  const pv = vec(pal);
  return gins.filter(g => !exclude.has(g.id))
    .map(g => ({ gin: g, score: matchScore(pv, vec(g)) }))
    .sort((a, b) => b.score - a.score).slice(0, n);
}

/** Round out a collection: find bottles that add flavour territory the shelf
 *  doesn't cover yet, nudged toward the user's palate so the suggestions are
 *  still things they'd enjoy. Each result explains what it adds. */
export function complements(shelf, gins, pal, n = 6) {
  if (!shelf.length) return [];
  const owned = new Set(shelf.map(g => g.id));
  const cover = Object.fromEntries(KEYS.map(k => [k, Math.max(...shelf.map(g => g.profile[k] || 0))]));
  const styles = new Set(shelf.map(g => g.style));
  const pv = pal ? vec(pal) : null;
  return gins.filter(g => !owned.has(g.id)).map(g => {
    const gains = KEYS.map(k => ({ k, d: (g.profile[k] || 0) - cover[k] })).filter(o => o.d > 0).sort((a, b) => b.d - a.d);
    const gain = gains.reduce((s, o) => s + o.d, 0);
    const newStyle = !styles.has(g.style);
    const fit = pv ? matchScore(pv, vec(g)) : 60;
    const nearest = Math.max(...shelf.map(s => similarity(s, g)));
    const score = gain * 4 + (newStyle ? 6 : 0) + fit * 0.6 - Math.max(0, nearest - 85) * 0.8;
    const adds = gains.slice(0, 2).map(o => AXES.find(a => a.id === o.k).label.toLowerCase());
    let why = adds.length ? `Adds ${adds.join(" and ")} your shelf doesn't have yet` : "A different take on flavours you already like";
    if (newStyle) why += ` · your first ${g.style}`;
    return { gin: g, score, fit, why };
  }).filter(c => !pv || c.fit >= 45).sort((a, b) => b.score - a.score).slice(0, n);
}

/** How much of the flavour wheel a shelf covers, per axis (0–10). */
export function coverage(shelf) {
  return Object.fromEntries(KEYS.map(k => [k, shelf.length ? Math.max(...shelf.map(g => g.profile[k] || 0)) : 0]));
}

/* ---------- name matching (labels, barcodes, bar menus) ---------- */
const norm = s => String(s || "").toLowerCase()
  .normalize("NFD").replace(/[\u0300-\u036f]/g, "")
  .replace(/&/g, " and ").replace(/['’.]/g, "").replace(/[^a-z0-9]+/g, " ").trim();
const STOP = new Set(["gin", "the", "dry", "london", "distilled", "and", "of", "no", "premium", "original", "cl", "ml", "70cl", "50cl", "1l"]);
const toks = s => norm(s).split(" ").filter(t => t && !STOP.has(t));

/** Best catalogue match for free text, or null. Score 0–1. */
export function findByName(text, gins) {
  const q = toks(text);
  if (!q.length) return null;
  const qn = norm(text);
  let best = null;
  for (const g of gins) {
    const name = toks(g.name), all = new Set([...name, ...toks(g.distillery), ...toks(g.short)]);
    const hits = name.filter(t => q.includes(t)).length;
    const extra = q.filter(t => all.has(t)).length;
    let s = name.length ? (hits / name.length) * 0.75 + (extra / q.length) * 0.25 : 0;
    if (qn.includes(norm(g.name))) s += 0.3;
    if (!best || s > best.score) best = { gin: g, score: Math.min(1, s) };
  }
  return best && best.score >= 0.55 ? best : null;
}

export function search(q, gins) {
  const n = norm(q);
  if (!n) return gins;
  return gins.map(g => {
    const hay = norm([g.name, g.distillery, g.country, g.style, ...(g.botanicals || [])].join(" "));
    const s = norm(g.name).startsWith(n) ? 3 : norm(g.name).includes(n) ? 2 : hay.includes(n) ? 1 : 0;
    return { g, s };
  }).filter(o => o.s).sort((a, b) => b.s - a.s).map(o => o.g);
}
