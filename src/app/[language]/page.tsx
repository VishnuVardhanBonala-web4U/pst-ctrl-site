import type { Metadata } from "next";
import PageSchema from "@/components/seo/PageSchema";
import CallToActionSection from "@/components/sections/CallToActionSection";
import HeroSection from "@/components/sections/HeroSection";
import Termite3DSection from "@/components/sections/Termite3DSection";
import PestControlDemoSection from "@/components/sections/PestControlDemoSection";
import PestTypesSection from "@/components/sections/PestTypesSection";
// import ServicesSection from "@/components/sections/ServicesSection"; // switched off on the home page for now
// import StatsSection from "@/components/sections/StatsSection"; // switched off until the real numbers are ready
import TestimonialsPreviewSection from "@/components/sections/TestimonialsPreviewSection";
import WhyChooseUsSection from "@/components/sections/WhyChooseUsSection";
import { getCurrentLanguage, getTranslations } from "@/translations/get-translations";
import { buildPageMetadata } from "@/utils/seo";

/** Browser tab title and Google description for the home page. */
export async function generateMetadata(): Promise<Metadata> {
  const language = await getCurrentLanguage();
  const translations = await getTranslations();

  return buildPageMetadata({
    language,
    pagePath: "",
    title: translations.pageInfo.title,
    description: translations.pageInfo.description,
    keywords: translations.pageInfo.keywords,
    shouldAddBusinessName: false,
  });
}

/** Home page: the blocks below appear top to bottom in this order. */
export default async function HomePage() {
  const translations = await getTranslations();

  return (
    <main className="flex-1">
      <PageSchema
        pagePath=""
        name={translations.pageInfo.title}
        description={translations.pageInfo.description}
      />
      <HeroSection />
      {/* "Services We Offer" cards switched off on the home page (the Services page still has them). Remove the comment and restore the import to show them again. */}
      {/* <ServicesSection /> */}
      <PestTypesSection shouldShowServicesButton />
      <PestControlDemoSection />
      <Termite3DSection />
      <WhyChooseUsSection />
      {/* <StatsSection /> switched off until the real numbers are ready (restore the import above to show it again) */}
      <TestimonialsPreviewSection />
      <CallToActionSection />
    </main>
  );
}
