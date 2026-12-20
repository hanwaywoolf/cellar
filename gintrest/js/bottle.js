/* bottle.js — generated bottle art.
 * Each gin gets a stylised silhouette from its `bottle` hints (shape, glass,
 * label, cap colours). Consistent, light, and licence-free until real product
 * imagery arrives from an affiliate feed or a scan. */

const SHAPES = {
  classic:    { bw: 66, bh: 150, sh: 34, nw: 22, nh: 40, ch: 22, r: 10 },
  tall:       { bw: 58, bh: 172, sh: 26, nw: 22, nh: 34, ch: 22, r: 6 },
  apothecary: { bw: 78, bh: 128, sh: 22, nw: 30, nh: 18, ch: 26, r: 14 },
  squat:      { bw: 82, bh: 118, sh: 24, nw: 28, nh: 26, ch: 24, r: 16 },
  shaker:     { bw: 70, bh: 148, sh: 30, nw: 24, nh: 36, ch: 24, r: 18 },
  flask:      { bw: 72, bh: 150, sh: 18, nw: 22, nh: 30, ch: 22, r: 6 },
  hex:        { bw: 68, bh: 150, sh: 22, nw: 24, nh: 34, ch: 22, r: 2 },
  ripple:     { bw: 64, bh: 160, sh: 28, nw: 22, nh: 34, ch: 22, r: 10 },
  jug:        { bw: 84, bh: 120, sh: 40, nw: 20, nh: 22, ch: 16, r: 30 },
};

const W = 140, BASE = 296, CX = W / 2;
let uid = 0;

function outline(s) {
  const L = CX - s.bw / 2, R = CX + s.bw / 2, yb = BASE - s.bh, ys = yb - s.sh, yn = ys - s.nh;
  const nl = CX - s.nw / 2, nr = CX + s.nw / 2;
  return {
    d: `M${L} ${BASE - s.r} Q${L} ${BASE} ${L + s.r} ${BASE} L${R - s.r} ${BASE} Q${R} ${BASE} ${R} ${BASE - s.r}
        L${R} ${yb} C${R} ${yb - s.sh * 0.65} ${nr} ${yb - s.sh * 0.45} ${nr} ${ys} L${nr} ${yn}
        L${nl} ${yn} L${nl} ${ys} C${nl} ${yb - s.sh * 0.45} ${L} ${yb - s.sh * 0.65} ${L} ${yb} Z`,
    L, R, yb, ys, yn,
  };
}

const lum = hex => {
  const n = parseInt(String(hex).replace("#", ""), 16);
  return ((n >> 16 & 255) * 0.299 + (n >> 8 & 255) * 0.587 + (n & 255) * 0.114) / 255;
};

