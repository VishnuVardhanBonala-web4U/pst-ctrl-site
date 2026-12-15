import TestimonialCard from "@/components/cards/TestimonialCard";
import Button from "@/components/ui/Button";
import Container from "@/components/ui/Container";
import SectionHeading from "@/components/ui/SectionHeading";
import { testimonials } from "@/data/testimonials";
import { getCurrentLanguage, getTranslations } from "@/translations/get-translations";
import { buildPageLink } from "@/utils/language-paths";

const NUMBER_OF_REVIEWS_SHOWN = 3;

// Only written reviews are shown here. Video reviews are on the Testimonials page.
const writtenTestimonials = testimonials.filter((testimonial) => !testimonial.youTubeUrl);

/** Home page block: a few customer reviews, with a link to see all of them. */
export default async function TestimonialsPreviewSection() {
  const language = await getCurrentLanguage();
  const translations = await getTranslations();
  const sectionText = translations.home.testimonials;

  return (
    <section className="py-12 sm:py-16">
      <Container>
        <SectionHeading title={sectionText.heading} subtitle={sectionText.subheading} />

        <div className="grid gap-6 md:grid-cols-3">
          {writtenTestimonials.slice(0, NUMBER_OF_REVIEWS_SHOWN).map((testimonial) => (
            <TestimonialCard key={testimonial.id} testimonial={testimonial} language={language} />
          ))}
        </div>

        <div className="mt-10 text-center">
          <Button link={buildPageLink(language, "testimonials")} variant="secondary">
            {sectionText.viewAll}
          </Button>
        </div>
      </Container>
    </section>
  );
}
