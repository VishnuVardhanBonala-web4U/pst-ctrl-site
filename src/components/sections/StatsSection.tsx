import Container from "@/components/ui/Container";
import CountUp from "@/components/ui/CountUp";
import { businessInfo } from "@/config/business-info";
import { getTranslations, type Translations } from "@/translations/get-translations";

function calculateYearsOfExperience(): number {
  return new Date().getFullYear() - businessInfo.startedInYear;
}

function buildStatItems(statLabels: Translations["home"]["stats"]) {
  const { stats } = businessInfo;

  return [
    { endValue: calculateYearsOfExperience(), suffix: "+", label: statLabels.yearsOfExperience },
    { endValue: stats.happyCustomers, suffix: "+", label: statLabels.happyCustomers },
    { endValue: stats.trainedTechnicians, suffix: "+", label: statLabels.trainedTechnicians },
    { endValue: stats.averageRating, suffix: " ★", decimals: 1, label: statLabels.averageRating },
  ];
}

/** Home page block: four big numbers that count up and build trust. */
export default async function StatsSection() {
  const translations = await getTranslations();
  const statItems = buildStatItems(translations.home.stats);

  return (
    <section className="relative overflow-hidden bg-linear-to-br from-brand-900 to-brand-700 py-12 text-white sm:py-16">
      <div
        aria-hidden="true"
        className="animate-blob pointer-events-none absolute -left-20 -top-20 h-64 w-64 rounded-full bg-brand-400/20 blur-3xl"
      />
      <Container className="relative">
        <div className="grid grid-cols-2 gap-6 text-center sm:gap-8 lg:grid-cols-4">
          {statItems.map((statItem) => (
            <div
              key={statItem.label}
              data-reveal=""
              data-reveal-from="zoom"
              className="flex flex-col items-center justify-center rounded-2xl border border-white/15 bg-white/10 px-3 py-6 shadow-glass backdrop-blur-md"
            >
              <p className="text-3xl font-bold tabular-nums text-accent-300 sm:text-5xl">
                <CountUp
                  endValue={statItem.endValue}
                  suffix={statItem.suffix}
                  decimals={statItem.decimals}
                />
              </p>
              <p className="mt-1 text-brand-100">{statItem.label}</p>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
