# GharAxis v23 — 3-Level Alerts Setup Guide (Marathi / Hinglish)

## Level 1: Zero-Cost Instant Alerts (Aata Lagech Chalu!)
- `index.html`, `super-admin.html`, `service-worker.js`, `firebase-messaging-sw.js` GitHub var upload kara aani `firestore.rules` Firebase Console madhe Publish kara.
- Visitors, Parcels (4-digit OTP), Shop Orders, aani Guard Status updates sathi **open-tab ringtone + vibration** lagech chalu hoil (member, rented, guard, shop saglyansathi).
- Gate Entry var pratyek visitor/parcel samor **📲 WA Alert / WA OTP**, **📞 Call**, aani Shop orders samor **📲 WA Customer / WhatsApp Shop** button aale aahe.
- Var header madhe **🔔** button dablyavar konihi (Shopkeeper pan!) notifications & ringtone test karu shakto.

## Level 2: Background Web Push (FCM — Phone Lock Aslyavar Banner + Chime)
1. **Firebase Console → Project Settings → Cloud Messaging → Web Push certificates → Generate key pair** var click karun **VAPID Public Key** copy kara.
2. **Super Admin → Society Settings → 🔔 Level 2 & 3 Alerts** madhe (kinva Secretary → More → Push & WhatsApp API) to **VAPID Key** paste karun Save kara.
3. Users ne header madhil **🔔 → Enable Background Push Alerts** dablyavar tyancha token `fcmTokens` madhe save hoil.
4. Backend trigger chalu karnyasathi Firebase **Blaze (pay-as-you-go)** plan var:
   ```bash
   cd firebase-functions && npm install
   cd .. && firebase deploy --only functions
   ```
   (Chhotya/medium societies cha FCM kharcha usually free tier madhech rahu shakto; billing alert aadhiच set theva.)
5. **iPhone (iOS 16.4+) Note:** Safari → Share → **Add to Home Screen** kelyavarach web push alerts yetat.

## Level 3: Android APK (Custom Loud Doorbell Ringtone) & Auto-IVR Call
- **Android APK:** `capacitor-android-app/README_APK.md` madhle steps follow kara — tyane tumchach live Vercel app Play Store / APK madhe custom `doorbell_ring.wav` sobat chalel.
- **Auto-IVR Call Fallback (30 sec timeout):**
  - Exotel / Knowlarity / Twilio madhe webhook banvun tyachi URL **Super Admin → Society Settings → Auto-IVR Call Webhook URL** madhe paste kara, `Timeout (sec)` = `30` theva aani **Enable Auto-IVR** checkbox ON kara.
  - Visitor `Pending` rahun 30 second jhale ki automatic voice call alert trigger hote (ani Watchman samor **☎️ IVR Call** manual button pan aahe).

## Worker-Only ID KYC Update (v15)
- Aadhaar / ID proof fakt Workers & Staff (Watchman, Maid, Driver, Cook, Cleaner, Gardener, Maintenance, Contractor) sathi thevle aahe — Visitors / Guests sathi nahi.
- Super Admin madhye **Watchmen** (full profile + login + safe masked ID) aani **Workers KYC** vegle tabs dile aahet.

## Feature Toggle Strict Enforcement (v16)
- Super Admin kadun kontahi feature OFF kartaach Live mode (`onSnapshot`) aani Demo mode (`storage` sync) donhi madhye bottom navigation, More menu, cards, background monthly bills, ringtones/alerts aani submit/click handlers lagech band hotat.
- Sarv 19 `renderServicesTab()` sections swatachya feature key var independently lock kele aahet (Services OFF asle tarihi Tenants/Parking/Assets/Documents/Shops vegle control hotat).

