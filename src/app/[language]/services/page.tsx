import type { Metadata } from "next";
import PageSchema from "@/components/seo/PageSchema";
import ServiceCard from "@/components/cards/ServiceCard";
import AreasLinkSection from "@/components/sections/AreasLinkSection";
import CallToActionSection from "@/components/sections/CallToActionSection";
import PageHeader from "@/components/sections/PageHeader";
import PestTypesSection from "@/components/sections/PestTypesSection";
import Container from "@/components/ui/Container";
import { buildPageMetadata } from "@/utils/seo";
import { services } from "@/data/services";
import { getCurrentLanguage, getTranslations } from "@/translations/get-translations";

/** Browser tab title and Google description for this page. */
export async function generateMetadata(): Promise<Metadata> {
  const language = await getCurrentLanguage();
  const translations = await getTranslations();

  return buildPageMetadata({
    language,
    pagePath: "services",
    title: translations.servicesPage.title,
    description: translations.servicesPage.description,
    keywords: translations.pageInfo.keywords,
  });
}

/** Services page: all services as cards. */
export default async function ServicesPage() {
  const language = await getCurrentLanguage();
  const translations = await getTranslations();

  return (
    <main className="flex-1">
      <PageSchema
        pagePath="services"
        name={translations.servicesPage.title}
        description={translations.servicesPage.description}
        pageType="CollectionPage"
      />
      <PageHeader
        title={translations.servicesPage.heading}
        subtitle={translations.servicesPage.subheading}
      />

      <section className="py-12 sm:py-16">
        <Container>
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
        </Container>
      </section>

      <PestTypesSection />

      <AreasLinkSection />

      <CallToActionSection />
    </main>
  );
}
