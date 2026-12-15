/**
 * Languages the website supports.
 *
 * To add a new language:
 *   1. Add its code to `supportedLanguages` and its name to `languageNames`
 *   2. Create `<code>.json` in this folder (copy en.json and translate it)
 *   3. Add it to `translationFiles` in `get-translations.ts`
 */
export const supportedLanguages = ["en", "hi", "te"] as const;

export type Language = (typeof supportedLanguages)[number];

/** A piece of content written once for every language, e.g. { en: "Home", hi: "होम", te: "హోమ్" }. */
export type TranslatedText = Record<Language, string>;

export const defaultLanguage: Language = "en";

/** Names shown in the language switcher, written in their own script. */
export const languageNames: Record<Language, string> = {
  en: "English",
  hi: "हिन्दी",
  te: "తెలుగు",
};

/** Language and country codes used by WhatsApp, Facebook and Instagram link previews. */
export const languageLocaleCodes: Record<Language, string> = {
  en: "en_IN",
  hi: "hi_IN",
  te: "te_IN",
};

export function isSupportedLanguage(value: string): value is Language {
  return (supportedLanguages as readonly string[]).includes(value);
}
