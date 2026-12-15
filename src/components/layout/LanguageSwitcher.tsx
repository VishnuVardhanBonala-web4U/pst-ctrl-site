"use client";

import { useEffect, useRef, useState } from "react";
import { usePathname, useRouter } from "next/navigation";
import { CheckIcon, ChevronDownIcon, GlobeIcon } from "@/components/ui/icons";
import { languageNames, supportedLanguages, type Language } from "@/translations/languages";
import { swapLanguageInPath } from "@/utils/language-paths";
import { savePreferredLanguage } from "@/utils/preferred-language";

type LanguageSwitcherProps = {
  currentLanguage: Language;
  label: string;
  /** Tiny text above the language name that tells visitors this button changes the language. */
  changeHint: string;
};

/** Button that opens a small list of languages. Choosing one opens the same page in that language. */
export default function LanguageSwitcher({ currentLanguage, label, changeHint }: LanguageSwitcherProps) {
  const router = useRouter();
  const currentPath = usePathname();
  const [isListOpen, setIsListOpen] = useState(false);
  // The pulsing gold dot is only a nudge: it stops once the visitor has opened the list.
  const [hasOpenedList, setHasOpenedList] = useState(false);
  const switcherRef = useRef<HTMLDivElement>(null);

  // Tapping anywhere else, or pressing Escape, closes the list.
  useEffect(() => {
    if (!isListOpen) return;

    function closeListWhenClickedOutside(event: MouseEvent | TouchEvent) {
      if (!switcherRef.current?.contains(event.target as Node)) setIsListOpen(false);
    }

    function closeListOnEscape(event: KeyboardEvent) {
      if (event.key === "Escape") setIsListOpen(false);
    }

    document.addEventListener("mousedown", closeListWhenClickedOutside);
    document.addEventListener("touchstart", closeListWhenClickedOutside);
    document.addEventListener("keydown", closeListOnEscape);
    return () => {
      document.removeEventListener("mousedown", closeListWhenClickedOutside);
      document.removeEventListener("touchstart", closeListWhenClickedOutside);
      document.removeEventListener("keydown", closeListOnEscape);
    };
  }, [isListOpen]);

  function toggleList() {
    setHasOpenedList(true);
    setIsListOpen((wasOpen) => !wasOpen);
  }

  function openPageInChosenLanguage(chosenLanguage: Language) {
    setIsListOpen(false);
    if (chosenLanguage === currentLanguage) return;
    savePreferredLanguage(chosenLanguage);
    router.push(swapLanguageInPath(currentPath, chosenLanguage));
  }

  return (
    <div ref={switcherRef} className="relative">
      <button
        type="button"
        onClick={toggleList}
        aria-label={label}
        aria-haspopup="listbox"
        aria-expanded={isListOpen}
        className="relative flex h-10 items-center gap-1.5 rounded-xl border border-brand-100 bg-white px-2.5 text-sm sm:h-12 sm:gap-2 sm:px-3 font-semibold text-brand-800 shadow-sm transition duration-300 ease-smooth hover:border-brand-300 hover:shadow-soft active:scale-95"
      >
        {!hasOpenedList && (
          <span
            aria-hidden="true"
            className="animate-pulse-gold absolute -right-1 -top-1 h-3 w-3 rounded-full border-2 border-white bg-accent-500"
          />
        )}
        <GlobeIcon width={20} height={20} className="text-brand-600" />
        <span className="flex flex-col items-start leading-tight">
          {/* The small hint needs height, so it shows from tablets up. On phones the globe icon and gold dot do the job. */}
          <span className="hidden text-[10px] font-medium text-zinc-500 sm:block">{changeHint}</span>
          <span>{languageNames[currentLanguage]}</span>
        </span>
        <ChevronDownIcon
          width={16}
          height={16}
          className={`transition duration-300 ease-smooth ${isListOpen ? "rotate-180" : ""}`}
        />
      </button>

      {isListOpen && (
        <ul
          role="listbox"
          aria-label={label}
          className="animate-pop absolute right-0 top-full z-50 mt-2 w-48 origin-top-right overflow-hidden rounded-2xl border border-brand-100 bg-white p-1.5 shadow-lift"
        >
          {supportedLanguages.map((language) => {
            const isCurrentLanguage = language === currentLanguage;

            return (
              <li key={language} role="presentation">
                <button
                  type="button"
                  role="option"
                  aria-selected={isCurrentLanguage}
                  lang={language}
                  onClick={() => openPageInChosenLanguage(language)}
                  className={`flex w-full items-center justify-between gap-3 rounded-xl px-3 py-3 text-left text-base font-medium transition duration-200 ease-smooth ${
                    isCurrentLanguage
                      ? "bg-linear-to-r from-brand-600 to-brand-700 text-white"
                      : "text-zinc-800 hover:translate-x-1 hover:bg-brand-50 hover:text-brand-700"
                  }`}
                >
                  {languageNames[language]}
                  {isCurrentLanguage && <CheckIcon width={18} height={18} className="text-accent-300" />}
                </button>
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}