## PhonePe-Style Big Branded QR Standee (v17)
- `patrol-qr-modal` (index.html) aani `sa-qr-modal` (super-admin.html) donhi **1200×1920 px HD PNG** PhonePe-style standee design madhye upgrade kele aahet (App Name `GharAxis`, Logo, Society Name, Society ID, Address, Secretary/Helpline, Flats, Wings, Gates, Shops, Checkpoint Code/GPS).
- `@media print` CSS (`body.print-qr` / `body.sa-print-qr`) fix kele aahe — Print Standee button dabtaach exact rangin poster print/PDF hoto.
- Society QR scan kartaach `?soc=<ID>` param mule login screen var Society ID aapoap bharla jato.

## Universal Camera + File & Patrol QR/Code Choice (v18)
- **Expenses, Earnings & All Forms:** Society Ledger (Income/Expense), Festival Income/Expense, Water Tanker/Diesel/AMC, EV Sub-Meters, Payment Proof, Complaints, Gallery, Notices, Docs, Marketplace, Gate Visitor/Parcel (no visitor ID proof), Worker/Watchman KYC & Profiles, Vehicles, Parking, Tenant/NOC, Permits, Vendors, Smart Infra, Gov Compliance, Safety, Community Extras, Events, Shop Products, and Super Admin Ad Banner — sarv thikani **📷 Camera** (live + flip + native fallback) + **📁 File** + auto-compression + preview + zoom lightbox add kele aahet.
- **Super Admin Finance Tab:** Bills, Ledger aani Festival transactions var zoomable bill/receipt thumbnails distat.
- **Watchman Patrol Choice:** Pratyek pending checkpoint var **`📷 Scan QR`** aani **`⌨️ Code Taka`** ase donhi clear buttons dile aahet (aani modal chya aat instant tab switcher + GPS status + `verifyMethod` log). Admin checkpoint add kartana `Both / QR Only / Code Only` nivdu shaktat (default: Both).

## Clean PhonePe-Style A4/A5 QR Standee Redesign (v19)
- **Exact Print Ratio:** Canvas `1200×1920` (narrow) badlun **`1414 × 2000 px`** (exact ISO A4 / A5 $\sqrt{2}$ ratio) kela aahe — acrylic standee madhye zero cropping / stretching.
- **Huge Dominant QR:** QR code `700px` (`58%` width) badlun **`960 × 960 px`** (`1030px` frame = **`73%` width**) kela aahe — +116% jast scan area! Center logo safe **`16.6%`** (`ecc=H`), `#111827` dark contrast on pure white.
- **Zero Clutter (No Gichamid):** Duplicate `SOCIETY ID` kadhun ekach clean `SOC ID` pill thevla aahe, header centred **`GharAxis`** wordmark kela aahe, nested grey box kadhun white airy typography + hairline divider vaparle aahe, aani print tips poster baher (`no-print`) shift kele aahet.
- **`@media print` Fix:** Both `index.html` aani `super-admin.html` madhye exact **`186mm × 263mm`** centered A4 print box.

## Multi-Slot Patrol QR, Per-Slot Watchman Duty & Leave Backup (v20)
- **Super Admin Limit:** Settings/Edit Pricing madhye **Max Time Slots / QR** (`0` = unlimited, default `6`) aani **Secretary Custom Times** toggle.
- **Per-Slot Watchman Assignment:** Checkpoint add kartana 10:00, 12:00, 14:00, 16:00, 20:00 presets/slots sobat pratyek veli **Watchman Name + ID** select karta yete.
- **Leave & Backup Swap:** Watchman app madhun sutti request pathvu shakto; Secretary **Approve** kartaach dusra **Backup Watchman** select karun tya slot var swap hoto (Reject kelyavar original duty kaayam).

## Subscription Billing & Renewal Lock Fix (v22)
- `getLockedSelectedPlan()` now falls back to `socData.perFlatRate` and `socData.monthlyFee` when checkboxes are unchecked or `0`, preventing `₹0` totals.
- `updateLockedRenewLabel()` disables the renewal button when `total <= 0`.
- `openPlatformSubscriptionCheckout()` blocks unpaid demo auto-renewals when no live Razorpay key is configured, and `completeSubscriptionRenewal()` requires a valid non-demo `razorpay_payment_id`.

