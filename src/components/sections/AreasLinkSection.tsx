import Button from "@/components/ui/Button";
import Container from "@/components/ui/Container";
import { MapPinIcon } from "@/components/ui/icons";
import { getCurrentLanguage, getTranslations } from "@/translations/get-translations";
import { buildPageLink } from "@/utils/language-paths";

/** Banner that tells visitors we serve all of India and sends them to the Areas page. Used on the Services and Contact pages. */
export default async function AreasLinkSection() {
  const language = await getCurrentLanguage();
  const translations = await getTranslations();
  const bannerText = translations.areasBanner;

  return (
    <section className="py-10 sm:py-12">
      <Container>
        <div className="relative overflow-hidden rounded-3xl bg-linear-to-br from-brand-900 via-brand-800 to-brand-600 px-6 py-8 text-white shadow-lift sm:px-10 sm:py-10">
          <span
            aria-hidden="true"
            className="animate-blob pointer-events-none absolute -right-10 -top-10 h-44 w-44 rounded-full bg-accent-400/25 blur-3xl"
          />
          <div className="relative flex flex-col items-center gap-5 text-center sm:flex-row sm:text-left">
            <span className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl bg-white/15 text-accent-300 shadow-glass ring-1 ring-white/30 backdrop-blur-sm">
              <MapPinIcon width={32} height={32} />
            </span>
            <div className="flex-1">
              <h2 className="text-xl font-bold sm:text-2xl">{bannerText.heading}</h2>
              <p className="mt-1 text-brand-50">{bannerText.text}</p>
            </div>
            <Button link={buildPageLink(language, "areas")} variant="accent" className="shrink-0">
              {translations.navigation.areas}
            </Button>
          </div>
        </div>
      </Container>
    </section>
  );
}
