import type { Metadata } from "next";
import PageSchema from "@/components/seo/PageSchema";
import CallToActionSection from "@/components/sections/CallToActionSection";
import PageHeader from "@/components/sections/PageHeader";
import Accordion from "@/components/ui/Accordion";
import Container from "@/components/ui/Container";
import JsonLd from "@/components/seo/JsonLd";
import { buildPageMetadata } from "@/utils/seo";
import { buildFaqSchema } from "@/utils/structured-data";
import { faqs } from "@/data/faqs";
import { getCurrentLanguage, getTranslations } from "@/translations/get-translations";

/** Browser tab title and Google description for this page. */
export async function generateMetadata(): Promise<Metadata> {
  const language = await getCurrentLanguage();
  const translations = await getTranslations();

  return buildPageMetadata({
    language,
    pagePath: "faq",
    title: translations.faqPage.title,
    description: translations.faqPage.description,
    keywords: translations.pageInfo.keywords,
  });
}

/** FAQ page: common questions in dropdown rows. */
export default async function FaqPage() {
  const language = await getCurrentLanguage();
  const translations = await getTranslations();
  const pageText = translations.faqPage;

  const accordionItems = faqs.map((faq) => ({
    question: faq.question[language],
    answer: faq.answer[language],
  }));

  return (
    <main className="flex-1">
      <PageSchema
        pagePath="faq"
        name={translations.faqPage.title}
        description={translations.faqPage.description}
        pageType="WebPage"
      />
      <JsonLd data={buildFaqSchema(faqs, language)} />
      <PageHeader title={pageText.heading} subtitle={pageText.subheading} />

      <section className="py-12 sm:py-16">
        <Container>
          <div className="mx-auto max-w-3xl">
            <Accordion items={accordionItems} />
          </div>
        </Container>
      </section>

      <CallToActionSection />
    </main>
  );
}