## 3-Tier Pricing, Bill of Supply PDF & Landing Calculator (v23)
- Replaced per-module ₹2 framing with Starter (₹5/flat, min ₹1,000), Smart Society (₹10/flat), and Enterprise (₹15/flat) plans while keeping all 30 modules and Super Admin manual toggles + custom discount %.
- Added non-GST **Bill of Supply** PDF generator in `super-admin.html` with Udyam number, billing period, Bank/UPI QR details, and automatic total calculation.
- Added bilingual (EN/MR) pricing section, 50–2000 flat cost slider, USPs, and 1-month free trial callback form in `index.html`.

## Feature Keys Sync & Zero-Pricing Reset Fix (v24)
- Synced `GHARAXIS_PLANS` (`starter`, `smart`, `enterprise`) with all 30 real `.feat-chk` keys in `super-admin.html`.
- Fixed `recalcFeatureRatePreview()` so checking modules when per-module prices are `0` falls back to the active tier/per-flat rate instead of `₹0/flat/mo`.
- Preserved `planTier` and `discountPct` on reset/restore defaults.

## v25: Base Plan + ₹1.50/Flat Extra Features, Check Pricing Calculator, Super Admin Inquiries & FlatNo Fix

## v26 Fix: Wired Missing JS Listeners
- Fixed `super-admin.html` so `#edit-plan-tier`, `#edit-discount-pct`, `#apply-plan-modules-btn`, `#open-bos-modal-btn`, `#bos-form`, and `#refresh-trial-inquiries-btn` all work reliably.
- Fixed `index.html` so `#gx-flat-slider`, `#gx-check-pricing-box`, `#gx-lang-toggle-btn`, `#gx-trial-form`, and flat number normalization all run reliably.

## v27 Fix: Locked Subscription Screen Plan Pricing
- Replaced ₹0/flat per-feature display in `showLockedScreen()` with Starter (₹5), Smart Society (₹10), and Enterprise (₹15) plan selector + ₹1.50/flat extra-module pricing.
- Fixed `getLockedSelectedPlan()` to read `.locked-feat-chk` and always call `updateLockedRenewLabel()`.

## v28 Fix: Strict Auto-Select / Auto-Unselect by Plan Tier
- In `index.html` (`showLockedScreen` + `applyLockedPlanCheckboxes`), switching between Starter (6 modules), Smart Society (21 modules), and Enterprise (all 30 modules) automatically checks **only** that plan's included modules and unchecks the rest.
- Included modules show an `Included` badge; unselected modules outside the plan show `+₹1.5/flat`. Checking any outside module adds `+₹1.50/flat/mo` to the renewal price.
- In `super-admin.html`, changing `#edit-plan-tier` now automatically syncs the `#features-form .feat-chk` checkboxes to match the selected plan tier.

## v29 Fix: Hide Ad Banner (`localAds`)
- Excluded `localAds` from the locked-screen feature picker in `index.html` and removed it from `enterprise.modules` in `super-admin.html`.
- Disabled rendering of `#local-ad-banner` in `index.html` so sponsor banners are not shown to societies.

## v30: Silent Community/Promo Banner Support
- Re-enabled `#local-ad-banner` in `index.html` without exposing ad/sponsor labels in the UI or locked-screen feature picker.

## v31: Fixed Minimum Monthly Fees (₹1,000 / ₹1,500 / ₹2,000)
- Starter Plan: ₹5/flat/mo (minimum ₹1,000/mo)
- Smart Society Plan: ₹10/flat/mo (minimum ₹1,500/mo)
- Enterprise Plan: ₹15/flat/mo (minimum ₹2,000/mo)
- Above the minimum threshold, pricing scales automatically by `flats * (planRate + extraModules * 1.5)`.

