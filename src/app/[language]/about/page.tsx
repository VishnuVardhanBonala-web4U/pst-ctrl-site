import type { Metadata } from "next";
import PageSchema from "@/components/seo/PageSchema";
import TeamMemberCard from "@/components/cards/TeamMemberCard";
import CallToActionSection from "@/components/sections/CallToActionSection";
import PageHeader from "@/components/sections/PageHeader";
import StoryHighlightPanel from "@/components/sections/StoryHighlightPanel";
// import StatsSection from "@/components/sections/StatsSection"; // switched off until the real numbers are ready
import Container from "@/components/ui/Container";
import SectionHeading from "@/components/ui/SectionHeading";
import { buildPageMetadata } from "@/utils/seo";
import { teamMembers } from "@/data/team-members";
import { getCurrentLanguage, getTranslations } from "@/translations/get-translations";

/** Browser tab title and Google description for this page. */
export async function generateMetadata(): Promise<Metadata> {
  const language = await getCurrentLanguage();
  const translations = await getTranslations();

  return buildPageMetadata({
    language,
    pagePath: "about",
    title: translations.aboutPage.title,
    description: translations.aboutPage.description,
    keywords: translations.pageInfo.keywords,
  });
}

/** About page: our story, values, licenses and team. */
export default async function AboutPage() {
  const language = await getCurrentLanguage();
  const translations = await getTranslations();
  const pageText = translations.aboutPage;

  return (
    <main className="flex-1">
      <PageSchema
        pagePath="about"
        name={translations.aboutPage.title}
        description={translations.aboutPage.description}
        pageType="AboutPage"
      />
      <PageHeader title={pageText.heading} subtitle={pageText.subheading} />

      <section className="bg-linear-to-b from-white via-brand-50 to-white py-12 sm:py-16">
        <Container>
          <div className="mx-auto grid max-w-5xl items-center gap-10 lg:grid-cols-2 lg:gap-14">
            <div>
              <SectionHeading title={pageText.storyHeading} alignment="left" />
              {pageText.storyParagraphs.map((paragraph, paragraphNumber) => (
                <p
                  key={paragraph}
                  data-reveal=""
                  className={
                    paragraphNumber === 0
                      ? "rounded-r-2xl border-l-4 border-accent-400 bg-white/80 p-5 text-lg font-medium leading-relaxed text-brand-900 shadow-soft"
                      : "mt-5 text-lg leading-relaxed text-zinc-700"
                  }
                >
                  {paragraph}
                </p>
              ))}
            </div>

            <StoryHighlightPanel />
          </div>
        </Container>
      </section>

      {/* <StatsSection /> switched off until the real numbers are ready (restore the import above to show it again) */}

      <section className="py-12 sm:py-16">
        <Container>
          <SectionHeading title={pageText.valuesHeading} />
          <div className="grid gap-8 md:grid-cols-3">
            {pageText.values.map((value) => (
              <div key={value.title} data-reveal="" data-reveal-from="zoom" className="text-center">
                <h3 className="text-lg font-semibold text-zinc-900">{value.title}</h3>
                <p className="mt-2 text-zinc-600">{value.description}</p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* "Licenses & Certificates" switched off until the licenses are ready. Remove the comment to show it again:
      <section className="bg-linear-to-b from-brand-50 to-white py-12 sm:py-16">
        <Container>
          <SectionHeading title={pageText.certificationsHeading} />
          <ul className="mx-auto max-w-xl space-y-3">
            {pageText.certifications.map((certification) => (
              <li key={certification} data-reveal="" className="flex items-center gap-3 text-lg text-zinc-700">
                <span className="text-brand-700" aria-hidden="true">
                  ✓
                </span>
                {certification}
              </li>
            ))}
          </ul>
        </Container>
      </section>
      */}

      <section className="py-12 sm:py-16">
        <Container>
          <SectionHeading title={pageText.teamHeading} />
          <div className="grid gap-6 sm:grid-cols-3">
            {teamMembers.map((teamMember) => (
              <TeamMemberCard key={teamMember.id} teamMember={teamMember} language={language} />
            ))}
          </div>
        </Container>
      </section>

      <CallToActionSection />
    </main>
  );
}
