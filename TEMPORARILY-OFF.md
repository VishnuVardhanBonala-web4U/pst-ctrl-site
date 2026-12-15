# Switched off for now (turn these on later)

These parts are **commented out, not deleted**. The code is still in the files.
To switch one on: open the file, remove the `//` or the `{/* ... */}` around the code, and restore the import line at the top.
Every switched-off place has a short note that says "switched off for now".

Search the project for `switched off` to find them all.

| # | What | Where | Turn on when | Notes |
|---|---|---|---|---|
| 1 | **Instagram** (floating button, contact card, footer icon, Google data) | `src/components/layout/FloatingContactButtons.tsx`, `src/app/[language]/contact/page.tsx`, `src/components/layout/Footer.tsx`, `src/utils/structured-data.ts` | Real Instagram page exists | Also change `instagramUsername` in `src/config/business-info.ts`. In the floating bar, change `grid-cols-2` back to `grid-cols-3`. |
| 2 | **Facebook and YouTube** ("Follow Us" icons in the footer, links in Google data) | `src/components/layout/Footer.tsx`, `src/utils/structured-data.ts` | Real Facebook / YouTube pages exist | Change `facebookPageUrl` and `youTubeChannelUrl` in `src/config/business-info.ts`. In `structured-data.ts`, put the real list back into `sameAs`. |
| 3 | **Before & After photos** (Gallery page) | `src/app/[language]/gallery/page.tsx` | Real before and after photos of your jobs are ready | Cards and data are kept: `src/components/cards/BeforeAfterCard.tsx`, `src/data/gallery-items.ts`. Restore the two imports at the top. |
| 4 | **"Find Us" map** (Contact page) | `src/app/[language]/contact/page.tsx` | Real office address is set | Set the real map link in `src/config/business-info.ts` (`googleMapEmbedUrl`). Restore the `MapEmbed` and `SectionHeading` imports. |
| 5 | **Products page** | Folder renamed to `src/app/[language]/_products/`, menu link commented in `src/data/navigation-links.ts` | You start selling products | Rename the folder back to `products` (remove the underscore) and remove the comment on the menu link. Data and cards are kept: `src/data/products.ts`, `src/components/cards/ProductCard.tsx`, and the `productsPage` texts in the translation files. |
| 6 | **"Pest Control Services We Offer" cards** (Home page only) | `src/app/[language]/page.tsx` | You want them back on Home | The Services page still has them. Restore the `ServicesSection` import. |
| 7 | **Numbers bar** (11+ years, customers, technicians, rating) on Home and About | `src/app/[language]/page.tsx`, `src/app/[language]/about/page.tsx` | Real numbers are ready | Put the real numbers in `stats` in `src/config/business-info.ts`. Restore the `StatsSection` import in both pages. |
| 10 | **"Licenses & Certificates"** (About page) | `src/app/[language]/about/page.tsx` | All your licenses are ready | The list texts are in the `aboutPage.certifications` part of the three translation files. Make the list match your real papers before switching it on. Do not list a license you do not have yet. |
| 9 | **Video reviews** (Testimonials page) | `src/app/[language]/testimonials/page.tsx` | Real video reviews are ready | Add each real YouTube link as `youTubeUrl` in `src/data/testimonials.ts` (the two videos there now are a placeholder, not your customers). Restore the `VideoTestimonialCard` import and the `videoTestimonials` line. Card: `src/components/cards/VideoTestimonialCard.tsx`. |
| 8 | **Email and address** (rows in the footer and cards on the Contact page) | `src/components/layout/Footer.tsx`, `src/app/[language]/contact/page.tsx` | Real email and address are set in `src/config/business-info.ts` | In both files, restore the `MailIcon`, `MapPinIcon`, `getEmailLink` and `buildFullAddress` imports and the commented code. |
| 11 | **"Send Us an Enquiry" email form** (Contact page). It is replaced by the WhatsApp enquiry form (`components/forms/WhatsAppEnquiryForm.tsx`), which is ON. | `src/app/[language]/contact/page.tsx` | Remove the comment around the old email form block and restore the `EnquiryForm` import. It also needs the free Web3Forms key in `business-info.ts`. |
| 12 | **Older 3D versions** (not used any more). `TermiteHouse3D.tsx` (own geometric 3D) and `ui/TiltOnPointer.tsx` (tilting card). The Home page now shows the real draggable 3D scene `TermiteOrbitScene.tsx`; `TermiteImageScene.tsx` (the AI-made picture with termite animation) shows only if a device cannot do 3D. | `src/components/sections/` | Safe to delete the two unused files later, or use them in `Termite3DSection.tsx` instead. |

## Also remember (not switched off, but dummy data)

- Reviews in `src/data/testimonials.ts` are made up. Replace them with real customer reviews.
- Phone and WhatsApp number are real (+91 93472 75892). Address, email, working hours and stats are still dummy.
- Hindi and Telugu texts need a check by someone who speaks them.
- Photos are free stock pictures (see `IMAGE-CREDITS.md`). Replace them with photos of your own work.

See `PROGRESS.md` for the full list of what is left to do.

---

# Dummy data to replace with real data

