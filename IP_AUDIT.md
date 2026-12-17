# Klik IP and licensing audit

The strongest candidate for `tp_rights_notice` is the repeated “Todos los derechos reservados” statement combined with a KUBOstudio development credit and a broad ownership paragraph. The scanner reported only `app`. Its precise rule and result after remediation are unknown. The old wording alone does not establish infringement.

The baseline is `aff8ff297a58bc87e340d1c1042bacff441e7b6a`. All 97 files in the five requested trees were reviewed, including 39 in `app/`. The index below compares both snapshots. Checks included recursive content and comment searches, import and URL review, SVG paths, PNG and ICO previews and metadata, audio container inspection, hashes, package licenses and Git history. Binary locations refer to the whole file. Use `git show aff8ff2:path` for exact originals, including removed graphics and scripts. The report avoids republishing unverified material.

## Ownership and changes

- **Original Klik software, inferred.** All 22 commits touching these trees at baseline list William Medina Rivera. The project declaration in `README.md:83–85` and the notice at `LICENSE:3` support that attribution. History cannot establish independent creation of every line. The full [MIT grant](LICENSE) is unchanged, including the requirement to retain both notices. See the [OSI text](https://opensource.org/license/mit).
- **Author artwork, confirmed.** The author confirmed ownership of the Klik logos. The matching K/cursor, wordmark and exported sizes are treated as variants. See `components/ui/Logo.tsx:35–52,68–85`, `app/icon.svg:3`, `public/icon.svg:3`, `public/logo.svg:2` and `public/og-image.svg:16`. Figma and Adobe XMP strings describe export tools and metadata. The sales graph at `app/dashboard/page.tsx:174–235` uses computed paths. No external SVG image or embedded font was found.
- **Licensed components.** See [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md) for versions, upstream notices and license texts. Key evidence includes [Inter OFL](https://github.com/google/fonts/blob/main/ofl/inter/OFL.txt), [Lucide ISC and Feather MIT](https://lucide.dev/license), canvas-confetti ISC, React Slick and Slick MIT, Next, React and Supabase MIT. Inter is fetched by the build at `app/layout.tsx:2,7–11`. Geist is listed in the package manifest. The audited directories contain no standalone font binaries.
- **Unverified redistribution.** No grant was found for the old non-Klik social graphic, wallet artwork, downloaded sound, inline Google artwork or embedded pixel snippets. Changes below address them. No incompatible license was positively identified. The external product photo was replaced as a precaution because its specific provenance was unverified.

### Source changes

Paths and line numbers in this table use the baseline unless marked current.

| Location | Original | Working tree |
|---|---|---|
| `app/page.tsx:585–587`, `app/cookies/page.tsx:310`, `app/privacidad/page.tsx:286–287`, `app/reclamaciones/page.tsx:548`, `app/terminos/page.tsx:302–303` | © [current year] Klik (klik.sale) — Todos los derechos reservados. The home page also said “Desarrollado por KUBOstudio”. | © 2026 William Enrique Medina Rivera · Klik · Código bajo licencia MIT. Home retains the studio link on the author name. Terms footer moved to 303. |
| `app/terminos/page.tsx:247–255` | “Todos los derechos de propiedad intelectual sobre el código fuente, diseño visual, logotipos, marcas comerciales y arquitectura de software de Klik pertenecen a sus respectivos titulares.” Users were said to own all uploaded content. | Lines 249–255 identify the author, MIT notice condition, separate component licenses, mark owners and users’ existing rights. Line 236 retains the prohibition against infringing third-party rights. Line 120 escapes quotes for lint. |
| `app/layout.tsx:49–51`, `README.md:84–92` | Klik as author and creator, shortened personal name in README | Full LICENSE name, Klik still publishes. README clarifies affiliation and links to notices. Clone URL at README line 43 is repository hosting. |
| `app/[storeSlug]/page.tsx:527,555–566`, `app/[storeSlug]/cart/page.tsx:201,211–218`, `app/[storeSlug]/checkout/page.tsx:948–949`, `app/[storeSlug]/product/[productSlug]/page.tsx:551,561–568`, `app/[storeSlug]/order-confirmation/[orderId]/page.tsx:128,138–145` | “Desarrollado por KUBOstudio” and joint footer comments | Personal development credit, studio URL preserved. Checkout credit now 943–944. |
| `app/[storeSlug]/layout.tsx:97,117`, `app/[storeSlug]/page.tsx:189,193,206`, `app/dashboard/layout.tsx:290,340,347,423,458,504,511`, `app/dashboard/settings/page.tsx:423` | KUBOstudio activation instructions, payment contact and greetings | KUBO Studio as support contact. Same recipient, plans and activation process. |
| `app/login/page.tsx:98–115`, `app/register/page.tsx:132–149` | Four-color Google G paths in disabled buttons | Removed SVGs. The buttons remain disabled in comments. |
| `app/[storeSlug]/page.tsx:15,271`, `app/dashboard/settings/page.tsx:25,296`, `app/onboarding/page.tsx:28,470` | Lucide Instagram glyph | Lucide AtSign at the same sizes, unchanged account functions. |
| `app/dashboard/products/page.tsx:1626`, `app/onboarding/page.tsx:780`, `components/ui/MultiImageUpload.tsx:273` | Nike and Unsplash placeholders | Klik and an example image URL. |
| `lib/supabase/db.ts:80,183,308` | qori.business in duplicate URL message and legacy storage keys | klik.sale in message. Keys retained for compatibility. |
| `components/store/PixelLoader.tsx:19–65` | Inline Google, Meta and TikTok initialization snippets | Local typed queues and Next Script requests at current lines 35–94. Same provider endpoints and initial events. No caller found. |
| `components/store/ProductCarousel.tsx:5–6`, `styles/modules/product-carousel.module.scss:176–213` | Slick base and theme CSS including theme font and loading GIF | Base CSS only, explicit dot sizing and text handling. Custom navigation retained. |
| `public/sw.js:2,32` | Cache v2 and broad cleanup | v3 to retire old previews, cleanup limited to Klik caches. |

### Asset changes

| Original location | Replacement |
|---|---|
| `app/opengraph-image.png` and `app/twitter-image.png` showed the same different wordmark | Both now match the existing Klik `public/og-image.png` byte for byte at 1200 × 630. |
| `public/icons/yape.png` and `public/icons/plin.png`, checkout lines 524–538 | Removed both files. `app/[storeSlug]/checkout/page.tsx:524–533` now uses 38px Lucide Smartphone icons with distinct backgrounds beside wallet names. |
| `public/sounds/order-notification.m4a`, internet recording per author | Removed. New `public/sounds/order-notification.wav` uses generated C5, E5, G5, C6 sine tones, 80 ms apart, 0.7 s, 44.1 kHz mono PCM. See `components/dashboard/InstantOrderNotifier.tsx:21–26,50–69` and `public/sounds/README.txt:1–6`. Optional M4A, MP3 and OGG overrides precede WAV and Web Audio. |
| Unsplash photo ID `1521572267360-ee0c2909d518` at `app/[storeSlug]/page.tsx:354`, `app/[storeSlug]/cart/page.tsx:73`, `app/dashboard/products/page.tsx:1049`, `components/store/ProductCarousel.tsx:47–48` | Original shirt drawing at `public/product-placeholder.svg:1–7`. No remote fallback. Uploaded products are unchanged. |

### Remaining review and validation

- Cookbooker is explicitly credited as a design reference in SCSS. Colors, dimensions and timing resemble the referenced design. No imported Cookbooker code or identifiable copied template was found. The comments remain. Independent provenance of the styles and Spanish policy prose cannot be proved from this repository. The chat preview in `app/page.tsx:463–493` and `styles/modules/landing.module.scss:1655` is local JSX and CSS with sample messages.
- Service and bank names are retained as identifiers. No endorsement or trademark license is asserted. Check provider terms before operating external integrations. The Instagram avatar fetch and storage at `app/api/instagram/import/route.ts:99–145,236–259,424` and product import at `app/api/products/import-url/route.ts:120–121,181–450` can ingest outside content. The scanner cannot establish rights to live store photos, QR images, receipts or user uploads. No remote records were inspected or deleted.
- This source review excludes historical releases, hosted caches, external accounts and a full dependency or legal clearance opinion. Git history retains originals. Distribute the reviewed working tree with LICENSE and THIRD_PARTY_NOTICES.md. Review the revised public terms before deployment.
- `npm run lint` opened the Next.js first-run setup prompt. A separate ESLint 8.57.1 run with eslint-config-next 14.2.35 and next/core-web-vitals over app, components, contexts, lib and public finished with 0 errors and 28 warnings (21 img elements, 7 hook dependency warnings). No project lint configuration or dependencies were added.
- `node_modules/.bin/tsc --noEmit --incremental false`, `npm run build` (33/33 static pages), and `git diff --check` passed. Autoprefixer flagged `styles/modules/store.module.scss:135` for mixed support of align-items start. Webpack also warned about caching that warning.
- Verified the five generated HTML footers and scanned generated JS/CSS for the old rights sentence, wallet PNG paths, Unsplash ID and legacy domain. No matches. No browser, device, live payment, analytics provider or external evaluation scanner tests were run.


## File and line index

The baseline has 97 files and the working tree has 96. Text files default to inferred Klik source, with exceptions classified above. Library matches are dependency references. Names include example stores, government agencies, API identifiers, font stacks, comments and browser strings. Lexical matches can include unrelated identifiers. IP marks ownership-related matches, vector marks inline artwork and asset marks media paths or extension checks. Binary entries give the first 16 SHA-256 digits and detectable tool strings. “Same” means identical bytes.

### app

| Path | Baseline | Working tree |
|---|---|---|
| `app/[storeSlug]/cart/page.tsx` | 224 lines · WhatsApp 208 · Supabase 8–9 · Unsplash 73 · KUBO 201,213,218 · Lucide 11 · React 3,11 · Next 4–5 · IP 201,211 · URL 73,213 | 224 lines · WhatsApp 208 · Supabase 8–9 · KUBO 213 · Lucide 11 · React 3,11 · Next 4–5 · IP 211,218 · asset 73 · URL 213 |
| `app/[storeSlug]/checkout/page.tsx` | 960 lines · WhatsApp 59,164–165,219,226,413–414,752,756–757,761,945 · Yape 219,499,503,524,526–527,782 · Plin 219,499,503,533,535–536,782 · Supabase 8–9,12 · KUBO 949 · Lucide 30 · React 3,30,122,156 · Smartphone 17,749 · Next 4–5 · IP 948 · asset 526,535 · URL 949 | 955 lines · WhatsApp 59,164–165,219,226,413–414,747,751–752,756,940 · Yape 219,499,503,524,532,777 · Plin 219,499,503,524,777 · Supabase 8–9,12 · KUBO 944 · Lucide 30 · React 3,30,122,156 · Smartphone 17,525,744 · Next 4–5 · IP 943–944 · URL 944 |
| `app/[storeSlug]/layout.tsx` | 125 lines · wa.me 96 · Supabase 1 · Apple 25 · BlinkMacSystemFont 25 · Roboto 25 · Segoe 25 · KUBO 97,117 · Lucide 2 · React 2,8 · URL 96 | 125 lines · wa.me 96 · Supabase 1 · Apple 25 · BlinkMacSystemFont 25 · Roboto 25 · Segoe 25 · KUBO 97,117 · Lucide 2 · React 2,8 · URL 96 |
| `app/[storeSlug]/order-confirmation/[orderId]/page.tsx` | 151 lines · WhatsApp 9,63,79,84,110,113,118,135 · Supabase 7–8 · KUBO 128,140,145 · Lucide 11 · canvas-confetti 12 · React 3,11 · Next 4–5 · IP 128,138 · URL 140 | 151 lines · WhatsApp 9,63,79,84,110,113,118,135 · Supabase 7–8 · KUBO 140 · Lucide 11 · canvas-confetti 12 · React 3,11 · Next 4–5 · IP 138,145 · URL 140 |
| `app/[storeSlug]/page.tsx` | 572 lines · WhatsApp 274,276,280,320,473,550 · wa.me 192,276,473 · Instagram 15,265,267,271 · Supabase 7,10 · Unsplash 354 · KUBO 189,193,206,527,557,566 · Lucide 21 · React 3,21 · Next 4–5 · IP 527,555 · URL 192,267,276,354,473–474,557 | 572 lines · WhatsApp 274,276,280,320,473,550 · wa.me 192,276,473 · Instagram 265,267,271 · Supabase 7,10 · KUBO 189,193,206,557 · Lucide 21 · React 3,21 · AtSign 15,271 · Next 4–5 · IP 555,566 · asset 354 · URL 192,267,276,473–474,557 |
| `app/[storeSlug]/product/[productSlug]/page.tsx` | 574 lines · WhatsApp 423,475,481,492,558 · wa.me 450 · Supabase 7,10 · KUBO 551,563,568 · Lucide 12 · React 3,12 · Next 4–5 · IP 551,561 · URL 430,450,563 | 574 lines · WhatsApp 423,475,481,492,558 · wa.me 450 · Supabase 7,10 · KUBO 563 · Lucide 12 · React 3,12 · Next 4–5 · IP 561,568 · URL 430,450,563 |
| `app/api/analytics/route.ts` | 11 lines · Next 1,3,7,9 | Same |
| `app/api/billing/route.ts` | 33 lines · Next 1,4,9,22,28 | Same |
| `app/api/health/route.ts` | 50 lines · Supabase 2,6,9,15,21,30,45 · Next 1,28,42 | Same |
| `app/api/instagram/import/route.ts` | 452 lines · WhatsApp 52,54,57,59,72,239,414,416,437 · wa.me 57 · Instagram 36,41,99,101,131,143,149,164,170,176,194,209,228,236,259,350,370–371,387,424,439,443,447 · cdninstagram 370 · Facebook 242 · Google 238 · Meta 380 · Twitter 240–241 · Telegram 241 · RapidAPI 149,151,158,164,169–170,176,194,228–234 · Supabase 2,4,6–7,10,99,118,122,131,137,421 · OpenGraph 335 · Apple 109 · Macintosh 109 · Mac OS 109 · Mac OS X 109 · Chrome 109 · Safari 109 · WebKit 109 · Gecko 109 · Mozilla 109,238 · Intel 109 · KHTML 109 · Next 1,201,207,217,406,430,444 · asset 120 · URL 164,238,242,259 | Same |
| `app/api/orders/route.ts` | 46 lines · Supabase 2,16 · Next 1,4,10,30,36,41 | Same |
| `app/api/products/import-url/route.ts` | 499 lines · Meta 328,333 · Twitter 323,341,349,362 · Shopify 231 · Woo 231 · OpenGraph 361 · Open Graph 323 · Schema.org 231 · Apple 120–121 · Macintosh 120 · Mac OS 120 · Mac OS X 120 · Chrome 120–121 · Safari 120–121 · WebKit 120–121 · Gecko 120–121 · Mozilla 120–121 · Intel 120 · Windows 121 · KHTML 120–121 · Next 1,98,104,112,148,159,164,171,213,469,478,491 · asset 433 | Same |
| `app/api/stores/validate/route.ts` | 75 lines · Instagram 7,39,45,51 · Supabase 2 · Next 1,10,20,56,70 | Same |
| `app/api/upload/route.ts` | 199 lines · Supabase 2,4,6–7,10,55,59–60,75,81,93,96,104,179,184 · Next 1,14,21,30,42,94,108,115,147,161,172,185,188,194 | Same |
| `app/apple-icon.png` | Binary f2f0d01885d55242 · Figma, adobe | Same |
| `app/cookies/page.tsx` | 323 lines · WhatsApp 147 · Google 176,222,253,257 · Meta 175,229–230 · Supabase 141,201 · Apple 262 · iOS 266 · iPhone 266 · macOS 266 · Android 257 · Chrome 253,257 · Safari 266 · Mozilla 271,275 · Firefox 275 · Microsoft 280,284 · Edge 284 · Lucide 4 · React 4 · Next 1–2 · IP 300,310 · URL 253,262,271,280 | 323 lines · WhatsApp 147 · Google 176,222,253,257 · Meta 175,229–230 · Supabase 141,201 · Apple 262 · iOS 266 · iPhone 266 · macOS 266 · Android 257 · Chrome 253,257 · Safari 266 · Mozilla 271,275 · Firefox 275 · Microsoft 280,284 · Edge 284 · Lucide 4 · React 4 · Next 1–2 · IP 300,310 · URL 253,262,271,280 |
| `app/dashboard/analytics/page.tsx` | 221 lines · WhatsApp 95,145 · Supabase 5,7 · Lucide 8 · React 3,8 | Same |
| `app/dashboard/customers/page.tsx` | 301 lines · WhatsApp 8,88,97,131,136,284,294 · Supabase 5–6 · Lucide 9 · React 3,9 | Same |
| `app/dashboard/follow-ups/page.tsx` | 345 lines · WhatsApp 9,76,177,212,238,274,300,333 · Supabase 6–7 · Lucide 10 · React 3,10 · Next 4 | Same |
| `app/dashboard/layout.tsx` | 552 lines · WhatsApp 423,458,529 · wa.me 346,510 · Yape 481 · Plin 481 · KUBO 290,340,347,423,458,504,511 · Lucide 21 · React 3,21,28,545 · Next 4–5 · URL 48,346,510 | 552 lines · WhatsApp 423,458,529 · wa.me 346,510 · Yape 481 · Plin 481 · KUBO 290,340,347,423,458,504,511 · Lucide 21 · React 3,21,28,545 · Next 4–5 · URL 48,346,510 |
| `app/dashboard/orders/page.tsx` | 728 lines · WhatsApp 10,12,259,456,631,640,665,693,702 · wa.me 696 · Supabase 5–6,159,177 · WebKit 113 · Lucide 26,29,48 · React 3,29,108–109 · URL 696 | Same |
| `app/dashboard/page.tsx` | 875 lines · WhatsApp 808 · Supabase 14–15 · Lucide 29 · React 3,29 · Next 4 · vector 174,231,235 | Same |
| `app/dashboard/products/page.tsx` | 1850 lines · WhatsApp 390,1579,1583,1646 · Nike 1626 · Supabase 15,17 · Unsplash 1049 · Lucide 40 · React 3,40,145,151,159,252,365 · URL 1049,1425 | 1850 lines · WhatsApp 390,1579,1583,1646 · Supabase 15,17 · Lucide 40 · React 3,40,145,151,159,252,365 · asset 1049 · URL 1425 |
| `app/dashboard/settings/page.tsx` | 667 lines · WhatsApp 68,95,129,136,153–154,159,300,345–346,458 · wa.me 422 · Instagram 25,58,69,96,108–109,111,117,131,140,154,159,292,296,299,310,313,351–353,358 · Facebook 70,97,154,159 · Yape 78,183,190,456,469,484,506,537–538,553 · Plin 183,456,469,484,537,539,553 · BCP 35,79,214,222 · BBVA 35 · Interbank 35 · Scotiabank 35 · Banco de la Nación 35 · Pichincha 35 · BanBif 35 · Supabase 14–15 · Lima Trends 329 · lima-trends 335 · KUBO 423 · Lucide 33 · React 3,33,146 · Smartphone 28,469,507 · Next 4 · URL 422 | 667 lines · WhatsApp 68,95,129,136,153–154,159,300,345–346,458 · wa.me 422 · Instagram 58,69,96,108–109,111,117,131,140,154,159,292,299,310,313,351–353,358 · Facebook 70,97,154,159 · Yape 78,183,190,456,469,484,506,537–538,553 · Plin 183,456,469,484,537,539,553 · BCP 35,79,214,222 · BBVA 35 · Interbank 35 · Scotiabank 35 · Banco de la Nación 35 · Pichincha 35 · BanBif 35 · Supabase 14–15 · Lima Trends 329 · lima-trends 335 · KUBO 423 · Lucide 33 · React 3,33,146 · AtSign 25,296 · Smartphone 28,469,507 · Next 4 · URL 422 |
| `app/favicon.ico` | Binary 622068c928d72f1f · Figma, adobe | Same |
| `app/icon.png` | Binary 8e3bb4bfed7fa5e2 · Figma, adobe | Same |
| `app/icon.svg` | 4 lines · vector 1,3 · URL 1 | Same |
| `app/layout.tsx` | 192 lines · WhatsApp 24,28,31–32,35–36,41,46,83,85,95,103,105,134,152 · Instagram 132 · Google 2,112,122 · Twitter 100 · Yape 28,38 · Plin 28,38 · OpenGraph 81 · Schema.org 122,124,149 · Apple 67,71,180–181 · Inter 2,7 · React 171 · Next 1–2 · IP 49–51,107,160 · asset 63–65,67–68,77,92,106,131,153,180–181 · URL 21,49,59,86,124,128,130–132,138,140,149,153,157–158,161 | 192 lines · WhatsApp 24,28,31–32,35–36,41,46,83,85,95,103,105,134,152 · Instagram 132 · Google 2,112,122 · Twitter 100 · Yape 28,38 · Plin 28,38 · OpenGraph 81 · Schema.org 122,124,149 · Apple 67,71,180–181 · Inter 2,7 · React 171 · Next 1–2 · IP 49–51,107,160 · asset 63–65,67–68,77,92,106,131,153,180–181 · URL 21,49,59,86,124,128,130–132,138,140,149,153,157–158,161 |
| `app/login/page.tsx` | 191 lines · Google 44,94,116 · Lucide 7 · React 3,7,17 · Next 4–5 · vector 98–99,103,107,111 | 173 lines · Google 44,94,98 · Lucide 7 · React 3,7,17 · Next 4–5 |
| `app/onboarding/page.tsx` | 1112 lines · WhatsApp 51,119,127,160,162,272,637–638,641,645–646,1062 · Instagram 11,13,28,40,72,91,93,102,121,134,197–198,200,205,212,221,226,273,444,470,478,504,515,689,691,695–696,1061 · Facebook 73,274,701–702,705,708–710 · TikTok 1061 · Nike 780 · Supabase 8,265 · Lima Trends 581 · Moda Urbana 581 · Lucide 29 · canvas-confetti 30 · React 3,29 · Next 4–5 · URL 352,1066 | 1112 lines · WhatsApp 51,119,127,160,162,272,637–638,641,645–646,1062 · Instagram 11,13,40,72,91,93,102,121,134,197–198,200,205,212,221,226,273,444,478,504,515,689,691,695–696,1061 · Facebook 73,274,701–702,705,708–710 · TikTok 1061 · Supabase 8,265 · Lima Trends 581 · Moda Urbana 581 · Lucide 29 · canvas-confetti 30 · React 3,29 · AtSign 28,470 · Next 4–5 · URL 352,1066 |
| `app/opengraph-image.png` | Binary d597017aec5fe00d | Binary 52557dfcd377550c |
| `app/page.tsx` | 596 lines · WhatsApp 41,186,194,201,266–267,279–280,313,338–340,374,379,457,462–464,471–472,481,484,531,554,569 · Instagram 339 · TikTok 339 · Yape 305,488 · Plin 305 · BCP 488 · Moda Urbana 436 · KUBO 587 · Lucide 26 · React 3,26 · Smartphone 17,311 · Next 4 · IP 585–586 · URL 587 | 595 lines · WhatsApp 41,186,194,201,266–267,279–280,313,338–340,374,379,457,462–464,471–472,481,484,531,554,569 · Instagram 339 · TikTok 339 · Yape 305,488 · Plin 305 · BCP 488 · Moda Urbana 436 · KUBO 586 · Lucide 26 · React 3,26 · Smartphone 17,311 · Next 4 · IP 585–586 · URL 586 |
| `app/privacidad/page.tsx` | 301 lines · WhatsApp 138,159,180 · Instagram 139 · Google 260 · Meta 260 · Supabase 200 · PostgreSQL 201 · ANPD 130 · Lucide 4 · React 4 · Next 1–2 · IP 286–287 | 300 lines · WhatsApp 138,159,180 · Instagram 139 · Google 260 · Meta 260 · Supabase 200 · PostgreSQL 201 · ANPD 130 · Lucide 4 · React 4 · Next 1–2 · IP 286 |
| `app/reclamaciones/page.tsx` | 561 lines · WhatsApp 324 · INDECOPI 149 · Lucide 6 · React 3,6,33 · Next 4 · IP 548 | 561 lines · WhatsApp 324 · INDECOPI 149 · Lucide 6 · React 3,6,33 · Next 4 · IP 548 |
| `app/register/page.tsx` | 291 lines · WhatsApp 108 · Google 67,70,128,150 · Lucide 7 · React 3,7,22 · Next 4–5 · vector 132–133,137,141,145 | 273 lines · WhatsApp 108 · Google 67,70,128,132 · Lucide 7 · React 3,7,22 · Next 4–5 |
| `app/robots.ts` | 20 lines · Google 12 · Next 1 · URL 17–18 | Same |
| `app/sitemap.ts` | 39 lines · Next 1 · URL 4 | Same |
| `app/terminos/page.tsx` | 317 lines · WhatsApp 108,146,150,186,273 · Meta 274 · Yape 187 · Plin 187 · SUNAT 200 · Lucide 4 · React 4 · Smartphone 137 · Next 1–2 · IP 236,247,249,252,292,302–303 | 317 lines · WhatsApp 108,146,150,186,274 · Meta 275 · Yape 187 · Plin 187 · SUNAT 200 · Lucide 4 · React 4 · Smartphone 137 · Next 1–2 · IP 236,247,249–254,293,303 |
| `app/twitter-image.png` | Binary d597017aec5fe00d | Binary 52557dfcd377550c |

### public

| Path | Baseline | Working tree |
|---|---|---|
| `public/app-icon.png` | Binary 7d333ee56402b1ea · Figma | Same |
| `public/apple-icon.png` | Binary f2f0d01885d55242 · Figma, adobe | Same |
| `public/favicon-16x16.png` | Binary 4472434c8f93b2f3 · Figma, adobe | Same |
| `public/favicon-32x32.png` | Binary 8e3bb4bfed7fa5e2 · Figma, adobe | Same |
| `public/favicon-48x48.png` | Binary c88c5c4d1f12de3e · Figma, adobe | Same |
| `public/favicon.ico` | Binary 622068c928d72f1f · Figma, adobe | Same |
| `public/icon-192.png` | Binary a9fc3f09ff412f81 · Figma, adobe | Same |
| `public/icon-512.png` | Binary 39eb4b4e0d4b2e53 · Figma, adobe | Same |
| `public/icon.svg` | 4 lines · vector 1,3 · URL 1 | Same |
| `public/icons/plin.png` | Binary d2cf69ce69f5ab5e | Absent |
| `public/icons/yape.png` | Binary f6043c0b1d2d2369 | Absent |
| `public/logo-klik.png` | Binary a2bb1e2ff1dcd723 · Figma | Same |
| `public/logo.png` | Binary a2bb1e2ff1dcd723 · Figma | Same |
| `public/logo.svg` | 3 lines · vector 1–2 · URL 1 | Same |
| `public/manifest.json` | 56 lines · WhatsApp 6 · schemastore 2 · Apple 27 · asset 17,22,27,32,38,44,50 · URL 2 | Same |
| `public/og-image.png` | Binary 52557dfcd377550c | Same |
| `public/og-image.svg` | 33 lines · WhatsApp 21 · Apple 20,24,30 · BlinkMacSystemFont 20,24,30 · Roboto 20,24,30 · Segoe 20,24,30 · vector 1,16 · URL 1 | Same |
| `public/product-placeholder.svg` | Absent | 7 lines · vector 1,4–5 · URL 1 |
| `public/sounds/README.txt` | 12 lines · asset 4,7–9 | 6 lines · asset 1,5 |
| `public/sounds/order-notification.m4a` | Binary dd04d329d090d9ec · Apple, iTunes | Absent |
| `public/sounds/order-notification.wav` | Absent | Binary 9879cd3fa0c1587f |
| `public/sw.js` | 135 lines · Supabase 55,58 · Apple 11 · Chrome 50 · Next.js 96 · asset 6–11 | 135 lines · Supabase 55,58 · Apple 11 · Chrome 50 · Next.js 96 · asset 6–11 |

### components

| Path | Baseline | Working tree |
|---|---|---|
| `components/dashboard/InstallAppButton.tsx` | 566 lines · iOS 18,37,240,325 · iPad 36 · iPhone 36 · iPod 36 · Android 18,28,38–39,240,402 · Chrome 496 · Chromium 44 · Safari 346 · Edge 496 · Lucide 4 · React 3–4 · Smartphone 4,241 · Next 5 · asset 308 | Same |
| `components/dashboard/InstantOrderNotifier.tsx` | 435 lines · Supabase 5,165,169,171,226 · Apple 253 · BlinkMacSystemFont 253 · WebKit 39 · Roboto 253 · Segoe 253 · Inter 253 · Lucide 8 · React 3,8 · Next 4 · asset 22–25,75,135 | 435 lines · Supabase 5,165,169,171,226 · Apple 253 · BlinkMacSystemFont 253 · WebKit 39 · Roboto 253 · Segoe 253 · Inter 253 · Lucide 8 · React 3,8 · Next 4 · asset 22–25,75,135 |
| `components/dashboard/NotificationBell.tsx` | 508 lines · Supabase 7–8,68,86 · Apple 223 · BlinkMacSystemFont 223 · Inter 223 · Lucide 18 · React 3,18 · Next 4–5 | Same |
| `components/pwa/PwaProvider.tsx` | 171 lines · Android 38 · React 3,6 | Same |
| `components/store/PixelLoader.tsx` | 69 lines · Instagram 37 · Facebook 37,48 · fbq 42,44,49–50 · TikTok 15,55–57,60–61 · ttq 60–63 · Google 13,19,23,26 · gtag 23,29–31 · Meta 14,37–39,49 · Supabase 4 · Next 3 · URL 23,48,60 | 97 lines · Facebook 93 · fbq 29–30,69–70 · TikTok 19,31–32,35,51,53,74–76,79–81,86,94 · ttq 32,75–76,94 · Google 49,53,62,66,86,92 · gtag 28,64–66,92 · Meta 50,53,68,71,86,93 · Supabase 5 · React 4 · Next 3 · URL 35,92–93 |
| `components/store/ProductCarousel.tsx` | 136 lines · Unsplash 48 · Lucide 8 · slick 4–6,63,74,92,107 · React 3–4,8 · URL 48 | 134 lines · Lucide 7 · slick 4–5,61,72,90,105 · React 3–4,7 · asset 46 |
| `components/ui/AnimatedCounter.tsx` | 107 lines · React 3 | Same |
| `components/ui/CookieConsent.tsx` | 189 lines · WebKit 54 · Lucide 5 · React 3,5 · Next 4 | Same |
| `components/ui/ImageUpload.tsx` | 264 lines · Supabase 5,62 · Lucide 14 · React 3,14,79,86,95,112 · asset 238 · URL 238 | Same |
| `components/ui/Logo.tsx` | 86 lines · React 1 · vector 35,44–45,68,77–78 · URL 40,73 | Same |
| `components/ui/MultiImageUpload.tsx` | 299 lines · Supabase 5 · Unsplash 273 · Lucide 14 · React 3,14,94,100,108,129 · URL 273 | 299 lines · Supabase 5 · Lucide 14 · React 3,14,94,100,108,129 · asset 273 · URL 273 |
| `components/ui/ScrollReveal.tsx` | 71 lines · React 3,6 | Same |

### styles

| Path | Baseline | Working tree |
|---|---|---|
| `styles/_mixins.scss` | 65 lines · WebKit 61–63 · Cookbooker 45 | Same |
| `styles/_variables.scss` | 152 lines · WhatsApp 47–50 · Apple 4,66–67 · BlinkMacSystemFont 66–67 · Roboto 66–67 · Segoe 66–67 · Helvetica 66–67 · Arial 66–67 · Newsreader 4 · Georgia 4 · Inter 63–64,66–67 · Cookbooker 2–3,7,16,73,75,88,141 · URL 3 | Same |
| `styles/globals.scss` | 592 lines · WhatsApp 251–253,259 · Apple 29–30 · BlinkMacSystemFont 29–30 · WebKit 116,125 · Roboto 29–30 · Segoe 29–30 · Helvetica 29–30 · Arial 29–30 · Newsreader 457 · Inter 28–30,129 · Cookbooker 5,57,101,156,379,457 | Same |
| `styles/modules/auth.module.scss` | 135 lines | Same |
| `styles/modules/dashboard.module.scss` | 704 lines · WhatsApp 217 · Cookbooker 5,9 | Same |
| `styles/modules/image-upload.module.scss` | 270 lines | Same |
| `styles/modules/landing.module.scss` | 2162 lines · WhatsApp 834,858,1655–1656 · WebKit 108,139–140,290,490,521,604–605 · Cookbooker 5 · IP 1332 | Same |
| `styles/modules/legal.module.scss` | 251 lines · WebKit 18 | Same |
| `styles/modules/multi-image-upload.module.scss` | 283 lines | Same |
| `styles/modules/onboarding.module.scss` | 430 lines · Cookbooker 5,9 | Same |
| `styles/modules/product-carousel.module.scss` | 215 lines · WebKit 104,107 · slick 142,145,153,161,170,176,205 | 220 lines · WebKit 104,107 · slick 142,145,153,161,170,176,210 |
| `styles/modules/store.module.scss` | 922 lines · WhatsApp 62,888 · WebKit 253,265,267 · Cookbooker 5 | Same |

### lib

| Path | Baseline | Working tree |
|---|---|---|
| `lib/analytics.ts` | 66 lines · Supabase 1 | Same |
| `lib/billing/index.ts` | 48 lines · Culqi 18,21,26–27,31–32,36,38,48 · Supabase 1 · URL 31,36 | Same |
| `lib/cart.ts` | 134 lines · Supabase 1 | Same |
| `lib/plans.ts` | 29 lines · WhatsApp 9,19 · Supabase 1 | Same |
| `lib/security/rateLimit.ts` | 93 lines · Cloudflare 76 · Windows 45,54 · Next 1,78 | Same |
| `lib/security/sanitize.ts` | 126 lines · WhatsApp 102 · Instagram 82,84,91,93,96 | Same |
| `lib/store-state.ts` | 22 lines · Supabase 20,22 | Same |
| `lib/supabase/client.ts` | 9 lines · Supabase 1,4–6,8 · URL 5 | Same |
| `lib/supabase/db.ts` | 1480 lines · WhatsApp 247,258,287 · Instagram 6,116,125,127,132,139,188–190,194–195,203,205–206,248,257,268,288,302 · Facebook 249,289 · Supabase 31,39,62,67,82,87,89,132,147,169,192,215,278,297,300,323,325,340,348,353,377,476,485,495,574,584,608,617,635,667,678,698,705,710,717,730–731,752,769,794,817,847,890,912,919,939,947,977,988,1007,1014,1023,1055,1075,1100,1119,1153,1176,1181,1223,1285,1312,1334,1342,1374,1445 · Qori 80,183,308 | 1480 lines · WhatsApp 247,258,287 · Instagram 6,116,125,127,132,139,188–190,194–195,203,205–206,248,257,268,288,302 · Facebook 249,289 · Supabase 31,39,62,67,82,87,89,132,147,169,192,215,278,297,300,323,325,340,348,353,377,476,485,495,574,584,608,617,635,667,678,698,705,710,717,730–731,752,769,794,817,847,890,912,919,939,947,977,988,1007,1014,1023,1055,1075,1100,1119,1153,1176,1181,1223,1285,1312,1334,1342,1374,1445 · Qori 80,308 |
| `lib/supabase/server.ts` | 28 lines · Supabase 1,4,6–8,10 · Next 2 · URL 7 | Same |
| `lib/supabase/storage.ts` | 71 lines · Supabase 2,21,28,48 | Same |
| `lib/supabase/types.ts` | 211 lines · WhatsApp 15,26 · Instagram 27 · Facebook 28 · TikTok 146 · Google 144 · Meta 145 · Yape 178 · Plin 178 | Same |
| `lib/utils.ts` | 71 lines | Same |
| `lib/whatsapp.ts` | 159 lines · WhatsApp 19,21,105,107,120,122,135,142 · wa.me 66,116,158 · Supabase 1 · URL 66,116,158 | Same |
