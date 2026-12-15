# Progress - Safe Home Pest Control website

Last updated: 2026-12-13

## Where we are

- Steps 1-10 of BUILD-PLAN.md are written. The owner ran `npm run dev`: "running fine".
- Dummy data everywhere. Next: show the dummy site to the worker / manager, then put in real data.
- Plan for the demo: `npm run build` -> drag the `out` folder to Netlify (app.netlify.com > Add new site > Deploy manually). No git.
- Not done yet: the first `npm run build` result (send any red error to Claude).

## Done today (after Step 10)

| Area | What |
|---|---|
| Mobile + tablet | Menu button up to 1024px, bottom contact bar on phones, round buttons from 640px, full-width stacked buttons, 44px touch targets, 16px dropdown text |
| Theme | `brand-*` (teal) and `accent-*` (gold) colours in `src/app/globals.css`. Change the numbers there to recolour everything |
| Animations | Scroll fade-in (`ScrollReveal.tsx`), count-up stats (`CountUp.tsx`), moving banners, wave edges (`WaveDivider.tsx`), scroll progress bar, button shine, service card hover fill, "reduce motion" respected |
| Glass + shadows | Header, cards, FAQ, form box, hero / call-to-action panels, stat tiles, mobile bar (`shadow-soft`, `shadow-lift`, `shadow-glass`) |
| Phone menu | Dark panel, icon tiles (SVG icons in `icons.tsx`), circle-reveal open, only the pointed tile animates (`MobileMenu.tsx`) |
| Language dropdown | Custom dropdown with globe icon and check mark (`LanguageSwitcher.tsx`) |
| Footer | Icon contact rows, social buttons, Call button, two-column links (`Footer.tsx`) |
| SEO | Rich Google data, breadcrumbs on every page, keywords in 3 languages, manifest, `/llms.txt`, sitemap priorities. See SEO-CHECKLIST.md |
| Website address | Read automatically from Netlify's `URL` on each build (`business-info.ts`) |
| Indexing | ON by default since 2026-12-13 (no Netlify setting needed). Hide again with `NEXT_PUBLIC_ALLOW_INDEXING=false` |

## Done later on 2026-12-13 (second part, all unchecked by Claude - the owner checks in the browser)

| Area | What |
|---|---|
| Icons | Real WhatsApp logo (`WhatsAppIcon`, replaced the chat bubble everywhere). New `RupeeIcon`, `HeartIcon`, `BadgeCheckIcon` for the 3 Hero trust points |
| Hero + page banners | Moving waves (`AnimatedWaves.tsx`), rising bubbles (`FloatingBubbles.tsx`), light beams + gold sparkles (`LightBeams.tsx`) on Home and every page banner (`HeroSection`, `PageHeader`). Keyframes in `globals.css` |
| Hero text | Trust points are now: Affordable prices, Safe for children & pets, Service guarantee (removed "Trained & licensed experts" from the Hero only; it is still in "Why choose us") |
| Enquiry form | Custom drop-down `ui/SelectField.tsx` (same look as the language dropdown) |
| Contact page | "Find Us" map section commented out (imports commented too) |
| Working hours | `businessInfo.workingHours` is now a list of `{ days, time, googleFormat }`. Used in Footer, Contact card, Google data, `llms.txt` |
| Products page | Switched off: link commented in `data/navigation-links.ts`, folder renamed to `src/app/[language]/_products`. Leftovers kept (data, ProductCard, translations). To bring back: uncomment the link + rename folder back |
| Home demo cartoon | `sections/PestControlDemoSection.tsx` (under Services): pests crawl in, technician sprays, bugs die, green tick. 10s loop, CSS in `globals.css` (`.demo-*`). Texts in `home.demo` (3 languages) |
| Service photos | Free (public domain / CC0) photos from Wikimedia Commons in `public/images/services/`, field `imagePath` in `data/services.ts`, shown on service cards and service pages. Emojis are only a fallback now. Sources in `IMAGE-CREDITS.md` |
| Termite page | "How We Treat It": 4 method cards (`data/services.ts` `methods`) + own drawing of the pipe system (`ui/TermitePipeDiagram.tsx`, `hasPipeSystemDiagram`). Texts in `servicePage.methodsHeading` / `pipeDiagram` |
| Gallery page | New "Pest Control in Pictures" photo grid (`data/photo-gallery.ts`, `cards/PhotoTile.tsx`, files in `public/images/gallery/`) and "Our Equipment" cards with our own drawings (`data/equipment.ts`, `cards/EquipmentCard.tsx`). The Before & After cards still need the owner's real job photos |

Image rule decided: do NOT copy pictures from Google or other companies' sites (product shots, banners, safehome-pestcontrol.ae). Only free-licence photos (Wikimedia Commons PD/CC0), our own drawings, or the owner's own photos. The owner asked many times for those Google pictures; the answer stays no. Best fix: the owner takes photos of their own machines, team and pipe work with a phone.