Everything below still has made-up content. Nothing here is switched off. It just needs the real details before you go live.
Do these in this order (the most important first).

## 1. Business details: `src/config/business-info.ts`

| What | Field | Now |
|---|---|---|
| Phone and WhatsApp | `phoneNumber`, `phoneNumberForDisplay`, `whatsAppNumber` | **Real** (+91 93472 75892) |
| Email | `email` | Dummy (`info@example.com`) |
| Address | `address.street`, `city`, `state`, `postalCode`, `regionCode` | Dummy (Hyderabad) |
| Map links | `googleMapEmbedUrl`, `googleMapUrl` | Dummy. Get them from Google Maps: Share > Embed a map. |
| Exact office spot | `geo.latitude`, `geo.longitude` | Dummy. Right-click your office in Google Maps. |
| **Working hours** | `workingHours` | Dummy: Mon – Fri 8:00 AM – 1:00 PM and 3:00 PM – 9:00 PM, Saturday 8:00 AM – 2:00 PM and 4:00 PM – 8:00 PM, Sunday 9:00 AM – 2:00 PM. One block for each group of days, and inside it one `slot` for each time slot. Keep each slot's `googleFormat` the same timing (for example `Mo-Fr 09:00-18:00`). Shown in the footer and on the Contact page. |
| Price level | `priceRange` | Dummy (`₹₹`) |
| Year started | `startedInYear` | Dummy (2015) |
| Numbers (customers, technicians, rating) | `stats` | Dummy. Only needed when the numbers bar is switched on (see table above). |
| Payment types | `seo.paymentAccepted` | Dummy |
| Facebook / YouTube / Instagram | `facebookPageUrl`, `youTubeChannelUrl`, `instagramUsername` | Dummy. Only needed when they are switched on. |
| **Enquiry form key** | `enquiryFormAccessKey` | **Placeholder. The form will NOT work until this is set.** Free key from web3forms.com (enter your email, they send the key). |
| Google / Bing codes | `seo.googleSiteVerification`, `bingSiteVerification` | Empty. Fill in after you create the free Search Console and Bing accounts (see `SEO-CHECKLIST.md`). |

## 2. Content files: `src/data/`

| File | What it holds | What to do |
|---|---|---|
| `services.ts` | The 6 services, their texts, FAQs and "How We Treat It" methods | Check the wording is true for your business. Add or remove services. |
| `pest-types.ts` | "Pests We Remove" cards (12 pests) | Add or remove pests. Swap the photos for your own. |
| `testimonials.ts` | Customer reviews (5, all **made up**) | Replace with real reviews, with the customers' permission. Real video links go in `youTubeUrl`. |
| `photo-gallery.ts` | Gallery photos and captions | Replace with photos of your own team and jobs. |
| `gallery-items.ts` | Before & After jobs | Needs real before and after photos (switched off, see the first table). |
| `equipment.ts` | "Our Equipment" cards (4 drawings) | Change to the machines you really use. Real photos are better than the drawings. |
| `team-members.ts` | Team on the About page | Real names, roles and photos. |
| `areas.ts` | Areas you serve | Real list of areas and cities. |
| `faqs.ts` | Questions and answers | Check every answer is true for your business (prices, guarantee period, timing). |
| `products.ts` | Products (page is switched off) | Only when you start selling products. |

## 3. Texts: `src/translations/en.json`, `hi.json`, `te.json`

- Check the guarantee period, "free inspection" and other promises are true for your business.
- **About page** has a "Licenses & Certificates" list ("Pest control operator license", and so on). Make it match your real papers, or remove it.
- Hindi and Telugu were written by Claude. Ask someone who speaks them to read every page.
- WhatsApp message (`contact.whatsAppGreeting`, line about 250) says "Safe Home Pest Control". Change it if the business name changes.
- Home banner texts (`home.hero`) and the cartoon steps (`home.demo`).

## 4. Pictures: `public/images/`

| Folder / file | What | What to do |
|---|---|---|
| `services/` | 6 service photos | Free stock photos (credits in `IMAGE-CREDITS.md`). Replace with your own photos, same file names. |
| `pests/` | 6 pest photos (the other pest cards reuse `services/`) | Same. |
| `gallery/` | 3 gallery photos | Same. |
| `share-image.jpg` | Picture shown when a page link is shared on WhatsApp (1200 x 630) | **Does not exist yet. Create it.** |
| Logo and favicon | Business logo, browser tab icon | Not added yet. |

Photos you can take with your phone: your sprayer and fogging machine, the pipe roll, your team in uniform, a technician at work, real before and after of a job.

## 5. Before you go live (do these last)

1. Delete the folder `src/app/[language]/components-preview/` (it is only for us while building).
2. In `src/app/robots.ts`, remove the `disallow: "/*/components-preview/"` line.
3. Indexing is already ON by default (changed 2026-12-13), so no Netlify setting is needed. Make sure the dummy address, email and hours are replaced first.
4. Follow `SEO-CHECKLIST.md` (Google Business Profile, Search Console, Bing).
5. Decide on a domain name and connect it in Netlify. The site address updates itself (see the top of `business-info.ts`).
6. Run `npm run build` once more and check every page in all 3 languages.
