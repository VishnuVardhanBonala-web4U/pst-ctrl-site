import PestTypeCard from "@/components/cards/PestTypeCard";
import Button from "@/components/ui/Button";
import Container from "@/components/ui/Container";
import SectionHeading from "@/components/ui/SectionHeading";
import { pestTypes } from "@/data/pest-types";
import { getCurrentLanguage, getTranslations } from "@/translations/get-translations";
import { buildPageLink } from "@/utils/language-paths";

type PestTypesSectionProps = {
  /** Shows a "View All Services" button under the cards. Leave off on pages that already list the services. */
  shouldShowServicesButton?: boolean;
};

/** Block showing every type of pest we remove, so visitors see their problem is covered. Used on the home, services and gallery pages. */
export default async function PestTypesSection({ shouldShowServicesButton = false }: PestTypesSectionProps) {
  const language = await getCurrentLanguage();
  const translations = await getTranslations();
  const sectionText = translations.pestTypes;

  return (
    <section className="py-12 sm:py-16">
      <Container>
        <SectionHeading title={sectionText.heading} subtitle={sectionText.subheading} />

        <div className="grid grid-cols-2 gap-3 sm:gap-6 md:grid-cols-3 lg:grid-cols-4">
          {pestTypes.map((pest) => (
            <PestTypeCard key={pest.id} pest={pest} language={language} />
          ))}
        </div>

        <p className="mt-8 text-center font-medium text-brand-800">{sectionText.notListed}</p>

        {shouldShowServicesButton && (
          <div className="mt-6 text-center">
            <Button link={buildPageLink(language, "services")} variant="secondary">
              {translations.home.services.viewAll}
            </Button>
          </div>
        )}
      </Container>
    </section>
  );
}
