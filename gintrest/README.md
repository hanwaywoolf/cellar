# Gintrest

A gin companion: scan a bottle, a barcode or a bar menu, build your home shelf, rate what you drink, and get matched to the next bottle with its perfect serve. One-time purchase, no subscription.

This folder is a standalone app. It shares no code or UI with CoChez Cellar in the repo root; only the deployment pattern (static files plus a Cloudflare Pages Function holding the API key) is the same.

## What works in this prototype

| Area | What it does |
|---|---|
| Scan a bottle | Camera or photo upload → Claude vision identifies the gin, matches it to the catalogue (or builds a profile for an unknown gin), and reads barcode digits if visible |
| Scan a barcode | Live detection (native `BarcodeDetector` on Android Chrome, ZXing fallback elsewhere) or typed digits → your learned barcodes → Open Food Facts → AI identification |
| Scan a bar menu | Photo of the gin list → every gin extracted, ranked against your palate, with an "Order this" pick and what garnish and tonic to ask for. A mood picker re-ranks for tonight |
| Search | 45 catalogue gins by name, botanical, country or style; "Ask Gintrest" identifies anything not in the catalogue |
| Shelf | Your bottles, fill level, styles owned, flavour-coverage bars, wishlist |
| Rating | 1–5 stars and tasting notes per gin; ratings drive the palate |
| Matching | **Neighbours** (closest gins to one you like), **Round out** (bottles that cover flavour your shelf lacks, filtered to ones that suit you), **For you** (ranked by palate) |
| Learn | Palate-trainer flight built from your shelf, flavour wheel, 8 styles, 22 botanicals, 9 mixers |
| Lifetime unlock | Free tier: 8 shelf bottles, 2 menu scans. The unlock button is a stub with no payment |
| Find & buy | Affiliate links per gin (placeholders in `js/data.js` → `CONFIG.affiliates`) |

## How matching works

Every gin is a 9-number flavour vector: juniper, citrus, floral, herbal, spice, earthy, fruit, savoury (0–10) plus sweetness. Similarity is cosine similarity after subtracting the catalogue average, so two gins only score as close when they differ from a typical gin in the same direction. Your palate is a blend of the gins you own and rate: 4–5 stars pull toward a gin's profile, 1–2 stars push away. All of it is in `js/engine.js` and runs on the device, so it's instant and costs nothing per use. Claude is only called for image reading and for identifying gins that aren't in the catalogue.

## Files

```
index.html          app shell
styles.css          all styling
claude-bridge.js    window.claude.complete → POST /claude
functions/claude.js Cloudflare Pages Function → Anthropic Messages API
js/data.js          catalogue, botanicals, styles, tonics, price + affiliate config
js/engine.js        vectors, similarity, palate, neighbours, complements, name matching
js/store.js         localStorage state (shelf, ratings, wishlist, learned barcodes)
js/ai.js            label / menu / name identification, barcode lookup chain
js/bottle.js        generated SVG bottle art
js/app.js           views, router, scanning, events
```

No build step. Plain ES modules.

## Deploy (Cloudflare Pages)

1. Workers & Pages → Create → Pages → Connect to Git → this repo.
2. Build command: empty. **Root directory: `gintrest`**. Output directory: `/`.
3. Settings → Variables and Secrets: add `ANTHROPIC_API_KEY` as a secret. Optional: `CLAUDE_MODEL` (default `claude-opus-5-5`; `claude-haiku-5-5` is far cheaper per scan if accuracy holds up in testing) and `CLAUDE_EFFORT` (default `low`).
4. Redeploy so the function picks up the secret. Camera access needs HTTPS, which `*.pages.dev` provides.

To run locally without the function, serve the folder (`python3 -m http.server`) and everything except scanning and "Ask Gintrest" works.

## Before launch

- **Catalogue accuracy.** Flavour profiles and perfect serves in `js/data.js` are editorial estimates written for the prototype. Have a gin specialist review them; they drive every recommendation.
- **Type and shape.** Matches Vinterest: Poppins 600 for headings, labels and buttons, 500 for chips and tabs, 400 for body; squared-off 6–10px corners instead of pills.
- **Bottle imagery.** Bottles are generated SVGs so nothing is licensed or scraped. Set `image` on a gin to use a real product shot; affiliate retailers usually supply image feeds, and barcode scans already pull the Open Food Facts front image when one exists.
- **Barcodes.** No barcodes are bundled. They're learned from confirmed scans and looked up on Open Food Facts. Add `barcodes: ["..."]` per gin once you have verified EANs from partners.
- **Payment.** Wire the unlock button to a one-time purchase (Stripe Checkout for web, or App Store / Play billing if wrapped as a native app) and verify server-side.
- **Affiliate links.** Replace the search URLs and tag in `CONFIG.affiliates` with the deep links your programmes issue.
