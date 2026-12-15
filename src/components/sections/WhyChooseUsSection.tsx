import Container from "@/components/ui/Container";
import SectionHeading from "@/components/ui/SectionHeading";
import { getTranslations } from "@/translations/get-translations";

/** Home page block: the main reasons to choose us. */
export default async function WhyChooseUsSection() {
  const translations = await getTranslations();
  const sectionText = translations.home.whyChooseUs;

  return (
    <section className="bg-linear-to-b from-brand-50 to-white py-12 sm:py-16">
      <Container>
        <SectionHeading title={sectionText.heading} subtitle={sectionText.subheading} />

        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {sectionText.items.map((item) => (
            <div key={item.title} data-reveal="" data-reveal-from="zoom" className="group text-center">
              <div
                className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-linear-to-br from-brand-500 to-brand-700 text-xl text-white shadow-lg shadow-brand-700/30 transition duration-300 group-hover:-translate-y-1 group-hover:rotate-6"
                aria-hidden="true"
              >
                ✓
              </div>
              <h3 className="mt-4 text-lg font-semibold text-zinc-900">{item.title}</h3>
              <p className="mt-2 text-zinc-600">{item.description}</p>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
