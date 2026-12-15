# Coding Guidelines

**Goal:** anyone (another developer, or us years from now) should be able to open any file and follow the flow without explanations.

## 1. Use Plain English Names
- Use simple, everyday English words for folders, files, variables, functions and components.
- Prefer full words over short forms or jargon.

| ❌ Avoid | ✅ Use |
|---|---|
| `i18n`, `dict`, `locale` | `translations`, `language` |
| `cfg`, `siteCfg` | `businessInfo` |
| `wa`, `getWaUrl()` | `getWhatsAppLink()` |
| `btn`, `svc`, `tmp`, `data2` | `button`, `service`, `temporaryList`, `serviceList` |
| `handle()`, `doStuff()` | `openWhatsAppChat()`, `formatPhoneNumber()` |

- **Functions** start with a verb: `getServices()`, `buildPageTitle()`, `formatPhoneNumber()`.
- **True/false values** read like a question: `isOpen`, `hasVideo`, `isMenuVisible`.
- **Lists** use plural names: `services`, `testimonials`, `languages`.

## 2. File and Folder Naming
| What | Style | Example |
|---|---|---|
| React components | PascalCase | `ServiceCard.tsx`, `FloatingContactButtons.tsx` |
| Everything else (utils, data, config) | kebab-case | `contact-links.ts`, `business-info.ts` |
| Folders | kebab-case | `components/sections`, `utils` |

## 3. Order Inside a File: Helpers on Top, Callers at the Bottom
When a file has helper functions and the function that uses them, put the **helpers first** and the **main function / exported component last**. Reading top to bottom then goes from the small pieces to the big picture.

```ts
// 1. Imports
// 2. Types
// 3. Constants
// 4. Small helper functions        <- used by the main function below
// 5. Main function / component      <- uses the helpers above (export)
```

## 4. Keep Code Clean and Reusable
- **One job per function** and **one job per component**. If it grows big, split it.
- **Repeated logic goes into `src/utils/`** (for example building WhatsApp or call links).
- **Repeated UI goes into `src/components/ui/`** (Button, Card, SectionHeading ...).
- **No hard-coded business details or text in components.**
  - Business details live in `src/config/business-info.ts`.
  - Content (services, testimonials ...) lives in `src/data/`.
  - Text shown on screen lives in `src/translations/<language>.json`.
- Use **early returns** instead of deep `if/else` nesting.
- Comments explain **why** something is done, not **what** the code obviously does.
- No unused code, no commented-out old code.

## 5. Folder Structure
```
src/
├── app/[language]/       # Pages, one set per language (/en/, /hi/, /te/)
├── app/(root)/           # The "/" address: sends visitors to their language
├── components/
│   ├── ui/               # Small reusable pieces: Button, Card, Container ...
│   ├── layout/           # Header, Footer, LanguageSwitcher, FloatingContactButtons
│   ├── cards/            # Cards for one item of our content: ServiceCard, ProductCard ...
│   ├── forms/            # Forms: EnquiryForm
│   ├── seo/              # JsonLd: hidden data that helps Google understand a page
│   └── sections/         # Page blocks: HeroSection, ServicesSection, FaqSection ...
├── config/               # Business details (name, phone, WhatsApp, Instagram, address)
├── data/                 # Content: services, products, testimonials, FAQs, areas
├── translations/         # Language list + <language>.json text files
└── utils/                # Reusable helper functions (contact links, SEO helpers ...)
```
