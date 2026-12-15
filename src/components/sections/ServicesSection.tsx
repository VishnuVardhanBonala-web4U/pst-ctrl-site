import ServiceCard from "@/components/cards/ServiceCard";
import Button from "@/components/ui/Button";
import Container from "@/components/ui/Container";
import SectionHeading from "@/components/ui/SectionHeading";
import { services } from "@/data/services";
import { getCurrentLanguage, getTranslations } from "@/translations/get-translations";
import { buildPageLink } from "@/utils/language-paths";

/** Home page block: one card for each service, linking to that service's page. */
export default async function ServicesSection() {
  const language = await getCurrentLanguage();
  const translations = await getTranslations();
  const sectionText = translations.home.services;

  return (
    <section className="bg-linear-to-b from-white via-brand-50 to-white py-12 sm:py-16">
      <Container>
        <SectionHeading title={sectionText.heading} subtitle={sectionText.subheading} />

        <div className="grid gap-4 sm:grid-cols-2 sm:gap-6 lg:grid-cols-3">
          {services.map((service) => (
            <ServiceCard
              key={service.slug}
              service={service}
              language={language}
              learnMoreLabel={translations.common.learnMore}
            />
          ))}
        </div>

        <div className="mt-10 text-center">
          <Button link={buildPageLink(language, "services")} variant="secondary">
            {sectionText.viewAll}
          </Button>
        </div>
      </Container>
    </section>
  );
}