## v32: WhatsApp Business Auto-API Rate Set to ₹3/Flat/Month
- Updated `whatsappAuto` extra add-on charge from ₹1.50/flat/mo to **₹3/flat/mo** in both `index.html` (locked-screen picker & calculator) and `super-admin.html` (`recalcFeatureRatePreview` & save handler).
- All other outside-plan extra modules remain **₹1.50/flat/mo**.

## v33: Attractive A4 Bill of Supply & Multi-Month Calculation Fix
- Added `#bos-months` (1, 3, 6, 12 months) selector so quarterly/annual invoices multiply the monthly fee properly (`monthlyBase * months`).
- Replaced the plain text PDF with an attractive, print-ready A4 HTML **Bill of Supply** (gradient navy header, Non-GST badge, structured line-item table, totals card, audit-compliant Bank/UPI box, and Authorized Signatory).

## v34: Fully Auto-Operated Bill of Supply on Extend (by Society ID)
- Added **Auto-generate Bill of Supply (PDF) from Society ID** checkbox (`#extend-auto-bill`) inside the Extend Subscription modal in `super-admin.html`.
- Clicking `+1/+3/+6/+12 Months` and confirming Extend automatically pulls the society's name, ID, flats, plan tier, discount %, and renewal duration to open the print-ready A4 Bill of Supply.

## v35 Final Polish & Cleanup
- Replaced remaining explicit `"Sponsor Ad"`, `>Ad<`, and `"Local Partner Offer"` labels inside `#local-ad-banner` with neutral `"Community Update"` / `"Update"` / `"Info"` labels.
- Upgraded **Trial & Rate Inquiries** in `super-admin.html` with Firestore `trialLeads` sync, **Mark Contacted**, and **Delete** buttons (with `localStorage` fallback).
- Updated `index.html` trial form to also write new callback inquiries to top-level `trialLeads` in Firestore when available.
- Bumped service worker cache to `gharaxis-pwa-v41`.

## v36: 500-Feature Smart Suite, Quick Tools & SaaS Backup
- Added **✨ 500+ Smart Suite & Tools** modal in `index.html` indexing all 500 capabilities across 20 categories with instant keyword search (`#gx-500-search`).
- Added live header quick tools: **Global Quick Search** (`#gx-global-quick-search`), **Senior Citizen Daily Check-In ("I'm Okay")**, **A+ Large Text** accessibility toggle, **Instant Guest QR Pass** generator, and **Renovation / RERA / Tower Log** recorder.
- Added **Export Full SaaS Backup (JSON)** in `super-admin.html`.
- Bumped service worker cache to `gharaxis-pwa-v42`.

## v37: Worker ID Card Allotment & QR Scan Entry Login
- Added **🪪 Worker ID & QR** button in the app header opening `#gx-worker-id-modal`.
- **Allot New Worker ID:** Auto-assigns sequential IDs (`WRK-001`, `WRK-002`, ...), optional photo upload, role, phone, and assigned flat/gate.
- **Digital ID Cards:** Renders printable, verified-badge ID cards with QR code (`GHARAXIS|WRK-xxx|Name|Role`), `INSIDE`/`OUTSIDE` status, and one-tap Print ID / Check-In / Check-Out / Delete.
- **QR Scan Entry / Login:** Live camera scanner (`BarcodeDetector`) with instant manual Worker ID fallback and full Entry/Exit attendance log.
- Bumped service worker cache to `gharaxis-pwa-v43`.

## v38: Firestore Live Sync for Worker IDs & QR Entry Logs
- Added real-time Firestore sync (`societies/{societyId}/workers` and `societies/{societyId}/workerQrLogs`) with `localStorage` fallback so Watchman and Committee devices stay in sync.
- Added Firestore rules for `workers` and `workerQrLogs` subcollections in `firestore.rules`.
- Bumped service worker cache to `gharaxis-pwa-v44`.

