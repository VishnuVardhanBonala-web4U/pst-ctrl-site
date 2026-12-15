import type { MetadataRoute } from "next";
import { supportedLanguages } from "@/translations/languages";
import { buildPageLink } from "@/utils/language-paths";
import { buildAbsoluteUrl, buildLanguageUrls } from "@/utils/seo";
import { getAllPagePaths } from "@/utils/site-pages";

// Hints for Google: how important a page is (1 = most) and how often it changes.
const HOME_PRIORITY = 1;
const SERVICE_PRIORITY = 0.9;
const OTHER_PAGE_PRIORITY = 0.7;

function findPagePriority(pagePath: string): number {
  if (pagePath === "") return HOME_PRIORITY;
  if (pagePath.startsWith("services")) return SERVICE_PRIORITY;
  return OTHER_PAGE_PRIORITY;
}

// The website is built as plain files, so this list is created once, at build time.
export const dynamic = "force-static";

/** List of every page in every language, for Google. Available at /sitemap.xml */
export default function sitemap(): MetadataRoute.Sitemap {
  const buildDate = new Date();

  return getAllPagePaths().flatMap((pagePath) =>
    supportedLanguages.map((language) => ({
      url: buildAbsoluteUrl(buildPageLink(language, pagePath)),
      lastModified: buildDate,
      changeFrequency: "monthly" as const,
      priority: findPagePriority(pagePath),
      alternates: { languages: buildLanguageUrls(pagePath) },
    })),
  );
}
