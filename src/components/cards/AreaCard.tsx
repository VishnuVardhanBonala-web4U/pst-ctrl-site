import { MapPinIcon } from "@/components/ui/icons";
import TechnicianWatermark from "@/components/ui/TechnicianWatermark";
import type { ServiceArea } from "@/data/areas";
import type { Language } from "@/translations/languages";

type AreaCardProps = {
  area: ServiceArea;
  language: Language;
  citiesLabel: string;
};

/** The cities are written as one line in the data file. Here they become small separate tags. */
function splitCityNames(cityLine: string): string[] {
  return cityLine.split(", ");
}

/**
 * Card for one state we serve: a coloured top with the state name, and its cities as tags.
 * The card is only as tall as its content. The page packs the cards in columns (see areas/page.tsx), so there is no empty space.
 */
export default function AreaCard({ area, language, citiesLabel }: AreaCardProps) {
  const cityNames = splitCityNames(area.majorCities[language]);

  return (
    <div className="group relative mb-6 flex break-inside-avoid flex-col overflow-hidden rounded-2xl bg-white shadow-soft ring-1 ring-brand-900/10 transition duration-500 ease-smooth hover:-translate-y-2 hover:shadow-lift hover:ring-brand-600">
      <div className="relative overflow-hidden bg-linear-to-br from-brand-800 to-brand-600 px-4 py-3 text-white">
        <span
          aria-hidden="true"
          className="pointer-events-none absolute -right-6 -top-6 h-24 w-24 rounded-full bg-accent-400/25 blur-2xl transition duration-700 group-hover:scale-150"
        />
        <div className="relative flex items-center gap-3">
          <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-white/15 text-accent-300 shadow-glass ring-1 ring-white/30 backdrop-blur-sm transition duration-500 group-hover:scale-110 group-hover:bg-accent-400 group-hover:text-brand-950">
            <MapPinIcon width={18} height={18} />
          </span>
          <h3 className="min-w-0 text-base font-bold leading-snug sm:text-lg">{area.stateName[language]}</h3>
        </div>
      </div>

      <div className="relative flex min-h-28 flex-col overflow-hidden bg-linear-to-b from-brand-50/60 to-white px-4 pb-4 pt-3">
        {/* Faint technician with a sprayer behind the tags. It is only decoration. */}
        <TechnicianWatermark className="pointer-events-none absolute -bottom-2 -right-1 h-28 w-24 text-brand-700/10 transition duration-700 ease-smooth group-hover:scale-105 group-hover:text-brand-700/20" />
        <p className="relative text-xs font-semibold uppercase tracking-wider text-brand-700">{citiesLabel}</p>
        <ul className="relative mt-2 flex flex-wrap gap-1.5">
          {cityNames.map((cityName) => (
            <li
              key={cityName}
              className="rounded-full bg-white px-2.5 py-0.5 text-[13px] font-medium text-brand-900 shadow-sm ring-1 ring-brand-200 transition duration-300 group-hover:bg-brand-50"
            >
              {cityName}
            </li>
          ))}
        </ul>
      </div>

      {/* Gold line that grows from the left when the card is pointed at. */}
      <span
        aria-hidden="true"
        className="absolute inset-x-0 bottom-0 h-1 origin-left scale-x-0 bg-linear-to-r from-accent-300 to-accent-500 transition-transform duration-700 ease-smooth group-hover:scale-x-100"
      />
    </div>
  );
}
