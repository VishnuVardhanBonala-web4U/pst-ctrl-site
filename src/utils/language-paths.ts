import type { Language } from "@/translations/languages";

/**
 * Builds the link to a page in a given language.
 *   buildPageLink("hi", "")         ->  "/hi/"
 *   buildPageLink("hi", "services") ->  "/hi/services/"
 */
export function buildPageLink(language: Language, pagePath: string): string {
  if (!pagePath) return `/${language}/`;
  return `/${language}/${pagePath}/`;
}

/**
 * Takes the page we are on and gives the same page in another language.
 *   swapLanguageInPath("/en/services/", "hi")  ->  "/hi/services/"
 */
export function swapLanguageInPath(currentPath: string, newLanguage: Language): string {
  // "/en/services/" splits into ["", "en", "services", ""], so we drop the first two parts.
  const pathAfterLanguage = currentPath.split("/").slice(2);
  return `/${[newLanguage, ...pathAfterLanguage].join("/")}`;
}
