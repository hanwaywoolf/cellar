# Reply to App Review (Guideline 2.1, 27 December 2026)

Fill in the two [square brackets], then paste the text into the App Store Connect reply and into App Review Information > Notes. Send it only with the new build, because build 41 has no account deletion or reviewer sign-in.

---

Hello, thank you for the review. We have uploaded a new build, 1.0 (51), which adds in-app account deletion and a review sign-in. Our answers are below, and the screen recording is attached.

1. SCREEN RECORDING
Recorded on a physical device running the latest operating system. It starts with launching the app and shows the age check, browsing and searching, scanning a bottle, rating it, scanning a bar menu, the shelf, creating an account and signing in, buying Lifetime Access, and deleting the account.
Users cannot post to or message each other, so there are no reporting or blocking controls. Ratings, notes and photos are private to the user. A scan can add a gin's factual details (name, flavours, serve) to our catalogue. No user's text, photo or identity is shown with it, and we can correct or remove any entry.

2. PURPOSE AND AUDIENCE
Ginterest is a guide to gin for adults of legal drinking age. Shelves and bar menus list many gins with little explanation, so people tend to buy the one they already know. Ginterest identifies a gin from a photo or barcode, explains its flavour, botanicals, origin and how to serve it, and shows how well it suits the user's own ratings. It also has short courses about gin. It does not sell or deliver alcohol.

3. HOW TO USE IT
No account is needed.
- On first launch, choose a country and confirm you are of legal drinking age.
- Without a bottle: open Discover and tap or search for any gin, for example Hendrick's.
- To scan: tap the green Scan button and photograph a gin label, a shelf or a bar menu, or tap the upload button to use a saved photo.
- Rate a gin on its page. Match scores and the GinDNA taste profile (Shelf > GinDNA) come from those ratings.
- Account is reached from Home. Sign-in is optional and uses a code sent by email. To sign in without the email, use:
  Email: [REVIEWER_EMAIL]
  Code: [REVIEWER_CODE]
  Tap "Email me a code", then type the code above.
- To delete an account: Account > Delete my account. To test this, please sign in with an email address of your own, so the review account above stays available.

4. EXTERNAL SERVICES
- Anthropic (Claude): AI that reads scanned photos and describes gins. Photos sent for reading are not stored. If a user adds a scanned bottle to their shelf, a small copy of its label photo may be saved with it, privately, in their own account.
- Supabase: sign-in and database.
- Cloudflare: hosting and our server.
- RevenueCat with Apple In-App Purchase: purchases.
- Open Food Facts: public product names and photos for barcodes.

5. REGIONAL DIFFERENCES
The features are the same everywhere. The country the user picks sets the minimum age shown and which shops' websites are linked from a gin's page. Prices appear in the local App Store currency.

6. REGULATED INDUSTRY AND THIRD-PARTY MATERIAL
Ginterest is an information app. It does not sell, deliver or take orders for alcohol. It checks for legal drinking age on first launch. Gin names are used only to identify products. Bottles are shown as our own drawings, except that a barcode scan may show the product photo from Open Food Facts, an open database, and a user's shelf may show their own photo. We are not affiliated with the brands.

7. IN-APP PURCHASE
One non-consumable, Lifetime Access (ginterest_lifetime), found at Account > Lifetime access, with Restore purchase on the same screen. It is a single payment, not a subscription. It gives unlimited shelf bottles (free: 8), 150 label scans and searches a month (free: 10), and 20 shelf or menu scans a month (free: 3).

---
