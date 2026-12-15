# Pest Control Service Website: Tech Plan

## Requirements
- No backend and no paid server (static site, free hosting)
- Contact through WhatsApp, Instagram and phone call
- Show our services and products to customers, and bring in more work
- Multiple languages
- Strong SEO
- Video testimonials
- Business-page style, with room to add more features later

## Chosen Technologies

| Need | Choice | Why |
|---|---|---|
| Framework | **Next.js (App Router) with `output: 'export'`** | Builds plain HTML at build time, so there's no server. It's well known, easy to extend later, and has good SEO tools (the Metadata API, sitemap). |
| Language | **TypeScript** | Fewer bugs and easier to maintain |
| Styling | **Tailwind CSS** | Quick, clean, mobile-first design |
| Hosting | **Netlify** (decided; deploy after the whole site is complete) | Free plan allows business use, fast worldwide, free HTTPS, can use our own domain. Cloudflare Pages is the backup option. Avoid Vercel's free plan (personal use only). |
| WhatsApp | `wa.me/<number>?text=...` link | Opens a chat with a ready-made message. No API or cost. |
| Instagram | `ig.me/m/<username>` link + profile link | Opens an Instagram DM directly |
| Phone call | `tel:+91XXXXXXXXXX` link | Tap to call on mobile |
| Floating buttons | Sticky WhatsApp, Call and Instagram buttons | Customers can contact us from any page |
| Enquiry form (optional) | **Web3Forms** or **Formspree** (free tier) | Sends the form to our email with no server |
| Video testimonials | YouTube / Instagram Reels embeds (lazy-loaded) | Video hosting is free and the page stays fast |
| Translation | **Next.js built-in approach** (no extra library): an `app/[language]/` folder + `generateStaticParams` + JSON translation files (`/en/`, `/hi/`, `/te/`, ...) | Comes from the official Next.js 16 guide, so there's no extra package that can break on upgrades. Each language is built as its own static page, so Google indexes all of them. The user picks the language from a switcher. |
| SEO | Sitemap, meta and Open Graph tags, `hreflang` tags, schema.org `LocalBusiness` JSON-LD (type `HomeAndConstructionBusiness`, because schema.org has no separate pest control type), FAQ schema | Helps us appear in Google results and on Google Maps |
| Analytics | Cloudflare Web Analytics or Google Analytics | Free visitor tracking |
| Extra (outside the site) | Google Business Profile | Brings in the most local leads |

## Standard Pages (base model)
1. Home: hero, services, why choose us, testimonials, call to action
2. Services: one page per service (termite, cockroach, bed bugs, rodent, mosquito, and so on)
3. Products we use
4. Gallery: before and after photos
5. Testimonials: videos and reviews
6. Areas we serve
7. About us
8. FAQ
9. Contact: WhatsApp, call, Instagram, map, form

## Next Steps
1. Build the standard model with the stack above.
2. Add your extra feature ideas on top of it.