## v39: Mobile Settings Quick Suite & Senior Care A+ Large Text
- Added **Mobile Settings & Quick Suite** inside `#more-menu-modal` with one-tap access to:
  - **✨ 500+ Suite**
  - **🪪 Worker QR**
  - **🏠 Flats**
  - **👴 Senior Care A+ Large Text** toggle (persisted in `localStorage`, enlarges text & tap targets).
- Bumped service worker cache to `gharaxis-pwa-v45`.

## v40: Language, Bell (Alerts) & Mic (Voice) in Mobile Settings
- Added **🌐 Language**, **🔔 Bell / Alerts**, and **🎤 Mic / Voice** quick buttons inside **Mobile Settings & Quick Suite** (`#more-menu-modal`).
- Wired directly to existing app controls (`#gx-lang-toggle-btn` / `#lang-switcher`, `#header-alert-btn` / `#alert-center-modal`, and `#header-voice-btn`).
- Bumped service worker cache to `gharaxis-pwa-v46`.

## v41: Fixed Non-Collapsing Top Settings Strip
- Replaced the wrapped secondary bar under `<header>` with `#gx-top-settings-bar` (`overflow-x-auto whitespace-nowrap`, never collapses).
- Added `#gx-settings-tab-strip` at the top of `renderFlatSettingsTab()` with all 7 controls: ✨ 500+ Suite, 🪪 Worker QR, 🏠 Flats, 🌐 Language, 🔔 Bell / Alerts, 🎤 Mic / Voice, and 👴 Senior Care: A+ ON/OFF.
- Bumped service worker cache to `gharaxis-pwa-v47`.

## v42: Worker ID Card Download (PNG/SVG) & Print Actions
- Added **⬇️ Download ID Card** and **🖨️ Print Card** buttons to every generated worker card in `#gx-worker-cards-grid`.
- Auto-switches to the **Digital ID Cards** tab right after submitting `#gx-worker-allot-form` so the newly generated card is immediately visible.
- Bumped service worker cache to `gharaxis-pwa-v48`.

## v43: Removed Top Strip — Everything Inside Settings Only
- Removed `#gx-top-settings-bar` from the top/header area so no extra buttons sit outside.
- Kept all 7 controls (✨ 500+ Suite, 🪪 Worker QR, 🏠 Flats, 🌐 Language, 🔔 Bell / Alerts, 🎤 Mic / Voice, 👴 Senior Care: A+ ON/OFF) inside Settings (`#gx-settings-tab-strip` and `#more-menu-modal`).
- Bumped service worker cache to `gharaxis-pwa-v49`.

## v44: Watchman Worker & Attendance ID QR Scan Button
- Added a prominent **🛡️ Watchman Gate Quick Action** card at the top of `renderGuardGate()` with the **📷 Worker & Attendance ID QR Scan** button (`#gx-guard-open-worker-qr-btn`).
- Opens the Worker ID & QR modal and jumps directly to the **QR Scan Entry / Attendance** tab (`[data-wt-tab="scan"]`).
- Bumped service worker cache to `gharaxis-pwa-v50`.

## v45: Daily Vendor (Milk / Paper / Essentials) Login, ID + QR, Attendance & Qty
- Added **Daily Vendor (Milk / Paper / Essentials)** role option in login dropdowns alongside **Shop / Dukan**.
- Added **🥛 Daily Vendor Portal (`#gx-daily-vendor-modal`)** accessible from **Settings** (`#gx-tab-open-daily-btn`, `#gx-mobile-open-daily-btn`) and **Watchman Gate** (`#gx-guard-open-daily-qr-btn`).
- Includes: Vendor ID + QR Card (`DLY-001`, Download SVG / Print), Item Types & Price List, Flat **Today No Need (Skip Log)** & **Extra Quantity**, QR Scan Entry with automatic skip/extra logic, and Today/Monthly Summary Logs.
- Syncs to Firestore (`dailyVendors`, `dailyPrefs`, `dailyLogs`) with updated `firestore.rules`.
- Bumped service worker cache to `gharaxis-pwa-v51`.