/** SVG markup for a gin's bottle. fill: 0–1 liquid level (default full). */
export function bottleSVG(gin, { fill = 1, size = 1 } = {}) {
  const b = gin.bottle || { shape: "classic", glass: "#e6ecea", label: "#efe9dd", cap: "#2a2a2a", ink: "#2a2a2a" };
  const s = SHAPES[b.shape] || SHAPES.classic;
  const o = outline(s);
  const id = "b" + (++uid);
  const darkGlass = lum(b.glass) < 0.45;
  const liquid = b.liquid || (darkGlass ? b.glass : "#eaf3f6");
  const liqTop = BASE - s.bh * Math.max(0, Math.min(1, fill)) * 0.96;
  const lw = s.bw * 0.8, lh = s.bh * 0.44, lx = CX - lw / 2, ly = BASE - s.bh * 0.62;
  const text = (gin.short || gin.name || "").toUpperCase();
  const fs = Math.max(7, Math.min(13, (lw * 1.55) / Math.max(4, text.length)));
  const deco = [];
  if (b.shape === "shaker") for (let i = 1; i <= 3; i++) deco.push(`<line x1="${o.L + 3}" x2="${o.R - 3}" y1="${o.yb + i * 7}" y2="${o.yb + i * 7}" stroke="rgba(255,255,255,.22)" stroke-width="1.4"/>`);
  if (b.shape === "hex") deco.push(`<line x1="${CX - s.bw * 0.22}" x2="${CX - s.bw * 0.22}" y1="${o.yb}" y2="${BASE - 4}" stroke="rgba(255,255,255,.25)"/><line x1="${CX + s.bw * 0.22}" x2="${CX + s.bw * 0.22}" y1="${o.yb}" y2="${BASE - 4}" stroke="rgba(0,0,0,.12)"/>`);
  if (b.shape === "ripple") for (let i = 0; i < 6; i++) deco.push(`<path d="M${o.L} ${o.yb + 14 + i * 22} q${s.bw / 4} -6 ${s.bw / 2} 0 t${s.bw / 2} 0" fill="none" stroke="rgba(255,255,255,.28)" stroke-width="1.2"/>`);
  if (b.shape === "jug") deco.push(`<path d="M${o.R - 4} ${o.yb - 6} q22 8 6 40" fill="none" stroke="${b.glass}" stroke-width="7" stroke-linecap="round"/>`);

  return `<svg class="bottle-svg" viewBox="0 0 ${W} 300" width="${W * size}" height="${300 * size}" role="img" aria-label="${(gin.name || "").replace(/"/g, "")} bottle">
  <defs>
    <linearGradient id="${id}g" x1="0" x2="1">
      <stop offset="0" stop-color="${b.glass}" stop-opacity="${darkGlass ? 1 : 0.55}"/>
      <stop offset=".45" stop-color="${b.glass}" stop-opacity="${darkGlass ? 0.85 : 0.25}"/>
      <stop offset="1" stop-color="${b.glass}" stop-opacity="${darkGlass ? 1 : 0.6}"/>
    </linearGradient>
    <linearGradient id="${id}l" x1="0" x2="1">
      <stop offset="0" stop-color="${liquid}" stop-opacity=".75"/><stop offset=".5" stop-color="${liquid}" stop-opacity=".45"/><stop offset="1" stop-color="${liquid}" stop-opacity=".8"/>
    </linearGradient>
    <clipPath id="${id}c"><path d="${o.d}"/></clipPath>
  </defs>
  <ellipse cx="${CX}" cy="${BASE + 2}" rx="${s.bw * 0.55}" ry="4" fill="rgba(0,0,0,.35)"/>
  <path d="${o.d}" fill="url(#${id}g)"/>
  <rect x="0" y="${liqTop}" width="${W}" height="${BASE - liqTop}" fill="url(#${id}l)" clip-path="url(#${id}c)"/>
  ${deco.join("")}
  <rect x="${lx}" y="${ly}" width="${lw}" height="${lh}" rx="3" fill="${b.label}" ${lum(b.label) > 0.8 ? 'stroke="rgba(0,0,0,.08)"' : ""}/>
  <line x1="${lx + 6}" x2="${lx + lw - 6}" y1="${ly + lh * 0.3}" y2="${ly + lh * 0.3}" stroke="${b.ink}" stroke-opacity=".35" stroke-width=".8"/>
  <text x="${CX}" y="${ly + lh * 0.56}" text-anchor="middle" font-family="Poppins,system-ui,sans-serif" font-weight="700" font-size="${fs * 0.82}" letter-spacing=".4" fill="${b.ink}">${esc(text)}</text>
  <text x="${CX}" y="${ly + lh * 0.78}" text-anchor="middle" font-family="Poppins,system-ui,sans-serif" font-size="5.2" letter-spacing="1.4" fill="${b.ink}" fill-opacity=".7">${gin.abv ? esc(gin.abv) + "% VOL" : "GIN"}</text>
  <rect x="${CX - s.nw / 2 - 3}" y="${o.yn - s.ch}" width="${s.nw + 6}" height="${s.ch + 2}" rx="3" fill="${b.cap}"/>
  <path d="M${o.L + 7} ${o.yb + 10} L${o.L + 7} ${BASE - 14}" stroke="rgba(255,255,255,.55)" stroke-width="3" stroke-linecap="round" opacity=".6"/>
  <path d="M${CX - s.nw / 2 + 4} ${o.yn + 4} L${CX - s.nw / 2 + 4} ${o.ys + 4}" stroke="rgba(255,255,255,.5)" stroke-width="2" stroke-linecap="round" opacity=".5"/>
</svg>`;
}

/** Real image if we have one, generated art otherwise. */
export function bottleArt(gin, opts = {}) {
  const src = opts.photo || gin.image;
  if (src) return `<img class="bottle-img" src="${esc(src)}" alt="${esc(gin.name)}" loading="lazy" onerror="this.replaceWith(document.createRange().createContextualFragment(window.__bottleFallback(this.dataset.gid)))" data-gid="${esc(gin.id)}">`;
  return bottleSVG(gin, opts);
}

function esc(s) { return String(s ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c])); }
