/* app.js — Gintrest UI. Hash router + string templates + event delegation. */
import { AXES, STYLES, TONICS, BOTANICALS, CONFIG } from "./data.js";
import { Store } from "./store.js";
import * as E from "./engine.js";
import { bottleArt, bottleSVG } from "./bottle.js";
import * as AI from "./ai.js";

const $ = (s, r = document) => r.querySelector(s);
const view = () => $("#view");
const esc = s => String(s ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const axis = id => AXES.find(a => a.id === id);
window.__bottleFallback = gid => bottleSVG(Store.gin(gid) || { name: "" });

// transient state that doesn't belong in storage
const T = { styleFilter: null, query: "", seed: null, lens: "neighbours", scanResult: null, menu: null, menuTaste: new Set() };

/* ---------- shared pieces ---------- */
function palate() { const s = Store.get(); return E.palate(Store.gins(), s.ratings, Object.keys(s.shelf)); }

function radar(profile, compare, size = 220) {
  const n = AXES.length, c = size / 2, R = c - 42;
  const pt = (i, v) => { const a = -Math.PI / 2 + (i / n) * Math.PI * 2; return [c + Math.cos(a) * R * v / 10, c + Math.sin(a) * R * v / 10]; };
  const poly = p => AXES.map((x, i) => pt(i, p[x.id] || 0).join(",")).join(" ");
  const rings = [2.5, 5, 7.5, 10].map(r => `<polygon points="${AXES.map((_, i) => pt(i, r).join(",")).join(" ")}" class="ring"/>`).join("");
  const spokes = AXES.map((x, i) => { const [x2, y2] = pt(i, 10); return `<line x1="${c}" y1="${c}" x2="${x2}" y2="${y2}" class="spoke"/>`; }).join("");
  const labels = AXES.map((x, i) => { const [lx, ly] = pt(i, 12.4); return `<text x="${lx}" y="${ly}" text-anchor="middle" dominant-baseline="middle" fill="${x.color}">${x.label}</text>`; }).join("");
  const dots = AXES.map((x, i) => { const [dx, dy] = pt(i, profile[x.id] || 0); return `<circle cx="${dx}" cy="${dy}" r="3" fill="${x.color}"/>`; }).join("");
  return `<svg class="radar" overflow="visible" viewBox="0 0 ${size} ${size}" width="100%" style="max-width:${size}px">
    ${rings}${spokes}
    ${compare ? `<polygon points="${poly(compare)}" class="cmp"/>` : ""}
    <polygon points="${poly(profile)}" class="main"/>${dots}${labels}</svg>`;
}

function stars(id, value = 0, big = false) {
  return `<div class="stars ${big ? "big" : ""}" role="radiogroup" aria-label="Your rating">${[1, 2, 3, 4, 5].map(n =>
    `<button data-act="rate" data-id="${esc(id)}" data-v="${n}" class="${n <= value ? "on" : ""}" aria-label="${n} star${n > 1 ? "s" : ""}">★</button>`).join("")}</div>`;
}

function scoreChip(score) { return `<span class="score" style="--s:${score}">${score}<small>%</small></span>`; }

function tile(g, { score, why, fill } = {}) {
  const r = Store.get().ratings[g.id];
  return `<button class="tile" data-go="#/gin/${esc(g.id)}">
    <div class="tile-art" style="--tint:${axis(E.signature(g, 1)[0].id).color}">${bottleArt(g, { fill: fill ?? 1, size: .62, photo: Store.get().shelf[g.id]?.photo })}
      ${score != null ? scoreChip(score) : ""}${Store.owned(g.id) ? `<span class="owned" title="On your shelf">●</span>` : ""}</div>
    <div class="tile-name">${esc(g.name)}</div>
    <div class="tile-sub">${why ? esc(why) : `${esc(g.style)} · ${esc(g.country)}`}${r?.stars ? ` · ${"★".repeat(r.stars)}` : ""}</div>
  </button>`;
}

function row(g, { score, why, extra = "" } = {}) {
  return `<button class="row" data-go="#/gin/${esc(g.id)}">
    <div class="row-art">${bottleArt(g, { size: .3 })}</div>
    <div class="row-body"><div class="row-name">${esc(g.name)}</div>
      <div class="row-sub">${esc(why || `${g.style} · ${g.country}`)}</div>${extra}</div>
    ${score != null ? scoreChip(score) : ""}</button>`;
}

const scroller = (items, empty = "") => items.length ? `<div class="scroller">${items.join("")}</div>` : empty;
const section = (title, body, aside = "") => `<section class="sec"><div class="sec-h"><h2>${title}</h2>${aside}</div>${body}</section>`;

function toast(msg) {
  const t = $("#toast"); t.textContent = msg; t.classList.add("on");
  clearTimeout(toast._t); toast._t = setTimeout(() => t.classList.remove("on"), 2600);
}

function lean(p) {
  const top = [...AXES].sort((a, b) => p.profile[b.id] - p.profile[a.id]).slice(0, 2);
  return `${top[0].label.toLowerCase()} and ${top[1].label.toLowerCase()}`;
}

/* ---------- views ---------- */
function Discover() {
  const pal = palate();
  const owned = new Set(Object.keys(Store.get().shelf));
  const picks = pal ? E.forPalate(pal, Store.gins(), owned, 10) : [];
  const hero = pal
    ? `<div class="hero palate">
        <div><div class="eyebrow">Your palate</div><h1>You lean <em>${lean(pal)}</em></h1>
        <p class="muted">Built from ${pal.basis} gin${pal.basis > 1 ? "s" : ""} you own or rated. Rate more and it sharpens.</p>
        <button class="btn ghost sm" data-go="#/match">See your matches →</button></div>
        <div class="hero-radar">${radar(pal.profile, null, 200)}</div></div>`
    : `<div class="hero intro"><div class="eyebrow">Welcome to Gintrest</div>
        <h1>Find the gin<br/><em>you'll actually love.</em></h1>
        <p class="muted">Scan a bottle, a barcode or a bar menu. Rate what you drink and Gintrest learns your palate, then finds the next bottle and its perfect serve.</p>
        <div class="hero-ctas"><button class="btn primary" data-go="#/scan/label">Scan your first bottle</button><button class="btn ghost" data-go="#/learn">How gin tastes</button></div>
        <div class="hero-bottles">${["hendricks", "monkey-47", "roku", "bombay-sapphire", "gin-mare"].map(id => Store.gin(id) && bottleSVG(Store.gin(id), { size: .42 })).join("")}</div></div>`;
  return `<header class="top"><div class="wordmark">Gin<span>trest</span></div>
      <button class="icon-btn" data-go="#/unlock" aria-label="Account">${Store.get().unlocked ? "✦" : "◇"}</button></header>
    ${hero}
    <div class="search"><span>⌕</span><input id="q" type="search" placeholder="Search gins, botanicals, countries" value="${esc(T.query)}" autocomplete="off"/></div>
    <div class="chips">${["All", ...Object.keys(STYLES)].map(s => `<button class="chip ${(T.styleFilter || "All") === s ? "on" : ""}" data-act="style" data-v="${esc(s)}">${esc(s)}</button>`).join("")}</div>
    ${picks.length && !T.query ? section("Picked for your palate", scroller(picks.map(p => tile(p.gin, { score: p.score })))) : ""}
    <div id="grid-wrap">${grid()}</div>`;
}

function grid() {
  let list = E.search(T.query, Store.gins());
  if (T.styleFilter && T.styleFilter !== "All") list = list.filter(g => g.style === T.styleFilter);
  const ask = T.query.trim().length > 2
    ? `<button class="ask" data-act="ask" data-v="${esc(T.query)}"><b>Can't see it?</b> Ask Gintrest to identify “${esc(T.query)}”</button>` : "";
  return section(T.query ? `Results <small>${list.length}</small>` : (T.styleFilter && T.styleFilter !== "All" ? esc(T.styleFilter) : "All gins"),
    (list.length ? `<div class="grid">${list.map(g => tile(g)).join("")}</div>` : `<p class="muted pad">No gins match that yet.</p>`) + ask);
}

function GinDetail(id) {
  const g = Store.gin(id);
  if (!g) return `<header class="top"><button class="icon-btn" data-act="back">←</button></header><p class="pad muted">That gin isn't in the catalogue.</p>`;
  const s = Store.get(), r = s.ratings[id] || {}, mine = s.shelf[id], pal = palate();
  const owned = new Set(Object.keys(s.shelf));
  const near = E.neighbours(g, Store.gins(), new Set(), 8);
  const tint = axis(E.signature(g, 1)[0].id).color;
  const fit = pal ? E.matchScore(E.vec(pal), E.vec(g)) : null;
  const tonic = TONICS[g.serve.tonic] || TONICS.Indian;
  const q = encodeURIComponent(`${g.name} gin`);
  return `<div class="detail" style="--tint:${tint}">
    <header class="top float"><button class="icon-btn" data-act="back" aria-label="Back">←</button>
      <button class="icon-btn ${Store.wished(id) ? "on" : ""}" data-act="wish" data-id="${esc(id)}" aria-label="Wishlist">${Store.wished(id) ? "♥" : "♡"}</button></header>
    <div class="d-hero"><div class="d-art">${bottleArt(g, { size: 1, fill: mine?.fill ?? 1, photo: mine?.photo })}</div></div>
    <div class="d-body">
      <div class="eyebrow">${esc(g.distillery)}${g.country ? " · " + esc(g.country) : ""}</div>
      <h1 class="d-name">${esc(g.name)}</h1>
      <div class="meta"><button class="pill" data-go="#/learn/s/${encodeURIComponent(g.style)}">${esc(g.style)}</button>${g.abv ? `<span class="pill">${g.abv}% ABV</span>` : ""}${fit != null ? `<span class="pill fit">${fit}% palate match</span>` : ""}${g.custom ? `<span class="pill">AI profile</span>` : ""}</div>
      ${g.note ? `<p class="lede">${esc(g.note)}</p>` : ""}
      <div class="actions">
        ${mine ? `<button class="btn ghost" data-go="#/shelf">✓ On your shelf</button>` : `<button class="btn primary" data-act="add" data-id="${esc(id)}">Add to my shelf</button>`}
        <button class="btn ghost" data-act="jump" data-v="buy">Buy</button>
      </div>

      <div class="card rate"><div class="card-h">Your rating</div>${stars(id, r.stars, true)}
        <textarea data-act="note" data-id="${esc(id)}" placeholder="Tasting note: what stood out?" rows="2">${esc(r.note || "")}</textarea></div>

      <div class="card serve"><div class="card-h">Perfect serve</div>
        <div class="serve-grid">
          <div><span>Garnish</span><b>${esc(g.serve.garnish)}</b></div>
          <div><span>Mixer</span><b>${esc(g.serve.tonic)}${g.serve.tonic !== "None" && !/soda|ale|half/i.test(g.serve.tonic) ? " tonic" : ""}</b></div>
          <div><span>Glass</span><b>${esc(g.serve.glass)}</b></div>
          <div><span>Ratio</span><b>${esc(g.serve.ratio)}</b></div>
        </div><p class="muted small">${esc(tonic.blurb)}</p></div>

      <div class="card"><div class="card-h">Flavour${pal ? ` <span class="legend"><i class="l-main"></i>this gin <i class="l-cmp"></i>your palate</span>` : ""}</div>
        <div class="center">${radar(g.profile, pal?.profile, 260)}</div>
        <div class="sweet"><span>Dry</span><div class="bar"><i style="width:${g.sweet * 10}%"></i></div><span>Sweet</span></div></div>

      <div class="card"><div class="card-h">Botanicals</div>
        <div class="tags">${(g.botanicals || []).map(b => { const m = botanicalFor(b); return m ? `<button class="tag" data-go="#/learn/b/${m.id}" style="--c:${axis(m.axis).color}">${esc(b)}</button>` : `<span class="tag">${esc(b)}</span>`; }).join("")}</div></div>

      ${section("Narrow neighbours", scroller(near.map(n => tile(n.gin, { score: n.score, why: n.why.length ? "Shares " + n.why.join(" & ") : n.gin.style }))), `<button class="link" data-act="seed" data-id="${esc(id)}">More →</button>`)}

      ${mine ? `<div class="card"><div class="card-h">How much is left?</div>
        <input type="range" min="0" max="100" value="${Math.round((mine.fill ?? 1) * 100)}" data-act="fill" data-id="${esc(id)}"/>
        <button class="link danger" data-act="remove" data-id="${esc(id)}">Remove from shelf</button></div>` : ""}

      <div class="card buy" id="buy"><div class="card-h">Find &amp; buy</div>
        ${CONFIG.affiliates.map(a => `<a class="buy-row" target="_blank" rel="noopener sponsored" href="${esc(a.url.replace("{q}", q).replace("{tag}", a.tag))}"><span>${esc(a.label)}</span><span>→</span></a>`).join("")}
        <p class="muted small">Gintrest may earn a commission on purchases. Prices and stock are set by the retailer.</p></div>
    </div></div>`;
}

function botanicalFor(name) {
  const n = name.toLowerCase();
  const rules = [["juniper", "juniper"], ["coriander", "coriander"], ["angelica", "angelica"], ["orris", "orris"], ["liquorice", "liquorice"],
    ["cassia", "cassia"], ["cinnamon", "cassia"], ["cardamom", "cardamom"], ["cubeb", "cubeb"], ["grains of paradise", "cubeb"], ["pepper", "cubeb"],
    ["yuzu", "yuzu"], ["kabosu", "yuzu"], ["cucumber", "cucumber"], ["rose", "rose"], ["lavender", "lavender"], ["chamomile", "chamomile"], ["elderflower", "chamomile"],
    ["tea", "tea"], ["sakura", "tea"], ["gyokuro", "tea"], ["rosemary", "herbs"], ["thyme", "herbs"], ["basil", "herbs"], ["heather", "foraged"], ["myrtle", "foraged"],
    ["meadowsweet", "foraged"], ["mint", "foraged"], ["fir", "conifer"], ["spruce", "conifer"], ["bay", "conifer"], ["hinoki", "conifer"], ["olive", "olive"],
    ["kelp", "seaweed"], ["seaweed", "seaweed"], ["sloe", "berries"], ["berr", "berries"], ["raspberry", "berries"], ["strawberry", "berries"], ["malt", "malt"],
    ["lemon", "citrus-peel"], ["orange", "citrus-peel"], ["grapefruit", "citrus-peel"], ["lime", "citrus-peel"], ["citrus", "citrus-peel"], ["pomelo", "citrus-peel"]];
  const hit = rules.find(([k]) => n.includes(k));
  return hit && BOTANICALS.find(b => b.id === hit[1]);
}

function Shelf() {
  const s = Store.get(), shelf = Store.shelfGins(), pal = palate();
  const cov = E.coverage(shelf);
  const comps = E.complements(shelf, Store.gins(), pal, 6);
  const wish = Object.keys(s.wish).map(Store.gin).filter(Boolean);
  const rated = shelf.filter(g => s.ratings[g.id]?.stars);
  const styles = new Set(shelf.map(g => g.style));
  if (!shelf.length) return `<header class="top"><h1 class="page">Your shelf</h1></header>
    <div class="empty"><div class="empty-art">${["tanqueray", "hendricks", "roku"].map(id => bottleSVG(Store.gin(id), { size: .5, fill: .5 })).join("")}</div>
    <h2>Start your home bar</h2><p class="muted">Scan a label or barcode, or search, to add the gins you own. Gintrest maps what you have and finds what's missing.</p>
    <div class="hero-ctas"><button class="btn primary" data-go="#/scan/barcode">Scan a barcode</button><button class="btn ghost" data-go="#/">Browse gins</button></div></div>
    ${wish.length ? section("Wishlist", scroller(wish.map(g => tile(g)))) : ""}`;
  return `<header class="top"><h1 class="page">Your shelf</h1><button class="icon-btn" data-go="#/scan/label" aria-label="Add">＋</button></header>
    <div class="stats"><div><b>${shelf.length}</b><span>bottles</span></div><div><b>${styles.size}<small>/${Object.keys(STYLES).length}</small></b><span>styles</span></div>
      <div><b>${rated.length ? (rated.reduce((a, g) => a + s.ratings[g.id].stars, 0) / rated.length).toFixed(1) : "–"}</b><span>avg rating</span></div></div>
    <div class="grid shelf">${shelf.map(g => tile(g, { fill: s.shelf[g.id].fill })).join("")}</div>
    ${section("Flavour coverage", `<div class="coverage">${AXES.map(a => `<div class="cov"><span>${a.label}</span><div class="bar"><i style="width:${cov[a.id] * 10}%;background:${a.color}"></i></div></div>`).join("")}</div>
      <p class="muted small">The strongest bottle you own on each axis. Short bars are gaps.</p>`)}
    ${section("Round out your collection", `<div class="rows">${comps.map(c => row(c.gin, { score: c.fit, why: c.why })).join("")}</div>`)}
    ${wish.length ? section("Wishlist", scroller(wish.map(g => tile(g)))) : ""}`;
}

function Match() {
  const s = Store.get(), shelf = Store.shelfGins(), pal = palate();
  if (!T.seed || !Store.gin(T.seed)) T.seed = shelf.sort((a, b) => s.shelf[b.id].addedAt - s.shelf[a.id].addedAt)[0]?.id || "hendricks";
  const seed = Store.gin(T.seed);
  const owned = new Set(Object.keys(s.shelf));
  let list = [], blurb = "";
  if (T.lens === "neighbours") {
    blurb = `Closest in flavour to <b>${esc(seed.name)}</b>. If you liked it, start here.`;
    list = E.neighbours(seed, Store.gins(), owned, 10).map(n => row(n.gin, { score: n.score, why: n.why.length ? "Shares " + n.why.join(" & ") : n.gin.style }));
  } else if (T.lens === "complements") {
    blurb = shelf.length ? "Bottles that cover ground your shelf doesn't, ranked by how well they suit you." : "Add a few bottles to your shelf and this fills in.";
    list = E.complements(shelf.length ? shelf : [seed], Store.gins(), pal, 10).map(c => row(c.gin, { score: c.fit, why: c.why }));
  } else {
    blurb = pal ? `Ranked against your palate (you lean ${lean(pal)}).` : "Rate a few gins to build your palate.";
    list = E.forPalate(pal, Store.gins(), owned, 12).map(p => row(p.gin, { score: p.score, why: E.signature(p.gin).map(a => a.label).join(" · ") }));
  }
  const seeds = [...new Map([...shelf, seed].map(g => [g.id, g])).values()];
  return `<header class="top"><h1 class="page">Match</h1></header>
    <div class="seg">${[["neighbours", "Neighbours"], ["complements", "Round out"], ["palate", "For you"]].map(([k, l]) => `<button class="${T.lens === k ? "on" : ""}" data-act="lens" data-v="${k}">${l}</button>`).join("")}</div>
    ${T.lens === "neighbours" ? `<div class="seed-row">${seeds.map(g => `<button class="seed ${g.id === seed.id ? "on" : ""}" data-act="seed" data-id="${esc(g.id)}">${bottleArt(g, { size: .22 })}<span>${esc(g.short || g.name)}</span></button>`).join("")}
      <button class="seed pick" data-act="pickseed"><span class="plus">＋</span><span>Any gin</span></button></div>
      ${T.pickingSeed ? `<div class="search seed-search"><span>⌕</span><input id="seedq" type="search" placeholder="Pick a gin to match against" autocomplete="off"/></div><div class="rows" id="seed-results"></div>` : ""}` : ""}
    <p class="muted pad-x">${blurb}</p>
    <div class="rows">${list.join("") || `<p class="muted pad">Nothing yet.</p>`}</div>`;
}

function Learn(sub, arg) {
  if (sub === "b") {
    const b = BOTANICALS.find(x => x.id === arg); if (!b) return Learn();
    const gins = Store.gins().filter(g => (g.botanicals || []).some(n => botanicalFor(n)?.id === b.id)).sort((x, y) => (y.profile[b.axis] || 0) - (x.profile[b.axis] || 0));
    return `<header class="top"><button class="icon-btn" data-act="back">←</button></header>
      <div class="pad-x"><div class="eyebrow" style="color:${axis(b.axis).color}">${axis(b.axis).label} botanical</div><h1 class="d-name">${esc(b.name)}</h1>
      <div class="card"><div class="card-h">Tastes like</div><p>${esc(b.taste)}</p><div class="card-h">Why it's used</div><p>${esc(b.why)}</p></div></div>
      ${section(`Gins that showcase it <small>${gins.length}</small>`, `<div class="rows">${gins.map(g => row(g)).join("")}</div>`)}`;
  }
  if (sub === "s") {
    const st = decodeURIComponent(arg || ""); if (!STYLES[st]) return Learn();
    const gins = Store.gins().filter(g => g.style === st);
    return `<header class="top"><button class="icon-btn" data-act="back">←</button></header>
      <div class="pad-x"><div class="eyebrow">Gin style</div><h1 class="d-name">${esc(st)}</h1><p class="lede">${esc(STYLES[st])}</p></div>
      ${section(`In the catalogue <small>${gins.length}</small>`, `<div class="grid">${gins.map(g => tile(g)).join("")}</div>`)}`;
  }
  const flight = trainerFlight();
  return `<header class="top"><h1 class="page">Learn</h1></header>
    ${section("Palate trainer", `<div class="card trainer"><p class="muted">Pour these three side by side, a splash each with a little water. Taste left to right and look for the note in bold.</p>
      <div class="flight">${flight.map((g, i) => `<button class="flight-item" data-go="#/gin/${esc(g.id)}">${bottleSVG(g, { size: .36 })}<div><span class="n">${i + 1}</span><b>${esc(g.name)}</b><p>Notice the <strong style="color:${E.signature(g, 1)[0].color}">${E.signature(g, 1)[0].label.toLowerCase()}</strong>${E.signature(g, 2)[1] ? `, then ${E.signature(g, 2)[1].label.toLowerCase()}` : ""}.</p></div></button>`).join("")}</div>
      <p class="muted small">${Store.shelfGins().length >= 3 ? "Picked from your shelf for maximum contrast." : "Add three bottles to your shelf and the flight is built from what you own."}</p></div>`)}
    ${section("The flavour wheel", `<div class="axes">${AXES.map(a => `<div class="axis" style="--c:${a.color}"><b>${a.label}</b><span>${a.blurb}</span></div>`).join("")}</div>`)}
    ${section("Styles", `<div class="styles">${Object.entries(STYLES).map(([k, v]) => `<button class="style-card" data-go="#/learn/s/${encodeURIComponent(k)}"><b>${esc(k)}</b><span>${esc(v.split(". ")[0])}.</span></button>`).join("")}</div>`)}
    ${section("Botanicals", `<div class="tags">${BOTANICALS.map(b => `<button class="tag" style="--c:${axis(b.axis).color}" data-go="#/learn/b/${b.id}">${esc(b.name)}</button>`).join("")}</div>`)}
    ${section("Tonic &amp; mixers", `<div class="tonics">${Object.entries(TONICS).map(([k, v]) => `<div class="tonic"><b>${esc(k)}</b><span>${esc(v.blurb)}</span></div>`).join("")}</div>`)}`;
}

function trainerFlight() {
  const pool = Store.shelfGins().length >= 3 ? Store.shelfGins() : Store.gins().filter(g => ["tanqueray", "hendricks", "gin-mare", "malfy-limone", "opihr"].includes(g.id));
  // greedy max-spread: start from the most juniper-led, then keep adding the least similar
  const pick = [pool.slice().sort((a, b) => b.profile.juniper - a.profile.juniper)[0]];
  while (pick.length < Math.min(3, pool.length)) {
    const next = pool.filter(g => !pick.includes(g)).map(g => ({ g, d: Math.max(...pick.map(p => E.similarity(p, g))) })).sort((a, b) => a.d - b.d)[0];
    pick.push(next.g);
  }
  return pick;
}

function Unlock() {
  const s = Store.get();
  return `<header class="top"><button class="icon-btn" data-act="back">←</button></header>
    <div class="unlock"><div class="wordmark big">Gin<span>trest</span></div>
      ${s.unlocked ? `<h1>You're all set.</h1><p class="muted">Lifetime access is unlocked on this device.</p>` : `<h1>Lifetime access<br/><em>${CONFIG.price}</em></h1><p class="muted">${CONFIG.priceNote}</p>`}
      <ul class="feat"><li>Unlimited bottles on your shelf <span>(free: ${CONFIG.freeLimits.shelf})</span></li><li>Unlimited bar-menu scans <span>(free: ${CONFIG.freeLimits.menuScans})</span></li><li>Label and barcode scanning</li><li>Palate matching and collection gaps</li><li>Botanical and style guide</li></ul>
      ${s.unlocked ? "" : `<button class="btn primary wide" data-act="unlock">Unlock for ${CONFIG.price}</button><p class="muted small center">Prototype: this button unlocks without payment.</p>`}
      <button class="link danger" data-act="reset">Reset all data on this device</button></div>`;
}

/* ---------- scanning ---------- */
const SCAN = { stream: null, stopCodes: null, mode: "label", busy: false };

function Scan(mode) {
  SCAN.mode = ["label", "barcode", "menu"].includes(mode) ? mode : "label";
  const hint = { label: "Fill the frame with the front label", barcode: "Line up the barcode", menu: "Capture the gin section of the menu" }[SCAN.mode];
  return `<div class="scan" data-mode="${SCAN.mode}">
    <video id="cam" playsinline muted></video>
    <div class="scan-noperm" id="noperm"><p>Allow camera access, or upload a photo.</p></div>
    <div class="frame"><i></i><i></i><i></i><i></i>${SCAN.mode === "barcode" ? `<div class="laser"></div>` : ""}</div>
    <header class="scan-top"><button class="icon-btn glass" data-act="closescan" aria-label="Close">✕</button>
      <div class="seg glass">${["label", "barcode", "menu"].map(m => `<button class="${m === SCAN.mode ? "on" : ""}" data-go="#/scan/${m}">${{ label: "Bottle", barcode: "Barcode", menu: "Bar menu" }[m]}</button>`).join("")}</div><span style="width:40px"></span></header>
    <div class="scan-hint">${hint}</div>
    ${SCAN.mode === "barcode" ? `<form class="digits" data-act="digits"><input name="code" inputmode="numeric" pattern="[0-9 ]{6,14}" placeholder="…or type the digits"/><button class="btn sm">Look up</button></form>` : ""}
    <div class="scan-bottom">
      <label class="icon-btn glass" aria-label="Upload photo">⇪<input type="file" accept="image/*" id="file" hidden/></label>
      <button class="shutter" data-act="shoot" aria-label="Capture"><span></span></button>
      <button class="icon-btn glass" data-go="#/" aria-label="Search instead">⌕</button></div>
    <div class="scan-busy" id="busy"><div class="spinner"></div><b id="busy-t">Reading…</b><span id="busy-s"></span></div>
  </div>`;
}

async function startCamera() {
  stopCamera();
  const v = $("#cam"); if (!v) return;
  try {
    SCAN.stream = await navigator.mediaDevices.getUserMedia({ video: { facingMode: { ideal: "environment" }, width: { ideal: 1920 } }, audio: false });
    v.srcObject = SCAN.stream; await v.play().catch(() => {}); v.classList.add("on");
    if (SCAN.mode === "barcode") SCAN.stopCodes = await AI.watchBarcodes(v, code => onBarcode(code));
  } catch { $("#noperm")?.classList.add("on"); }
}
function stopCamera() {
  if (SCAN.stopCodes) { SCAN.stopCodes(); SCAN.stopCodes = null; }
  if (SCAN.stream) { SCAN.stream.getTracks().forEach(t => t.stop()); SCAN.stream = null; }
}

function busy(on, title = "Reading…", sub = "") {
  const b = $("#busy"); if (!b) return;
  b.classList.toggle("on", on); $("#busy-t").textContent = title; $("#busy-s").textContent = sub;
}

function downscale(src, max = 1400, q = 0.85) {
  return new Promise(res => {
    const img = new Image();
    img.onload = () => {
      const k = Math.min(1, max / Math.max(img.width, img.height));
      const c = document.createElement("canvas"); c.width = Math.round(img.width * k); c.height = Math.round(img.height * k);
      c.getContext("2d").drawImage(img, 0, 0, c.width, c.height); res(c.toDataURL("image/jpeg", q));
    };
    img.onerror = () => res(src); img.src = src;
  });
}

function grabFrame() {
  const v = $("#cam"); if (!v || !v.videoWidth) return null;
  const c = document.createElement("canvas"); c.width = v.videoWidth; c.height = v.videoHeight;
  c.getContext("2d").drawImage(v, 0, 0); return c.toDataURL("image/jpeg", 0.9);
}

async function processImage(src) {
  if (SCAN.busy) return; SCAN.busy = true;
  try {
    const big = await downscale(src, SCAN.mode === "menu" ? 1800 : 1300);
    if (SCAN.mode === "menu") {
      if (!Store.canScanMenu()) { location.hash = "#/unlock"; return; }
      busy(true, "Reading the menu…", "Finding every gin and ranking it for you");
      const items = await AI.readMenu(big);
      Store.countMenuScan();
      T.menu = { items, at: Date.now() };
      stopCamera(); location.hash = "#/menu";
    } else {
      busy(true, "Identifying…", "Reading the label and matching botanicals");
      const res = await AI.identifyLabel(big);
      if (res.barcode && res.known) Store.learnBarcode(res.barcode, res.gin.id);
      T.scanResult = { ...res, photo: await downscale(src, 420, 0.8) };
      stopCamera(); location.hash = "#/found";
    }
  } catch (e) { busy(false); toast(e.message || "Couldn't read that. Try again."); }
  finally { SCAN.busy = false; }
}

async function onBarcode(code) {
  if (SCAN.busy) return; SCAN.busy = true;
  if (SCAN.stopCodes) { SCAN.stopCodes(); SCAN.stopCodes = null; }
  navigator.vibrate?.(30);
  busy(true, "Looking up " + code, "Checking your scans, the catalogue and Open Food Facts");
  try {
    const res = await AI.lookupBarcode(code);
    if (!res) { busy(false); toast("Barcode not recognised. Try a photo of the label."); SCAN.busy = false; if (SCAN.mode === "barcode") startCamera(); return; }
    T.scanResult = { ...res, barcode: String(code).replace(/\D/g, ""), confidence: res.known ? 95 : res.confidence, photo: res.image || null };
    stopCamera(); location.hash = "#/found";
  } catch (e) { busy(false); toast(e.message); }
  finally { SCAN.busy = false; }
}

function Found() {
  const r = T.scanResult; if (!r) return Discover();
  const g = r.gin, near = E.neighbours(g, Store.gins(), new Set([g.id]), 6);
  return `<header class="top"><button class="icon-btn" data-go="#/scan/label" aria-label="Scan again">←</button><span class="muted small">${r.confidence ? `${r.confidence}% sure` : ""}${r.source ? " · via " + esc(r.source) : ""}</span></header>
    <div class="found">
      <div class="found-art">${r.photo ? `<img src="${esc(r.photo)}" alt=""/>` : ""}${bottleArt(g, { size: .8 })}</div>
      <div class="eyebrow">${r.known ? "Matched" : "New to Gintrest"}</div>
      <h1 class="d-name">${esc(g.name)}</h1>
      <p class="muted">${esc([g.style, g.country, g.abv && g.abv + "%"].filter(Boolean).join(" · "))}</p>
      ${g.note ? `<p class="lede">${esc(g.note)}</p>` : ""}
      <div class="card serve mini"><div class="card-h">Serve it with</div><b>${esc(g.serve.garnish)}</b> and <b>${esc(g.serve.tonic)}${/tonic|none|soda|ale|half/i.test(g.serve.tonic) ? "" : " tonic"}</b></div>
      <div class="card rate"><div class="card-h">Tasted it? Rate it</div>${stars("__found", 0, true)}</div>
      <div class="actions col">
        ${Store.owned(g.id) ? `<button class="btn ghost wide" data-go="#/gin/${esc(g.id)}">Already on your shelf · open</button>` : `<button class="btn primary wide" data-act="keep" data-v="shelf">Add to my shelf</button>`}
        <button class="btn ghost wide" data-act="keep" data-v="view">Just looking · see details</button>
        <button class="link" data-go="#/">Not right? Search instead</button></div>
      ${section("If you like this, try", scroller(near.map(n => tile(n.gin, { score: n.score }))))}
    </div>`;
}

function keepFound(addShelf) {
  const r = T.scanResult; if (!r) return;
  let g = r.gin;
  if (!r.known) g = Store.addCustom(g);
  if (r.barcode) Store.learnBarcode(r.barcode, g.id);
  if (addShelf) {
    if (!Store.canAddToShelf()) { location.hash = "#/unlock"; return; }
    Store.addToShelf(g.id, r.photo && !g.image ? { photo: r.photo } : {});
    toast(`${g.name} added to your shelf`);
  }
  if (T.pendingStars) { Store.rate(g.id, T.pendingStars); T.pendingStars = 0; }
  T.scanResult = null;
  location.hash = "#/gin/" + g.id;
}

function Menu() {
  if (!T.menu) return Discover();
  const s = Store.get();
  let pal = palate();
  if (T.menuTaste.size) {   // quick taste picker overrides / creates a palate for this bar
    const prof = Object.fromEntries(AXES.map(a => [a.id, T.menuTaste.has(a.id) ? 8.5 : 3]));
    pal = { profile: prof, sweet: T.menuTaste.has("sweet") ? 6 : 2 };
  }
  const favs = Object.entries(s.ratings).filter(([, r]) => r.stars >= 4).map(([id]) => Store.gin(id)).filter(Boolean);
  const ranked = T.menu.items.map(it => {
    const score = pal ? E.matchScore(E.vec(pal), E.vec(it.gin)) : null;
    const like = favs.map(f => ({ f, s: E.similarity(f, it.gin) })).filter(o => o.f.id !== it.gin.id).sort((a, b) => b.s - a.s)[0];
    const tags = [];
    if (s.ratings[it.gin.id]?.stars) tags.push(`You rated ${"★".repeat(s.ratings[it.gin.id].stars)}`);
    if (Store.owned(it.gin.id)) tags.push("On your shelf at home");
    if (like && like.s >= 75) tags.push(`Like your ${like.f.name}`);
    return { ...it, score, tags };
  }).sort((a, b) => (b.score ?? 0) - (a.score ?? 0) + (Store.owned(a.gin.id) ? 8 : 0) - (Store.owned(b.gin.id) ? 8 : 0));
  const best = ranked.find(r => !Store.owned(r.gin.id)) || ranked[0];
  const topOwned = ranked[0] && ranked[0] !== best && Store.owned(ranked[0].gin.id) && (ranked[0].score ?? 0) > (best?.score ?? 0) ? ranked[0] : null;
  const picker = `<div class="card"><div class="card-h">${pal && !T.menuTaste.size ? "Ranked for your palate. Fancy something different tonight?" : "What are you in the mood for?"}</div>
    <div class="chips wrap">${[...AXES.map(a => [a.id, a.label]), ["sweet", "Sweeter"]].map(([k, l]) => `<button class="chip ${T.menuTaste.has(k) ? "on" : ""}" data-act="mood" data-v="${k}">${l}</button>`).join("")}</div></div>`;
  if (!ranked.length) return `<header class="top"><button class="icon-btn" data-go="#/scan/menu">←</button><h1 class="page">Bar menu</h1></header><p class="pad muted">No gins found on that menu. Try a closer, flatter photo of the gin section.</p>`;
  return `<header class="top"><button class="icon-btn" data-go="#/scan/menu" aria-label="Rescan">←</button><h1 class="page">Tonight</h1><span class="muted small">${ranked.length} gins found</span></header>
    ${best ? `<div class="best" style="--tint:${axis(E.signature(best.gin, 1)[0].id).color}">
      <div class="best-art">${bottleArt(best.gin, { size: .55 })}</div>
      <div><div class="eyebrow">Order this</div><h2>${esc(best.gin.name)}</h2>
      ${best.score != null ? `<p>${best.score}% match${best.price ? ` · ${esc(best.price)}` : ""}</p>` : best.price ? `<p>${esc(best.price)}</p>` : ""}
      <p class="small">Ask for <b>${esc(best.gin.serve.garnish.toLowerCase())}</b> and <b>${esc(best.gin.serve.tonic)}${/tonic|none|soda|ale|half/i.test(best.gin.serve.tonic) ? "" : " tonic"}</b>.</p>
      ${topOwned ? `<p class="small">Your top match, ${esc(topOwned.gin.name)}, is already on your shelf, so try something new.</p>` : ""}
      ${best.known ? `<button class="btn ghost sm" data-go="#/gin/${esc(best.gin.id)}">Details</button>` : ""}</div></div>` : ""}
    ${picker}
    <div class="rows">${ranked.map(r => `<div class="row menu-row ${r === best ? "top" : ""}">
      <div class="row-art">${bottleArt(r.gin, { size: .3 })}</div>
      <div class="row-body"><div class="row-name">${esc(r.gin.name)}</div>
        <div class="row-sub">${esc(r.raw !== r.gin.name ? r.raw : r.gin.style)}${r.price ? " · " + esc(r.price) : ""}</div>
        ${r.tags.length ? `<div class="row-tags">${r.tags.map(t => `<span>${esc(t)}</span>`).join("")}</div>` : ""}
        <div class="row-serve">${esc(r.gin.serve.garnish)} · ${esc(r.gin.serve.tonic)}</div></div>
      ${r.score != null ? scoreChip(r.score) : ""}
      ${r.known ? `<button class="row-link" data-go="#/gin/${esc(r.gin.id)}" aria-label="Open ${esc(r.gin.name)}">›</button>` : `<button class="row-link" data-act="savemenu" data-i="${T.menu.items.indexOf(T.menu.items.find(x => x.raw === r.raw))}" aria-label="Save">＋</button>`}
    </div>`).join("")}</div>
    ${!pal ? `<p class="muted small pad">Rate a few gins and this list ranks itself to your palate.</p>` : ""}`;
}

/* ---------- router ---------- */
const TABS = [["#/", "Discover", "◎"], ["#/shelf", "Shelf", "▥"], ["scan", "", ""], ["#/match", "Match", "⟡"], ["#/learn", "Learn", "❦"]];

function render() {
  const h = location.hash || "#/";
  const [, root, a, b] = h.split("/");
  if (root !== "scan") stopCamera();
  let html, tab = "#/";
  switch (root) {
    case "gin": html = GinDetail(decodeURIComponent(a || "")); tab = null; break;
    case "shelf": html = Shelf(); tab = "#/shelf"; break;
    case "match": html = Match(); tab = "#/match"; break;
    case "learn": html = Learn(a, b); tab = "#/learn"; break;
    case "unlock": html = Unlock(); tab = null; break;
    case "scan": html = Scan(a); tab = "scan"; break;
    case "found": html = Found(); tab = null; break;
    case "menu": html = Menu(); tab = null; break;
    default: html = Discover();
  }
  document.body.dataset.route = root || "home";
  view().innerHTML = html;
  $("#tabs").innerHTML = TABS.map(([href, label, ico]) => href === "scan"
    ? `<button class="tab-scan" data-go="#/scan/label" aria-label="Scan">${scanIcon()}</button>`
    : `<button class="tab ${tab === href ? "on" : ""}" data-go="${href}"><span>${ico}</span>${label}</button>`).join("");
  if (root === "scan") startCamera();
  if (!render.keepScroll) window.scrollTo(0, 0);
  render.keepScroll = false;
}
const scanIcon = () => `<svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M4 8V5a1 1 0 0 1 1-1h3M16 4h3a1 1 0 0 1 1 1v3M20 16v3a1 1 0 0 1-1 1h-3M8 20H5a1 1 0 0 1-1-1v-3"/><path d="M10 7h4M11 7v2.5c-1.5.8-2 2-2 3.5v4h6v-4c0-1.5-.5-2.7-2-3.5V7"/></svg>`;

function rerender() { render.keepScroll = true; const y = scrollY; render(); scrollTo(0, y); }

/* ---------- events ---------- */
document.addEventListener("click", async e => {
  const go = e.target.closest("[data-go]");
  const act = e.target.closest("[data-act]");
  if (act && act.tagName !== "TEXTAREA" && act.tagName !== "INPUT" && act.tagName !== "FORM") {
    e.preventDefault();
    const { id, v } = act.dataset;
    switch (act.dataset.act) {
      case "back": history.length > 1 ? history.back() : (location.hash = "#/"); return;
      case "style": T.styleFilter = v; rerender(); return;
      case "rate":
        if (id === "__found") { T.pendingStars = +v; act.parentElement.querySelectorAll("button").forEach((b, i) => b.classList.toggle("on", i < +v)); return; }
        Store.rate(id, +v); toast(`Rated ${"★".repeat(+v)}. Your palate is updated.`); rerender(); return;
      case "add": if (!Store.canAddToShelf()) { location.hash = "#/unlock"; return; } Store.addToShelf(id); toast("Added to your shelf"); rerender(); return;
      case "remove": Store.removeFromShelf(id); toast("Removed"); rerender(); return;
      case "wish": Store.toggleWish(id); rerender(); return;
      case "jump": $("#" + v)?.scrollIntoView({ behavior: "smooth" }); return;
      case "seed": T.seed = id; T.lens = "neighbours"; T.pickingSeed = false; location.hash === "#/match" ? rerender() : (location.hash = "#/match"); return;
      case "pickseed": T.pickingSeed = !T.pickingSeed; rerender(); if (T.pickingSeed) $("#seedq")?.focus(); return;
      case "lens": T.lens = v; rerender(); return;
      case "mood": T.menuTaste.has(v) ? T.menuTaste.delete(v) : T.menuTaste.add(v); rerender(); return;
      case "unlock": Store.unlock(); toast("Lifetime access unlocked"); rerender(); return;
      case "reset":
        if (!T.confirmReset) { T.confirmReset = true; act.textContent = "Tap again to delete your shelf, ratings and scans"; setTimeout(() => { T.confirmReset = false; }, 4000); return; }
        T.confirmReset = false; Store.reset(); location.hash = "#/"; return;
      case "closescan": stopCamera(); history.length > 1 ? history.back() : (location.hash = "#/"); return;
      case "shoot": { const f = grabFrame(); if (f) processImage(f); else $("#file").click(); return; }
      case "keep": keepFound(v === "shelf"); return;
      case "savemenu": { const it = T.menu.items[+act.dataset.i]; if (!it) return; const g = Store.addCustom(it.gin); it.gin = g; it.known = true; toast(`Saved ${g.name}`); rerender(); return; }
      case "ask": {
        act.disabled = true; act.innerHTML = `<span class="spinner sm"></span> Asking Gintrest…`;
        try {
          const r = await AI.identifyByName(v);
          if (r.confidence < 30) { toast("Couldn't find a gin by that name"); act.disabled = false; act.innerHTML = "Try again"; return; }
          T.scanResult = { ...r, source: "AI search" }; location.hash = "#/found";
        } catch (err) { toast(err.message); act.disabled = false; act.innerHTML = "Try again"; }
        return;
      }
    }
  }
  if (go) { e.preventDefault(); location.hash = go.dataset.go; }
});

document.addEventListener("input", e => {
  if (e.target.id === "q") { T.query = e.target.value; $("#grid-wrap").innerHTML = grid(); }
  if (e.target.id === "seedq") {
    const q = e.target.value.trim();
    $("#seed-results").innerHTML = q ? E.search(q, Store.gins()).slice(0, 6).map(g =>
      `<button class="row" data-act="seed" data-id="${esc(g.id)}"><div class="row-art">${bottleArt(g, { size: .3 })}</div><div class="row-body"><div class="row-name">${esc(g.name)}</div><div class="row-sub">${esc(g.style)} · ${esc(g.country)}</div></div></button>`).join("") : "";
  }
  if (e.target.dataset.act === "fill") Store.setFill(e.target.dataset.id, e.target.value / 100);
});
document.addEventListener("change", e => {
  if (e.target.dataset.act === "note") { Store.setNote(e.target.dataset.id, e.target.value); toast("Note saved"); }
  if (e.target.dataset.act === "fill") rerender();
  if (e.target.id === "file" && e.target.files[0]) {
    const f = e.target.files[0]; e.target.value = "";
    const url = URL.createObjectURL(f);
    if (SCAN.mode === "barcode") { SCAN.mode = "label"; }   // a still photo goes through vision, which also reads barcode digits
    processImage(url);
  }
});
document.addEventListener("submit", e => {
  if (e.target.dataset.act === "digits") { e.preventDefault(); const c = new FormData(e.target).get("code"); if (c) onBarcode(String(c).replace(/\D/g, "")); }
});

window.addEventListener("hashchange", render);
render();

if ("serviceWorker" in navigator && location.protocol === "https:") navigator.serviceWorker.register("./sw.js").catch(() => {});

// expose for debugging and tests
window.Gintrest = { Store, E, AI, T, render };
