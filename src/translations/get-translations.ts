import { language as readLanguageFromUrl } from "next/root-params";
import { notFound } from "next/navigation";
import { isSupportedLanguage, type Language } from "./languages";
import type englishText from "./en.json";

/** Shape of every translation file. `en.json` is the master copy. */
export type Translations = typeof englishText;

const translationFiles: Record<Language, () => Promise<Translations>> = {
  en: () => import("./en.json").then((file) => file.default),
  hi: () => import("./hi.json").then((file) => file.default),
  te: () => import("./te.json").then((file) => file.default),
};

/** Language of the current page, taken from the URL (`/en/...`, `/hi/...`). Server Components only. */
export async function getCurrentLanguage(): Promise<Language> {
  const languageInUrl = await readLanguageFromUrl();
  if (!isSupportedLanguage(languageInUrl)) notFound();
  return languageInUrl;
}

/** All on-screen text for the current page language. Server Components only. */
export async function getTranslations(): Promise<Translations> {
  const currentLanguage = await getCurrentLanguage();
  return translationFiles[currentLanguage]();
}
