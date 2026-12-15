import type { Metadata } from "next";
import LanguageRedirect from "@/components/layout/LanguageRedirect";
import Button from "@/components/ui/Button";
import { businessInfo } from "@/config/business-info";
import { languageNames, supportedLanguages } from "@/translations/languages";
import { buildPageLink } from "@/utils/language-paths";

export const metadata: Metadata = {
  title: businessInfo.name,
};

/**
 * The "/" address. Visitors are sent straight to their language.
 * The language buttons are the backup for visitors whose browser blocks scripts.
 */
export default function LanguageChooserPage() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center gap-6 px-6 text-center">
      <LanguageRedirect />
      <h1 className="text-3xl font-bold text-brand-800">{businessInfo.name}</h1>
      <div className="flex flex-wrap justify-center gap-3">
        {supportedLanguages.map((language) => (
          <Button key={language} link={buildPageLink(language, "")}>
            {languageNames[language]}
          </Button>
        ))}
      </div>
    </main>
  );
}
