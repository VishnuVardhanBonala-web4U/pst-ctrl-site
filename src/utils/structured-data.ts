import { businessInfo } from "@/config/business-info";
import { serviceAreas } from "@/data/areas";
import type { Faq } from "@/data/faqs";
import { navigationLinks } from "@/data/navigation-links";
import { products } from "@/data/products";
import { services, type Service } from "@/data/services";
import { testimonials } from "@/data/testimonials";
import type { Translations } from "@/translations/get-translations";
import { languageLocaleCodes, type Language } from "@/translations/languages";
// import { getInstagramProfileLink } from "./contact-links"; // switched off for now
import { buildPageLink } from "./language-paths";
import { buildAbsoluteUrl } from "./seo";

const SCHEMA_ORG_CONTEXT = "https://schema.org";
const MAXIMUM_RATING = 5;

// schema.org has no separate "pest control" type, so we use the closest one for home service businesses.
const BUSINESS_TYPE = "HomeAndConstructionBusiness";

/** Kinds of pages we describe to Google. */
export type PageType = "WebPage" | "AboutPage" | "ContactPage" | "CollectionPage";

type BreadcrumbItem = {
  name: string;
  /** Page address after the language. Empty means home. */
  pagePath: string;
};

type PageSchemaOptions = {
  language: Language;
  pagePath: string;
  name: string;
  description: string;
  pageType: PageType;
  breadcrumbItems: BreadcrumbItem[];
};

/** Fixed name Google uses to know that two pieces of data are about the same business. */
function buildBusinessId(): string {
  return buildAbsoluteUrl("/#business");
}

/** One website entry for each language version of the site. */
function buildWebsiteId(language: Language): string {
  return `${buildAbsoluteUrl(buildPageLink(language, ""))}#website`;
}

/** "en_IN" becomes "en-IN", the way schema.org writes languages. */
function buildLanguageTag(language: Language): string {
  return languageLocaleCodes[language].replace("_", "-");
}

/** Short pointer to our business, used inside other structured data. */
function buildBusinessReference() {
  return { "@id": buildBusinessId() };
}

/** We serve all of India. The whole country comes first, then every state / union territory from the Areas page. */
function buildAreasServed() {
  return [
    { "@type": "Country", name: "India" },
    ...serviceAreas.map((area) => ({ "@type": "State", name: area.stateName.en })),
  ];
}

/** Every service we offer, as a list Google can show. */
function buildServiceCatalog(language: Language) {
  return {
    "@type": "OfferCatalog",
    name: businessInfo.seo.businessCategory,
    itemListElement: services.map((service) => ({
      "@type": "Offer",
      itemOffered: {
        "@type": "Service",
        name: service.name[language],
        url: buildAbsoluteUrl(buildPageLink(language, `services/${service.slug}`)),
      },
    })),
  };
}

/**
 * Business details for Google: name, phone, address, map position, hours, rating,
 * cities served, services and social pages. Helps us appear in "near me" searches and Google Maps.
 */
export function buildBusinessSchema(language: Language, description: string) {
  const { contact, address, geo, seo, stats } = businessInfo;
  const shareImageUrl = buildAbsoluteUrl(businessInfo.shareImagePath);

  return {
    "@context": SCHEMA_ORG_CONTEXT,
    "@type": BUSINESS_TYPE,
    "@id": buildBusinessId(),
    name: businessInfo.name,
    alternateName: businessInfo.seo.alternateNames,
    description,
    url: businessInfo.websiteUrl,
    image: shareImageUrl,
    logo: shareImageUrl,
    telephone: `+${contact.phoneNumber}`,
    email: contact.email,
    foundingDate: String(businessInfo.startedInYear),
    priceRange: businessInfo.priceRange,
    currenciesAccepted: "INR",
    paymentAccepted: seo.paymentAccepted,
    address: {
      "@type": "PostalAddress",
      streetAddress: address.street,
      addressLocality: address.city,
      addressRegion: address.state,
      postalCode: address.postalCode,
      addressCountry: address.countryCode,
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: geo.latitude,
      longitude: geo.longitude,
    },
    hasMap: address.googleMapUrl,
    openingHours: businessInfo.workingHours.flatMap((workingHour) => workingHour.slots.map((slot) => slot.googleFormat)),
    areaServed: buildAreasServed(),
    // Written once from our own review list, so the number always matches the reviews we show.
    // Left out while the reviews are dummy (see areReviewsReal in business-info.ts).
    ...(businessInfo.areReviewsReal
      ? {
          aggregateRating: {
            "@type": "AggregateRating",
            ratingValue: stats.averageRating,
            bestRating: MAXIMUM_RATING,
            reviewCount: testimonials.length,
          },
        }
      : {}),
    contactPoint: {
      "@type": "ContactPoint",
      telephone: `+${contact.phoneNumber}`,
      contactType: "customer service",
      areaServed: address.countryCode,
      availableLanguage: seo.languagesSpoken,
    },
    knowsAbout: services.map((service) => service.name.en),
    hasOfferCatalog: buildServiceCatalog(language),
    // Social media links are switched off for now. Put them back when the real pages exist:
    // [getInstagramProfileLink(), contact.facebookPageUrl, contact.youTubeChannelUrl]
    sameAs: [],
  };
}