Pending small questions to the owner: remove the emoji on About page / Area cards too? Comment out the leftover Products code? Hindi + Telugu texts need a native check.

## Still to do

0. Owner's own photos (sprayer, fogging machine, pipe roll, team, real before/after) to replace stock photos and drawings.
1. Run `npm run build`, fix any error, deploy the dummy site to Netlify, set the site name once.
2. **Step 11 - real data:** `src/config/business-info.ts` (phone, address, hours, map `geo`, stats), `src/data/*.ts`
   (services, products, testimonials, gallery, areas, faqs, team), `src/translations/*.json`, real photos and videos,
   Web3Forms key (web3forms.com), share image `public/images/share-image.jpg` (1200x630), logo / favicon.
3. **Before real go-live:** delete `src/app/[language]/components-preview/` and the `disallow` line in `src/app/robots.ts`;
   indexing is already ON by default; follow SEO-CHECKLIST.md (Search Console, Google Business Profile).
4. Lead tracking (know when a customer contacts a worker / owner): undecided. The enquiry form already emails the owner;
   free analytics can count taps on Call / WhatsApp; direct calls to a worker's phone cannot be tracked.
5. Owner's extra feature ideas (to be added after the standard model).
6. Optional: icons instead of emojis on page banners and area cards; same hover effect on product / area / team cards; custom 404 page.

## Owner preferences (keep following)

- Notes only in `.md` files in the project folder. Nothing in artifacts or online accounts.
- Do not run build / dev commands (the owner runs them). Do not stop the owner's dev server.
- No git for now.
- New files: create as a one-line placeholder first, then add the code with an Edit (so the diff is visible).
- Code style: CODING-GUIDELINES.md (plain English names, helpers on top, main function at the bottom).
- Short, simple replies.

## Switched off / dummy data lists

- `TEMPORARILY-OFF.md` lists every part that is commented out for now (with how to turn it back on), and everything that is still dummy data and needs real details before going live.

## Done later on 2026-12-13 (third part, all unchecked by Claude - the owner checks in the browser)

| Area | What changed |
|---|---|
| Contact | Phone and WhatsApp are now +91 93472 75892. WhatsApp opens with a ready-made booking message (name, address, problem, time). Instagram switched off everywhere. Email and address switched off (footer and Contact page). |
| Header | Wider, taller header. Glass "visiting card" with the phone number and "Tap to call" (wide screens). Bolder menu. Language button has a "Change language" hint and a pulsing dot until opened. |
| Floating buttons | Call and WhatsApp only. On hover a coloured label slides out ("Tap to call: number", "Chat on WhatsApp"). |
| Tap hints | `ui/TapHint.tsx` ("Tap to call" / "Tap to chat") on the Contact page, footer and header. Footer also has a WhatsApp row. |
| Home | Services cards switched off on Home. New "Pests We Remove" block (12 pests, `data/pest-types.ts`, photos in `public/images/pests/`), also on Services and Gallery pages. Numbers bar switched off (Home and About). Animated cartoon rebuilt: 2 technicians, termite pipe system, 4 numbered steps. Timed animations inside the hero card. |
| Pages | About: new "Our Story" layout with a green panel; "local" removed; Licenses & Certificates switched off; real team (B. Vishnu Vardhan, P. Merravali (Chinna), S. Pradeep Kumar - "Technician"). Testimonials: video reviews switched off, cards redesigned (initial, service tag, pin). Gallery: Before & After switched off. Footer: Follow Us (Facebook, YouTube) switched off. |
| Look | Font changed to Poppins (Telugu keeps Noto Sans Telugu). Service cards: photo touches the card edges. Pest cards: name on the photo, green note area. "Trained & Licensed" now "Trained & Experienced". |
| Form | "Service Needed" dropdown has small pest pictures and tighter padding. |
| Working hours | Now groups of days with several time slots (`slots`), shown in the footer and the Contact page. Dummy hours. |
| Docs | New `TEMPORARILY-OFF.md`: every switched-off part with how to turn it on, plus a checklist of dummy data to replace and the go-live steps. |

Still unchecked: first `npm run build`, Netlify deploy, Hindi and Telugu wording, real photos, real reviews.

## Done later on 2026-12-13 (fourth part: SEO for all India, Areas page, responsive)

