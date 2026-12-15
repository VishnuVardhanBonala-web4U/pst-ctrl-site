# Build Plan: Step by Step

The whole site is built with **dummy data** first. All content (business name, phone, services, testimonials and so on) lives in a few data files, so swapping in the real data later only means editing those files. No component code has to change.

## Folder Structure

See [CODING-GUIDELINES.md](CODING-GUIDELINES.md) for naming and code style rules.

```
pst-ctrl-site/
├── public/images/            # Images (dummy for now)
└── src/
    ├── app/[language]/       # Pages, one set per language (/en/, /hi/, /te/)
    ├── app/(root)/           # The "/" address: sends visitors to their language
    ├── components/
    │   ├── ui/               # Small reusable pieces: Button, Card, Container ...
    │   ├── layout/           # Header, Footer, LanguageSwitcher, FloatingContactButtons
    │   ├── cards/            # Cards for one item of our content: ServiceCard, ProductCard ...
    │   ├── forms/            # Forms: EnquiryForm
    │   ├── seo/              # JsonLd: hidden data that helps Google understand a page
    │   └── sections/         # Page blocks: HeroSection, ServicesSection, FaqSection ...
    ├── config/               # business-info.ts: name, phone, WhatsApp, Instagram, address
    ├── data/                 # Dummy content: services, products, testimonials, FAQs, areas
    ├── translations/         # Language list + en.json, hi.json, te.json
    └── utils/                # Helpers: WhatsApp/call links, SEO helpers
```

## Steps

| # | Step | What we get |
|---|---|---|
| 1 | **Project setup** | Next.js + TypeScript + Tailwind, static export, the folder structure above, site config, i18n setup |
| 2 | **Layout** | Header with menu, Footer, language switcher, floating WhatsApp, Call and Instagram buttons |
| 3 | **Reusable UI components** | Button, Container, SectionHeading, Card, Badge, VideoEmbed, Accordion |
| 4 | **Home page** | Hero, services preview, why choose us, stats, testimonials preview, CTA |
| 5 | **Services** | Services list page plus one detail page per service |
| 6 | **Products and Gallery** | Products we use, before and after gallery |
| 7 | **Testimonials, Areas, About, FAQ** | Video and text reviews, service areas, about us, FAQ |
| 8 | **Contact** | WhatsApp, call and Instagram buttons, Google Map, enquiry form (Web3Forms) |
| 9 | **SEO** | Titles and descriptions per page and language, sitemap, robots.txt, hreflang tags, business schema, link preview images |
| 10 | **Polish** | Mobile check, speed, accessibility, final review |
| 11 | **Real data** | Replace the dummy data with the real business details and content |
| 12 | **Go live** | Free hosting on Cloudflare Pages + your own domain |

Dummy languages for now: **English, Hindi, Telugu**. Adding or removing a language is easy.

## Your Ideas
Add extra feature ideas here and we'll fit them in after the base site is done.