/** The website itself, in the visitor's language. */
export function buildWebsiteSchema(language: Language) {
  return {
    "@context": SCHEMA_ORG_CONTEXT,
    "@type": "WebSite",
    "@id": buildWebsiteId(language),
    url: buildAbsoluteUrl(buildPageLink(language, "")),
    name: businessInfo.name,
    // Google uses these when it decides which site name to show in its results.
    alternateName: businessInfo.seo.alternateNames,
    inLanguage: buildLanguageTag(language),
    publisher: buildBusinessReference(),
  };
}

/**
 * Trail like "Home > Services > Termite Control" for one page.
 * Google can show it under the page title in search results.
 */
export function buildBreadcrumbItems(
  pagePath: string,
  language: Language,
  translations: Translations,
): BreadcrumbItem[] {
  const homeItem = { name: translations.navigation.home, pagePath: "" };
  if (!pagePath) return [homeItem];

  const [sectionPath, itemSlug] = pagePath.split("/");
  const sectionLink = navigationLinks.find((navigationLink) => navigationLink.pagePath === sectionPath);
  if (!sectionLink) return [homeItem];

  const sectionItem = {
    name: translations.navigation[sectionLink.labelKey],
    pagePath: sectionPath,
  };
  const service = services.find((oneService) => oneService.slug === itemSlug);
  if (!service) return [homeItem, sectionItem];

  return [homeItem, sectionItem, { name: service.name[language], pagePath }];
}

/** Describes one page (and its breadcrumb trail) to Google. */
export function buildPageSchema({
  language,
  pagePath,
  name,
  description,
  pageType,
  breadcrumbItems,
}: PageSchemaOptions) {
  const pageUrl = buildAbsoluteUrl(buildPageLink(language, pagePath));

  return {
    "@context": SCHEMA_ORG_CONTEXT,
    "@graph": [
      {
        "@type": pageType,
        "@id": `${pageUrl}#webpage`,
        url: pageUrl,
        name,
        description,
        inLanguage: buildLanguageTag(language),
        isPartOf: { "@id": buildWebsiteId(language) },
        about: buildBusinessReference(),
        breadcrumb: { "@id": `${pageUrl}#breadcrumb` },
      },
      {
        "@type": "BreadcrumbList",
        "@id": `${pageUrl}#breadcrumb`,
        itemListElement: breadcrumbItems.map((breadcrumbItem, itemNumber) => ({
          "@type": "ListItem",
          position: itemNumber + 1,
          name: breadcrumbItem.name,
          item: buildAbsoluteUrl(buildPageLink(language, breadcrumbItem.pagePath)),
        })),
      },
    ],
  };
}

/** Questions and answers for Google, written in the page's language. */
export function buildFaqSchema(faqs: Faq[], language: Language) {
  return {
    "@context": SCHEMA_ORG_CONTEXT,
    "@type": "FAQPage",
    inLanguage: buildLanguageTag(language),
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question[language],
      acceptedAnswer: { "@type": "Answer", text: faq.answer[language] },
    })),
  };
}

/** One service for Google: what it is, who provides it and where. */
export function buildServiceSchema(service: Service, language: Language) {
  const serviceUrl = buildAbsoluteUrl(buildPageLink(language, `services/${service.slug}`));

  return {
    "@context": SCHEMA_ORG_CONTEXT,
    "@type": "Service",
    "@id": `${serviceUrl}#service`,
    name: service.name[language],
    serviceType: service.name.en,
    category: businessInfo.seo.businessCategory,
    description: service.overview[language],
    url: serviceUrl,
    inLanguage: buildLanguageTag(language),
    provider: buildBusinessReference(),
    areaServed: buildAreasServed(),
  };
}

/** Customer reviews for Google, each one pointing to our business. */
export function buildReviewsSchema(language: Language) {
  // No review data for Google while the reviews are dummy (see areReviewsReal in business-info.ts).
  if (!businessInfo.areReviewsReal) return null;

  return {
    "@context": SCHEMA_ORG_CONTEXT,
    "@graph": testimonials.map((testimonial) => ({
      "@type": "Review",
      author: { "@type": "Person", name: testimonial.customerName },
      reviewRating: {
        "@type": "Rating",
        ratingValue: testimonial.rating,
        bestRating: MAXIMUM_RATING,
      },
      reviewBody: testimonial.text[language],
      inLanguage: buildLanguageTag(language),
      itemReviewed: buildBusinessReference(),
    })),
  };
}

/** The products we use, as a list for Google. */
export function buildProductListSchema(language: Language) {
  return {
    "@context": SCHEMA_ORG_CONTEXT,
    "@type": "ItemList",
    itemListElement: products.map((product, productNumber) => ({
      "@type": "ListItem",
      position: productNumber + 1,
      item: {
        "@type": "Product",
        name: product.name,
        description: product.description[language],
        category: product.usedFor[language],
      },
    })),
  };
}
