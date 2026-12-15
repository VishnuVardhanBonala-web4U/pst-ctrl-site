import type { Metadata } from "next";
import { businessInfo } from "@/config/business-info";
import {
  defaultLanguage,
  languageLocaleCodes,
  supportedLanguages,
  type Language,
} from "@/translations/languages";
import { buildPageLink } from "./language-paths";

type PageMetadataOptions = {
  language: Language;
  /** Page address after the language, e.g. "services/termite-control". Empty means home. */
  pagePath: string;
  title: string;
  description: string;
  /** Words people search for. Shown to search engines (a small help). */
  keywords?: string[];
  /** Set to false when the title already contains the business name. */
  shouldAddBusinessName?: boolean;
};

const SHARE_IMAGE_WIDTH = 1200;
const SHARE_IMAGE_HEIGHT = 630;

/** "/en/services/" becomes "https://www.example.com/en/services/". */
export function buildAbsoluteUrl(path: string): string {
  return new URL(path, businessInfo.websiteUrl).toString();
}

/**
 * The same page in every language, so Google can show each visitor the right one.
 * "x-default" is the page for visitors whose language we do not offer.
 */
export function buildLanguageUrls(pagePath: string): Record<string, string> {
  const languageUrls: Record<string, string> = {};

  for (const language of supportedLanguages) {
    languageUrls[language] = buildAbsoluteUrl(buildPageLink(language, pagePath));
  }
  languageUrls["x-default"] = languageUrls[defaultLanguage];

  return languageUrls;
}

/**
 * Everything search engines and link previews need to know about a page:
 * title, description, main address, other-language addresses and the share picture.
 */
export function buildPageMetadata({
  language,
  pagePath,
  title,
  description,
  keywords,
  shouldAddBusinessName = true,
}: PageMetadataOptions): Metadata {
  const fullTitle = shouldAddBusinessName ? `${title} | ${businessInfo.name}` : title;
  const pageUrl = buildAbsoluteUrl(buildPageLink(language, pagePath));
  const shareImageUrl = buildAbsoluteUrl(businessInfo.shareImagePath);

  const { geo, address } = businessInfo;
  const otherLanguages = supportedLanguages.filter((otherLanguage) => otherLanguage !== language);

  return {
    title: fullTitle,
    description,
    keywords,
    alternates: {
      canonical: pageUrl,
      languages: buildLanguageUrls(pagePath),
    },
    // Tells Google it may show big pictures and long text previews of our pages in search results.
    // When isIndexingAllowed is off (see business-info.ts) Google is told to stay away.
    robots: businessInfo.isIndexingAllowed
      ? {
          index: true,
          follow: true,
          googleBot: {
            index: true,
            follow: true,
            "max-image-preview": "large",
            "max-snippet": -1,
            "max-video-preview": -1,
          },
        }
      : { index: false, follow: false },
    openGraph: {
      title: fullTitle,
      description,
      url: pageUrl,
      siteName: businessInfo.name,
      locale: languageLocaleCodes[language],
      alternateLocale: otherLanguages.map((otherLanguage) => languageLocaleCodes[otherLanguage]),
      type: "website",
      images: [
        {
          url: shareImageUrl,
          width: SHARE_IMAGE_WIDTH,
          height: SHARE_IMAGE_HEIGHT,
          alt: businessInfo.name,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description,
      images: [shareImageUrl],
    },
    // Location tags: they help "near me" and city searches.
    other: {
      "geo.region": address.regionCode,
      "geo.placename": address.city,
      "geo.position": `${geo.latitude};${geo.longitude}`,
      ICBM: `${geo.latitude}, ${geo.longitude}`,
    },
  };
}
