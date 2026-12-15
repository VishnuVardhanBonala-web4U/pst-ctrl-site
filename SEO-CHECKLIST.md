# SEO checklist - Safe Home Pest Control

## Already built into the website (nothing to do)

| What | Where |
|---|---|
| Page title, description, keywords for every page and language | `src/utils/seo.ts`, `pageInfo.keywords` in `src/translations/*.json` |
| Same page in English / Hindi / Telugu linked together (hreflang) | `src/utils/seo.ts`, `sitemap.ts` |
| Canonical address on every page (no duplicate pages) | `src/utils/seo.ts` |
| Big picture and long text allowed in Google results | `src/utils/seo.ts` (robots) |
| WhatsApp / Facebook / X link previews (Open Graph, Twitter) | `src/utils/seo.ts` |
| Business data for Google (phone, address, map position, hours, rating, services, cities, social pages) | `buildBusinessSchema` in `src/utils/structured-data.ts` |
| Website data per language | `buildWebsiteSchema` |
| "Home > Services > Termite Control" trail on every page | `PageSchema` + `buildBreadcrumbItems` |
| Service page data for every service | `buildServiceSchema` |
| FAQ rich results | `buildFaqSchema` |
| Customer reviews data | `buildReviewsSchema` (Testimonials page) |
| Products list data | `buildProductListSchema` (Products page) |
| Location tags (geo.region, geo.position, ICBM) for "near me" searches | `src/utils/seo.ts` |
| `/sitemap.xml` with priorities | `src/app/sitemap.ts` |
| `/robots.txt` | `src/app/robots.ts` |
| `/manifest.webmanifest` (add to home screen, browser bar colour) | `src/app/manifest.ts` |
| `/llms.txt` (summary for AI assistants like ChatGPT, Gemini, Claude) | `src/app/llms.txt/route.ts` |
| Fast pages, lazy videos and maps, mobile friendly, one `<h1>` per page, image descriptions | whole site |

## Search engines are switched ON by default (changed 2026-12-13)

`isIndexingAllowed` in `src/config/business-info.ts` is ON by default: no Netlify setting is needed. To hide the website from
search again, set `NEXT_PUBLIC_ALLOW_INDEXING` = `false` (Netlify > Site configuration > Environment variables,
or `NEXT_PUBLIC_ALLOW_INDEXING=false npm run build` for drag-and-drop) and deploy again.
WARNING: with dummy data (address, email, hours) Google can show those wrong details. Replace them with real ones soon.

## Why the website is not in Google / Bing yet (checked 2026-12-13)

1. Indexing was OFF on purpose. It is now ON by default.
2. Even when ON, a new website must be **submitted** (Search Console + Bing Webmaster Tools, steps 3-4 below).
3. A new website cannot rank for the plain word "pest control" (big brands + JustDial own it). Aim first for
   "pest control in <your area>" and "<service> in <your area>". The map box at the top comes only from **Google Business Profile**.
4. Star ratings stay out of Google while `areReviewsReal = false` in `business-info.ts`. Set it to `true` only with real reviews.
5. `public/_redirects` sends "/" to /en/, /hi/ or /te/ on the server, so search engines land on a real page.

## We serve ALL of India (decided 2026-12-13)

- Home title and description say "across India" in en / hi / te (`pageInfo` in `src/translations/*.json`).
- Google business data says `areaServed: India` plus the cities in `src/data/areas.ts`.
- `address` in `business-info.ts` is only the OFFICE. Google Business Profile: choose "I serve customers at their location" (service-area business)
  and add the states / cities you cover (max 20 areas). To rank in more cities later, add one page per city (e.g. "Pest Control in Chennai").

## You must do (after the real website address is known)

1. **Real data first** (Step 11): real `websiteUrl`, phone, address, hours, map position (`geo`), real reviews.
   Google compares this with your Google Business Profile, so everything must match exactly.
2. **Share image**: add `public/images/share-image.jpg` (1200 x 630 px) - used for WhatsApp / Instagram previews.
3. **Google Search Console** (free): add the website, copy the verification code into
   `businessInfo.seo.googleSiteVerification`, publish, click Verify, then submit `/sitemap.xml`.
4. **Bing Webmaster Tools** (free): same, code goes into `bingSiteVerification`.
5. **Google Business Profile** (free, MOST important for "pest control near me"):
   - same name, phone and address as the website
   - choose category "Pest control service"
   - add photos, services, working hours
   - ask every happy customer for a Google review (share the review link on WhatsApp)
6. **Listings** with the same name / address / phone: JustDial, Sulekha, IndiaMART, Facebook page, Instagram bio (with the website link).
7. **Delete** `src/app/[language]/components-preview/` and the `disallow` line in `src/app/robots.ts`.
8. **Reviews on the website must be real.** Google can punish fake or made-up ratings. The rating and count in the data come from `stats.averageRating` and the reviews list.

## No own domain yet (free Netlify address) - how the website copes

- The website address is **not typed anywhere**. On every Netlify build it is read from Netlify's own `URL`
  variable (see top of `src/config/business-info.ts`). So canonical links, sitemap, language links,
  share previews and Google business data always match the real address.
- If the address ever changes (new Netlify name, or your own domain later): connect it in Netlify,
  press **Deploys > Trigger deploy**. Done - no code change. (Optional: set `NEXT_PUBLIC_SITE_URL` in
  Netlify to force one address.)
- Pick the Netlify site name ONCE and never change it later (e.g. `safehomepestcontrol.netlify.app`).
  Every rename means a new address and Google has to learn it again.
- A free `.netlify.app` address can rank, but local searches ("pest control near me") depend mostly on
  **Google Business Profile** (step 5 above), so do that first.
- Own domain (`.in` is about Rs 600-900 a year) is better for trust and for a phone-number-style
  web address on vans, cards and WhatsApp. Buy it before you print anything with the address.
  When you connect it, Netlify sends the old `.netlify.app` address to the new one by itself.
- Check the Netlify free plan limits on netlify.com/pricing before going live (a site that goes over
  the monthly limit can be paused, which looks like "site down" to Google).

## Ongoing (every month)

- Add 1 real before/after photo set to the Gallery.
- Add 1 new FAQ answer (people's real questions get the best results).
- Add real customer video reviews (YouTube) - they also rank on YouTube.
- Keep the Google Business Profile updated (photos, posts, answers to reviews).
