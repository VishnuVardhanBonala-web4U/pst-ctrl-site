import type { Metadata } from "next";
import PageSchema from "@/components/seo/PageSchema";
import AreaCard from "@/components/cards/AreaCard";
import CallToActionSection from "@/components/sections/CallToActionSection";
import PageHeader from "@/components/sections/PageHeader";
import Container from "@/components/ui/Container";
import RoadBackground from "@/components/ui/RoadBackground";
import { buildPageMetadata } from "@/utils/seo";
import { serviceAreas } from "@/data/areas";
import { getCurrentLanguage, getTranslations } from "@/translations/get-translations";

/** Browser tab title and Google description for this page. */
export async function generateMetadata(): Promise<Metadata> {
  const language = await getCurrentLanguage();
  const translations = await getTranslations();

  return buildPageMetadata({
    language,
    pagePath: "areas",
    title: translations.areasPage.title,
    description: translations.areasPage.description,
    keywords: translations.pageInfo.keywords,
  });
}

/** Areas page: all the states and major cities we serve. */
export default async function AreasPage() {
  const language = await getCurrentLanguage();
  const translations = await getTranslations();
  const pageText = translations.areasPage;

  return (
    <main className="flex-1">
      <PageSchema
        pagePath="areas"
        name={translations.areasPage.title}
        description={translations.areasPage.description}
        pageType="WebPage"
      />
      <PageHeader title={pageText.heading} subtitle={pageText.subheading} />

      <section className="relative overflow-hidden py-12 sm:py-16">
        {/* A faint winding road behind the cards. Only decoration. */}
        <RoadBackground />
        <Container className="relative">
          <div className="columns-1 gap-6 sm:columns-2 lg:columns-4">
            {serviceAreas.map((area) => (
              <AreaCard
                key={area.id}
                area={area}
                language={language}
                citiesLabel={pageText.citiesLabel}
              />
            ))}
          </div>
        </Container>
      </section>

      <section className="bg-linear-to-b from-brand-50 to-white py-12">
        <Container>
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="text-2xl font-bold text-zinc-900">{pageText.notListedHeading}</h2>
            <p className="mt-3 text-lg text-zinc-600">{pageText.notListedText}</p>
          </div>
        </Container>
      </section>

      <CallToActionSection />
    </main>
  );
}
