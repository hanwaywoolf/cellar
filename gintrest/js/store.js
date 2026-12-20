/* store.js — local, on-device state. No account needed for the prototype. */
import { GINS, CONFIG } from "./data.js";
import { setCatalogue } from "./engine.js";

const KEY = "gintrest_v1";
const blank = () => ({
  shelf: {},       // gid -> { addedAt, fill (0–1), photo }
  wish: {},        // gid -> addedAt
  ratings: {},     // gid -> { stars 1–5, note, at, where }
  custom: [],      // gins identified by AI that aren't in the catalogue
  barcodes: {},    // code -> gid, learned from confirmed scans
  menuScans: 0,
  unlocked: false,
});

let state = load();
const subs = new Set();

function load() {
  try { return { ...blank(), ...JSON.parse(localStorage.getItem(KEY) || "{}") }; }
  catch { return blank(); }
}
function save() {
  try { localStorage.setItem(KEY, JSON.stringify(state)); }
  catch (e) { console.warn("[gintrest] save failed", e); }
  refreshCatalogue();
  subs.forEach(f => f(state));
}

let catalogue = [];
function refreshCatalogue() { catalogue = [...GINS, ...state.custom]; setCatalogue(catalogue); }
refreshCatalogue();

export const Store = {
  get: () => state,
  gins: () => catalogue,
  gin: id => catalogue.find(g => g.id === id),
  subscribe: f => (subs.add(f), () => subs.delete(f)),

  shelfGins: () => Object.keys(state.shelf).map(id => Store.gin(id)).filter(Boolean),
  owned: id => !!state.shelf[id],
  wished: id => !!state.wish[id],

  canAddToShelf: () => state.unlocked || Object.keys(state.shelf).length < CONFIG.freeLimits.shelf,
  addToShelf(id, extra = {}) {
    state.shelf[id] = { addedAt: Date.now(), fill: 1, ...(state.shelf[id] || {}), ...extra };
    delete state.wish[id];
    save();
  },
  removeFromShelf(id) { delete state.shelf[id]; save(); },
  setFill(id, fill) { if (state.shelf[id]) { state.shelf[id].fill = fill; save(); } },
  toggleWish(id) { state.wish[id] ? delete state.wish[id] : (state.wish[id] = Date.now()); save(); },

  rate(id, stars, note) {
    const prev = state.ratings[id] || {};
    state.ratings[id] = { ...prev, stars, note: note ?? prev.note ?? "", at: Date.now() };
    save();
  },
  setNote(id, note) { state.ratings[id] = { ...(state.ratings[id] || {}), note, at: Date.now() }; save(); },

  addCustom(g) {
    const existing = state.custom.find(c => c.id === g.id);
    if (existing) Object.assign(existing, g); else state.custom.push(g);
    save();
    return Store.gin(g.id);
  },
  learnBarcode(code, id) { if (code) { state.barcodes[code] = id; save(); } },
  barcodeGin: code => state.barcodes[code],

  canScanMenu: () => state.unlocked || state.menuScans < CONFIG.freeLimits.menuScans,
  countMenuScan() { state.menuScans++; save(); },
  unlock() { state.unlocked = true; save(); },
  reset() { state = blank(); save(); },
};
