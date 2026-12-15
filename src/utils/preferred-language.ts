import { defaultLanguage, isSupportedLanguage, type Language } from "@/translations/languages";

const PREFERRED_LANGUAGE_STORAGE_KEY = "preferredLanguage";

/** Language the visitor picked last time, or null if they never picked one. */
function readSavedLanguage(): Language | null {
  try {
    const savedLanguage = window.localStorage.getItem(PREFERRED_LANGUAGE_STORAGE_KEY);
    return savedLanguage && isSupportedLanguage(savedLanguage) ? savedLanguage : null;
  } catch {
    // Some browsers block saved data (private mode). That is fine, we just do not remember.
    return null;
  }
}

/** First language from the browser settings that we offer, or null if we offer none of them. */
function readBrowserLanguage(): Language | null {
  for (const browserLanguage of window.navigator.languages) {
    const languageCode = browserLanguage.split("-")[0];
    if (isSupportedLanguage(languageCode)) return languageCode;
  }
  return null;
}

/** Remembers the visitor's language choice for their next visit. Browser only. */
export function savePreferredLanguage(language: Language): void {
  try {
    window.localStorage.setItem(PREFERRED_LANGUAGE_STORAGE_KEY, language);
  } catch {
    // Not being able to remember the choice is not a problem.
  }
}

/** Best language for this visitor: their last choice, then their browser language, then English. Browser only. */
export function findPreferredLanguage(): Language {
  return readSavedLanguage() ?? readBrowserLanguage() ?? defaultLanguage;
}
