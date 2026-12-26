# Ginterest: App Store submission pack

Everything to paste into App Store Connect, in the order the screens ask for it. Character counts are inside Apple's limits.

## 1. App information

| Field | Value |
|---|---|
| Name (30) | Ginterest: Gin Scanner & Guide |
| Subtitle (30) | Scan, rate and match your gin |
| Bundle ID | app.ginterest |
| SKU | ginterest |
| Primary category | Food & Drink |
| Secondary category | Lifestyle |
| Content rights | Does not contain third-party content you lack rights to (bottle pictures are drawn by the app, not photographs) |
| Copyright | 2026 Vinterest.app Limited |

## 2. Pricing and availability

- App price: Free.
- Availability: start with Australia, United Kingdom, United States, Canada, New Zealand, Ireland (the six countries the app has a legal age and shops for). Add more later.

## 3. Version page

**Promotional text (170)**

Scan any gin to see what it tastes like, how to serve it and how well it suits you. Ten flavours, a botanical wheel, bar-menu scanning and a layout made for iPad.

**Description (4000)**

Ginterest is the gin companion. Point your camera at a bottle and it tells you what's in it, where it's from, how to serve it, and how well it matches your taste.

SCAN ANYTHING
• A label: one bottle, read in seconds.
• A whole shelf: one photo adds every bottle it can read.
• A barcode: for the shop, when the label faces away.
• A bar's menu: every gin on the list, ranked for you, with the one to order at the top.

A MATCH FOR YOUR TASTE
Every gin is placed on ten flavours: juniper, citrus, fruit, berry, floral, green, herbal, savoury, earthy and spice. Rate a few gins you've tried and Ginterest gives every other gin a match score, with the reason in plain words.

THE PERFECT SERVE
Garnish, mixer, glass and ratio for each gin, and why it works.

YOUR SHELF
See your bottles standing on the shelf. Rate each to a tenth of a star, add a tasting note, and track how much is left. Ginterest shows which flavours your shelf covers and which gin would round it out.

GINDNA
Your taste, worked out from your ratings: your portrait across the ten flavours, the botanicals in your favourites, and Ginsights that tell you what to look for on a label and what to ask for at the bar.

LEARN
A flavour wheel with every botanical beside the flavour it gives. Styles, tonics and mixers explained. Short courses and quizzes that take you from curious to expert.

FAIR PRICING
Free to start, with 8 bottles on your shelf and a monthly allowance of scans. One payment unlocks unlimited bottles and many more scans, for life. No subscription. No ads.

Ginterest is for people of legal drinking age. Please drink responsibly.

**Keywords (100, comma separated, no spaces)**

gin,tonic,cocktail,botanicals,juniper,distillery,bar,spirits,tasting,rating,shelf,label,sloe,drinks

**Support URL:** https://gintrest.com/ginterest/ (change to https://ginterest.app/ once that domain is connected)

**Marketing URL:** same as above

**Privacy Policy URL:** https://gintrest.com/gin/#/privacy

**What's New (first version):** leave empty; Apple doesn't ask for it on version 1.0.

## 4. Screenshots

In the `screenshots` folder beside this file.

| Apple's slot | Folder | Size |
|---|---|---|
| iPhone 6.9" display (required) | `iphone-6.9` | 1290 × 2796 |
| iPad 13" display (required because the app runs on iPad) | `ipad-13-portrait` or `ipad-13-landscape` | 2064 × 2752 or 2752 × 2064 |

Upload in numbered order: home, gin match, shelf, GinDNA, flavour wheel, discover. Pick one iPad orientation, not both. These are plain app screens without caption banners.

## 5. In-app purchase

| Field | Value |
|---|---|
| Type | Non-Consumable |
| Reference name | Lifetime access |
| Product ID | ginterest_lifetime |
| Price | US$6.99 (launch); raise to US$9.99 later |
| Display name | Lifetime Access |
| Description (55) | Unlimited shelf and more scans. One payment, no ads. |
| Image (optional) | `in-app-purchase-image-1024.png` |
| Review screenshot | `in-app-purchase-review.png` |
| Review notes | Unlocks unlimited shelf bottles and higher monthly scan limits. Opened from Account > Lifetime access. Restore purchase is on the same screen. |

Add the purchase to the version ("In-App Purchases and Subscriptions" on the version page) before submitting, or it won't be reviewed with the app.

## 6. Age rating

Answer "None" to everything except:

- **Alcohol, Tobacco, or Drug Use or References:** Frequent/Intense.

Apple will assign its highest age band. Also answer:

- Unrestricted web access: No.
- Gambling, contests: No.
- User-generated content shared with others: No (ratings and notes are private to the account).

## 7. App Privacy ("nutrition label")

My reading of what the app sends to the server. Check it against your own understanding before you publish it, because this declaration is a legal statement in your name.

**Tracking:** No. Ginterest does not track users across other companies' apps or sites, and has no ads.

| Data type | Collected? | Linked to the user? | Purpose |
|---|---|---|---|
| Email address | Yes, only if they sign in | Yes | App functionality (account and sync) |
| User ID | Yes, if signed in | Yes | App functionality |
| Device ID | Yes (an id the app makes up for itself, to count scans) | Yes | App functionality |
| Purchase history | Yes (through RevenueCat) | Yes | App functionality |
| Other user content | Yes, if signed in: shelf, ratings, tasting notes, quiz progress | Yes | App functionality |
| Product interaction | Yes: a count of scans by kind, with no photo, gin or text kept | Yes | App functionality |
| Photos | No. A photo is sent to be read and is not stored | n/a | n/a |
| Location | No. The country is chosen by the user, not looked up | n/a | n/a |

## 8. App Review information

- **Sign-in required:** No. The app works without an account, so no demo login is needed.
- **Contact:** your name, phone and hello@vinterest.app.
- **Notes for the reviewer:**

  Ginterest identifies gins from a photo of the label, a barcode, a shelf or a bar menu, and explains each gin. It does not sell or deliver alcohol. On first launch it asks the user's country and confirms they are of legal drinking age. No account is needed to use it. The one in-app purchase, Lifetime Access (ginterest_lifetime), is on Account > Lifetime access, with Restore purchase on the same screen. To try a scan without a bottle, open Discover and search for any gin by name.

## 9. Export compliance

"Does your app use encryption?" The build already declares `ITSAppUsesNonExemptEncryption = false` (it only uses standard HTTPS), so App Store Connect shouldn't ask. If it does: uses only exempt encryption.

## 10. Order of work

1. Create the app record (done, from your screenshot).
2. Run the "Ginterest TestFlight" workflow in GitHub Actions to upload a build.
3. Finish the in-app purchase (section 5) and set up RevenueCat: project "Ginterest", entitlement `unlock`, an offering with a Lifetime package containing `ginterest_lifetime`.
4. Set Cloudflare variables on the vinterest Pages project: `GIN_REVENUECAT_IOS_KEY` and `GIN_REVENUECAT_SECRET_KEY`.
5. Test on TestFlight with a sandbox Apple ID: buy, delete the app, reinstall, Restore purchase.
6. Fill in sections 1 to 9, attach the build and the purchase to the version, and submit.

Review usually takes one to three days. To be live before New Year's, submit by 28 December.

## Not yet tested

- The TestFlight workflow has never run for Ginterest.
- No real purchase has been made, so the RevenueCat link is unproven.
- The app has not been opened on a real iPhone or iPad build.
- The privacy and terms pages were written by me from what the app does; nobody else has read them.