## v46: Super Admin Vendor Approval, Universal Flat QR, Vendor Billing & All-Type ANPR Vehicles
- **Super Admin Only Vendor Add:** Residents/Flats submit **Vendor Requests** (`dailyVendorRequests`); **Super Admin** approves or directly adds vendors in `super-admin.html`.
- **Universal Flat Door QR:** 1 QR per flat (`GHARAXIS:FLAT:<society>:<flatNo>`) downloadable as SVG or printable for all daily vendors to scan and log regular + extra items.
- **Daily Vendor Billing Dashboard:** Added **Total Sell Qty**, **Total Sell ₹**, **Total Earn (Paid)**, **Pending ₹**, **Mark Payment Received**, and **Send Bill (WhatsApp)**.
- **Super Admin ANPR Vehicle Registry:** Added support for **all vehicle types** (2-Wheeler, 3-Wheeler Auto, 4-Wheeler Car/SUV, EV, Commercial/Delivery Van, Mini Truck/Tempo, Bicycle, Emergency, Other).
- Bumped service worker cache to `gharaxis-pwa-v52`.

## v47: Society Block Vendor Requests, + Add Flat Chips, Vendor Worker IDs & QR Guntagunti
- Replaced comma-separated flat input with interactive **+ Add Flat** chips in Daily Vendor form.
- Added **🔗 QR Guntagunti (Linked IDs)** tab combining **Society ID + Vendor ID + Vendor Worker ID (VWRK-xxx) + Flat QR** with SVG download & print.
- Added separate **Society Block: Request All Vendors & QR Guntagunti** in `super-admin.html` with **+ Add Flat** button and one-tap approval.
- Bumped service worker cache to `gharaxis-pwa-v53`.

## v48: 5cm x 5cm Crisp Linked QR & Super Admin Vendor Subscription Controls
- Replaced placeholder QR box with a deterministic 21x21 crisp-edge SVG matrix sized to **5cm x 5cm** (`width:5cm;height:5cm;shape-rendering:crispEdges`) with compact `GX-LQ|<soc>|<ven>|<wrk>|<flat>` payload.
- Removed "guntagunti" wording across `index.html` and `super-admin.html`.
- Added **Connected Vendors & Subscription Control** in `super-admin.html` with **Activate**, **Pause**, **Extend (+30d)**, and **Block** actions persisted in `gharaxis_vendor_subscriptions_v1`.
- Bumped service worker cache to `gharaxis-pwa-v54`.

## v49: Black & Gold Flat Number Plate + 5×5 cm QR (No Society Name/Logo)
- Added **✨ Black & Gold Flat Number Plate + QR** generator inside **Daily Vendor Portal → Flat Universal QR**.
- Matches the matte black acrylic + metallic gold aesthetic with 4 corner screws, large Flat No, Owner Name, Flat ID, and a crisp **5×5 cm** QR code (**no society name or logo**).
- Flat owners can self-edit and download **SVG**, **HD PNG**, or **Print** directly.
- Bumped service worker cache to `gharaxis-pwa-v55`.

## v50: Society-Scoped Vendors, Flat Add with Starting Day, Fake Flat Ban/Penalty & Pinned Features
- **Society-Scoped Vendor ID Assignment:** Super Admin assigns each vendor (`DLY-xxx`) to a specific `societyId` so each society identifies its approved vendors by ID.
- **Flat Self-Add with Starting Day:** Residents look up and add an approved society vendor directly from their portal with a mandatory **Starting Day**.
- **Fake Flat Ban & Penalty Unblock:** Secretary / Super Admin can ban a flat for fake requests with a configurable **Penalty ₹**; flat is automatically unblocked after penalty payment.
- **Pinned Features:** Added **Pinned Features** bar for both **Secretary (Admin)** and **Flat (Member)** portals with **Manage Pins** toggle.
- Bumped service worker cache to `gharaxis-pwa-v56`.

