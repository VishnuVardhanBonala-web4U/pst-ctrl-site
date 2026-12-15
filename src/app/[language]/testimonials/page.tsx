import type { Metadata } from "next";
import JsonLd from "@/components/seo/JsonLd";
import PageSchema from "@/components/seo/PageSchema";
import TestimonialCard from "@/components/cards/TestimonialCard";
// import VideoTestimonialCard from "@/components/cards/VideoTestimonialCard"; // switched off until real video reviews are ready
import CallToActionSection from "@/components/sections/CallToActionSection";
import PageHeader from "@/components/sections/PageHeader";
import Container from "@/components/ui/Container";
import SectionHeading from "@/components/ui/SectionHeading";
import { buildPageMetadata } from "@/utils/seo";
import { buildReviewsSchema } from "@/utils/structured-data";
import { testimonials } from "@/data/testimonials";
import { getCurrentLanguage, getTranslations } from "@/translations/get-translations";

// const videoTestimonials = testimonials.filter((testimonial) => testimonial.youTubeUrl); // switched off until real video reviews are ready
const writtenTestimonials = testimonials.filter((testimonial) => !testimonial.youTubeUrl);

/** Browser tab title and Google description for this page. */
export async function generateMetadata(): Promise<Metadata> {
  const language = await getCurrentLanguage();
  const translations = await getTranslations();

  return buildPageMetadata({
    language,
    pagePath: "testimonials",
    title: translations.testimonialsPage.title,
    description: translations.testimonialsPage.description,
    keywords: translations.pageInfo.keywords,
  });
}

/** Testimonials page: video reviews first, then written reviews. */
export default async function TestimonialsPage() {
  const language = await getCurrentLanguage();
  const translations = await getTranslations();
  const pageText = translations.testimonialsPage;

  return (
    <main className="flex-1">
      <PageSchema
        pagePath="testimonials"
        name={translations.testimonialsPage.title}
        description={translations.testimonialsPage.description}
        pageType="CollectionPage"
      />
      <JsonLd data={buildReviewsSchema(language)} />
      <PageHeader title={pageText.heading} subtitle={pageText.subheading} />

      {/* Video reviews switched off until real video reviews are ready. To switch on: restore the two lines at the top and use this:
      <section className="py-12 sm:py-16">
        <Container>
          <SectionHeading title={pageText.videoHeading} />
          <div className="grid gap-6 md:grid-cols-2">
            {videoTestimonials.map((testimonial) => (
              <VideoTestimonialCard key={testimonial.id} testimonial={testimonial} language={language} />
            ))}
          </div>
        </Container>
      </section>
      */}

      <section className="bg-linear-to-b from-brand-50 to-white py-12 sm:py-16">
        <Container>
          <SectionHeading title={pageText.writtenHeading} />
          <div className="grid gap-6 md:grid-cols-3">
            {writtenTestimonials.map((testimonial) => (
              <TestimonialCard key={testimonial.id} testimonial={testimonial} language={language} />
            ))}
          </div>
        </Container>
      </section>

      <CallToActionSection />
    </main>
  );
}