| Part | What was done |
|---|---|
| Search (SEO) | Indexing is now ON by default (no Netlify setting needed; hide again with `NEXT_PUBLIC_ALLOW_INDEXING=false`). `public/_redirects` sends "/" to /en/, /hi/ or /te/ on the server. Star ratings and review data stay out of Google while `areReviewsReal = false` in `business-info.ts`. Name variants (`seo.alternateNames`) and more keywords (en/hi/te). Page titles and descriptions say "across India". Google area data = India + every state. `SEO-CHECKLIST.md` has the new "Why not in Google yet" part. |
| Areas page | `data/areas.ts` now has all 28 states + 5 union territories (south first, then west, central, east, north, north-east), each with many cities and sub-areas in en/hi/te. New card design (`AreaCard.tsx`): green top, city tags, faint technician drawing (`ui/TechnicianWatermark.tsx`). Cards are packed in columns, only as tall as their content. Faint winding road behind the page (`ui/RoadBackground.tsx`, repeats down the page). |
| Areas links | "Areas We Serve" is in the top menu, the footer and the phone menu. Banner `sections/AreasLinkSection.tsx` on the Services and Contact pages (texts in `areasBanner`). Menu icons show from 1366px wide. |
| Header | Fits every width: phones (logo + language + menu), tablets (+ Call Now), laptops from 1280px (full menu), 1366px+ (menu icons), 1536px+ (glass number card). Phone menu below 1280px. |
| Contact page | "Send Us an Enquiry" form switched off (row 11 in `TEMPORARILY-OFF.md`). New card design: gradient icons, big number, arrow, working hours as rows with time tags. WhatsApp message asks the customer to fill in the details. Sunday hours are 8:00 AM - 6:00 PM. |
| Other | Cartoon number circles are bigger for small phones. |

Still unchecked: `npm run build` after these changes, Netlify deploy, Search Console and Bing submission, Google Business Profile, Hindi and Telugu wording, real address, email, reviews and photos.

## 2026-12-15 (fifth part)

| Part | What was done |
|---|---|
| Counting and button | Google Analytics (ID in `business-info.ts`) counts call and WhatsApp taps. Back-to-top button. |
| WhatsApp form | Contact page has a form that opens WhatsApp with the message filled in (`forms/WhatsAppEnquiryForm.tsx`). The email form stays off. |
| Pictures | AI-made illustrations (Gemini): 3D house for the Home page with live termite animation (`sections/TermiteImageScene.tsx`), 4 equipment cards, 6 treatment scenes in the Gallery. Originals in `image-sources/` (not published). Pictures from other companies are in `image-sources/reference-only/` and must never go on the site. |

Still to do: Google Business Profile, then the Google review button; own photos of team, tools and real jobs.

## 2026-12-15 (sixth part: real 3D termite scene)

All of this is unchecked by Claude (no build or browser run): the owner checks with `npm run dev`.

| Part | What was done |
|---|---|
| 3D scene | Home page, after the demo section: a real 3D scene you drag to turn (three.js, `sections/TermiteOrbitScene.tsx`, loaded by `TermiteOrbitLoader.tsx`). `three` and `@types/three` are installed. Mouse wheel does not zoom (so page scroll is never stuck): use the + / - / reset buttons. The still picture (`TermiteImageScene.tsx`) shows if the device cannot do 3D. Everything is drawn in code; no image or model files. |
| What it shows | A 3-floor apartment building on a cut-away block of soil, in a city plot (paver blocks, compound wall with gate, footpath, road, street light, garden beds). The ground floor is see-through: 4 rooms, with termite pipes with holes under the floor tiles along every room wall. Blue medicine flows in the pipes and soaks into the soil. Termites walk in or climb up from below and stop (turn red) at the medicine soil. |
| Views | Buttons: Full view, Filling, Open building, Before flooring, After flooring, Pipes only. They play as an auto tour (5 seconds each, only while on screen) until the visitor taps or drags. Short caption under the buttons. |
| Tap and tank | The medicine tank is not permanent. A tap (valve) stays on the pipe outside the wall: closed with a cap after filling, opened to refill later. Tank and hose show only in the "Filling" view, where the medicine flows. In other views the medicine stands still. |
| Name tags | Building, pipes under floor tiles, medicine in the soil, termite, medicine tank, tap. They follow their part and hide when the lawn or view hides it. |
| Contact from the 3D | Call Now and WhatsApp buttons sit on the scene. |
| WhatsApp message | One message for all WhatsApp buttons: name, area, location pin, pest problem, property type, sq ft, floors, rooms/BHK, preferred time, and a line about sending a voice note or photos. The Contact page form has matching boxes (property type, area, floors, rooms, time). A website cannot attach a voice note or location to a WhatsApp message by itself: the customer sends them inside WhatsApp. |
| Speed | 3D code downloads only when the section is near the screen. Parts of the building are merged into a few big meshes. The scene picks light or full mode by the device (few cores or little memory = light) and switches itself to light mode if the first frames run slowly (no shadows, fewer termites and grass, 30 frames per second). On phones the moving blobs and gradients in the hero and banners stay still. `will-change` removed from revealed elements. |
| Fixed | Flicker: the sand layer had no height, and see-through parts now draw in a fixed order (`RENDER_ORDER`). |
| Files | `image-sources/gemini-termite-house-diorama.png` (the Gemini house picture, not published; it was used for an image-to-3D test, but Meshy needs a paid plan to download, so the 3D is drawn in code instead). |

Still to check on a real phone: speed, and that the light mode switch works. Hindi and Telugu texts need a native check (including the new view labels, captions, tap tag and WhatsApp lines).

Still to do: `npm run build`, deploy, Google Business Profile and the review button, own photos.