## v51: Auto-Sync for Super Admin Unblock & Vendor Subscription Status
- Added live `storage` event listener and Firestore `onSnapshot` listener for `flatBans` and `gharaxis_vendor_subscriptions_v1` in `index.html`.
- When Super Admin unblocks a flat or activates/extends a vendor, the Flat portal updates immediately without manual reload.
- Bumped service worker cache to `gharaxis-pwa-v57`.

## v52: QA Fix Pack (Login-Gated Pins, Reliable QR Modals & Instant Bill Generator)
- Fixed **Pinned Features bar** (`#gx-v50-pinned-bar`) so it stays hidden before login and appears only when a user/owner is logged in.
- Added capture-phase click handlers (`gx-v52-qa-fixes`) ensuring **Daily Vendor QR** and **Worker ID QR** modals open reliably from Settings, Menu, and Watchman Gate buttons.
- Added **Generate Bill** (with Bill No, Qty, Total Sell, Paid, Pending, and Print/Save PDF), **Send WhatsApp**, and **Mark Paid** inside Daily Vendor → Logs.
- Bumped service worker cache to `gharaxis-pwa-v58`.

## v53: Vendor/Shop Online Bills, Razorpay Pay & Side-by-Side Society Notifications/Vendors
- Added **Online Bill & Razorpay Pay** inside Daily Vendor Portal → Logs (per-society Razorpay Key ID, Send Online Bill to flat, Pay Online via Razorpay Checkout).
- Automatically scopes vendors and bills to the active society (no manual Society ID entry required).
- Added **Side-by-Side Panel** showing **Features** alongside **Society Notifications & Approved Vendors** (visible only when logged in).
- Updated `firestore.rules` (`vendorOnlineBills`, `vendorRazorpayConfig`) and bumped service worker cache to `gharaxis-pwa-v59`.

## v54: Critical Fix — Removed Injected Scripts from Inside `printWorkerIdCard()`
- Fixed the root cause where earlier scripts (`v39`–`v53`) were accidentally inserted before the `</body>` inside `printWorkerIdCard()`'s template string, causing raw JavaScript (`stopQrCam`, `startQrCam`, etc.) to render on the page.
- Moved the entire extracted block properly before the real closing `</body>` at the end of `index.html`.
- Bumped service worker cache to `gharaxis-pwa-v60`.

## v55: 5cm x 5cm QR Render Fix & Single-Page Print CSS
- Added `@media print` rules (`#gx-v55-print-qr-fix`) to prevent 3 blank/overflow print pages and keep QR/plates clean.
- Added `#gx-v55-real-qr-renderer` so Flat Universal QR, Number Plate QR, and Linked QR always render crisp 5×5 cm SVGs.
- Bumped service worker cache to `gharaxis-pwa-v61`.

## v56: Full QA Audit & Balanced Script/Print Verification
- Audited `index.html` and `super-admin.html` for script tag balance, print-window integrity, QR renderers, online bill/Razorpay, and Super Admin panels.
- Bumped service worker cache to `gharaxis-pwa-v62`.

## v57: Login-Gated Vendor Panels Moved Inside Super Admin Society Settings
- Removed all standalone outside vendor panels (`gx-sa-v46-panel`, `gx-sa-v47-block`, `gx-sa-v48-vendor-sub`, `gx-sa-v50-panel`, `gx-sa-v53-panel`) from showing outside login in `super-admin.html`.
- Wrapped them inside `#gx-sa-v57-vendor-settings-wrap` with `hidden` default and `initSaV57LoginGate()` so they ONLY appear inside the logged-in Super Admin dashboard / Society Settings.
- Bumped service worker cache to `gharaxis-pwa-v63`.

## v58: Delete Vendor Option, Clean Print Bill Popup & Crisp 5x5 cm QR Sync
- Added **Delete Vendor** button on every Daily Vendor card (`index.html`) and inside **Connected Vendors & Subscription Control** (`super-admin.html`) with confirmation and `localStorage`/Firestore cleanup.
- Added reliable **Generate & Print Bill** popup (`#gx-v58-bill-box`) inside Daily Vendor → Logs with Bill No, Qty, Total Sell, Paid, Pending, Print/Save PDF, and WhatsApp share.
- Bumped service worker cache to `gharaxis-pwa-v64`.

## v59: Super Admin Only Edit & Delete Vendor
- Locked **Delete Vendor** and **Edit Vendor** in `index.html` strictly to **Super Admin** role only (`#gx-v59-super-admin-only-vendor-edit-delete`).
- Added **Edit Vendor** button alongside **Delete** inside `super-admin.html` Connected Vendors & Subscription Control.
- Bumped service worker cache to `gharaxis-pwa-v65`.

## v60: Line-by-Line Menu, User-Owned Pins (Default Empty) & Login-Gated Emergency Settings
- Added login-gated line-by-line Menu (`#gx-clean-menu`) and per-user Pinned Shortcuts (`#gx-user-pin-bar`, default empty `[]`) in `index.html`.
- Added collapsible Emergency Numbers manager (`#gx-sa-v60-emergency-settings`) inside `super-admin.html` visible only after Super Admin login.
- Bumped service worker cache to `gharaxis-pwa-v66`.

## v61: Hidden Vendor Edit / Delete Inside Society Box
- Moved **Edit Vendor** and **Delete Vendor** buttons inside a collapsed `<details>` toggle (**Manage Vendor (Edit / Delete)**) inside `super-admin.html` so they are hidden by default.
- Kept Vendor Delete hidden in `index.html`.
- Bumped service worker cache to `gharaxis-pwa-v67`.

## v62: Strict Super Admin Only Add / Edit / Remove / Delete Lock
- Removed all Add, Edit, Remove, and Delete access for Flat Owners, Tenants, Watchmen, and regular Admins in `index.html` (`#gx-v62-strict-super-admin-only-lock`).
- Hardened `firestore.rules` so only `superAdmin` / `superadmin` role can create, update, or delete `dailyVendors` and `emergencyNumbers`.
- Verified `super-admin.html` script tag balance and collapsed Manage Vendor toggle.
- Bumped service worker cache to `gharaxis-pwa-v68`.

## v63: Hard CSS + JS Hide for Vendor Cards, Modals & Edit/Delete Buttons
- Added `!important` CSS & JS hard-hide rules in `index.html` (`#gx-v63-hard-hide-vendor-css`, `#gx-v63-hard-hide-vendor-js`) so vendor lists and add/edit/delete/remove controls are hidden by default.
- Added `!important` CSS & JS hard-hide rules in `super-admin.html` (`#gx-v63-sa-hard-hide-vendor-css`, `#gx-v63-sa-hard-hide-vendor-js`) so vendor panels remain hidden outside login and collapsed until explicitly opened.
- Bumped service worker cache to `gharaxis-pwa-v69`.

## v64: Reliable 5x5 cm Black & Gold QR Renderer & BOS Print Fallback
- Added offline-safe deterministic + QRCode canvas fallback (`window.gxRenderFlatQrCanvas`) in `index.html` so QR always renders in 5x5 cm Black & Gold style.
- Added safe `window.openAttractiveBillPrintWindow` fallback in `super-admin.html` with popup blocker alert.
- Bumped service worker cache to `gharaxis-pwa-v70`.

## v65: Complete Vendor & Vendor QR Removal + Clean NoBrokerHood-Style UI
- Removed vendor panels, vendor QR, vendor billing, and edit/delete vendor controls from `index.html` and `super-admin.html`.
- Simplified menu to clean NoBrokerHood-like sections: Visitors & Gate Pass, Flat QR Plate (5x5 cm), Notices & Alerts, Emergency Numbers, Society Directory, and Settings.
- Bumped service worker cache to `gharaxis-pwa-v71`.
