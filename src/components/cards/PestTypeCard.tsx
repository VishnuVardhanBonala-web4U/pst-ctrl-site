import Image from "next/image";
import type { PestType } from "@/data/pest-types";
import type { Language } from "@/translations/languages";

type PestTypeCardProps = {
  pest: PestType;
  language: Language;
};

/** Small card for one pest: photo on top, then its name and a short line about it. */
export default function PestTypeCard({ pest, language }: PestTypeCardProps) {
  return (
    <article
      data-reveal=""
      className="group relative flex h-full flex-col overflow-hidden rounded-2xl bg-white shadow-soft ring-1 ring-brand-900/10 transition duration-500 ease-smooth hover:-translate-y-2 hover:shadow-lift hover:ring-brand-600"
    >
      {/* Photo with the name written on it (dark fade at the bottom keeps the white name easy to read). */}
      <div className="relative aspect-4/3 overflow-hidden">
        <Image
          src={pest.imagePath}
          alt={pest.name[language]}
          width={640}
          height={480}
          className="h-full w-full object-cover transition-transform duration-700 ease-smooth group-hover:scale-110"
        />
        <div
          aria-hidden="true"
          className="absolute inset-x-0 bottom-0 h-2/3 bg-linear-to-t from-brand-950/90 via-brand-950/40 to-transparent"
        />
        <h3 className="absolute inset-x-0 bottom-0 px-3 pb-2.5 text-sm font-bold leading-snug text-white drop-shadow sm:px-4 sm:text-lg">
          {pest.name[language]}
        </h3>
      </div>

      {/* Short note. Turns green when the mouse is over the card. */}
      <div className="relative flex-1 bg-linear-to-b from-brand-50 to-brand-100/60 px-3 py-3 transition-colors duration-500 group-hover:from-brand-600 group-hover:to-brand-800 sm:px-4 sm:py-4">
        <p className="text-xs leading-relaxed text-zinc-700 transition-colors duration-500 group-hover:text-white sm:text-sm">
          {pest.note[language]}
        </p>
      </div>

      {/* Gold line that slides in along the bottom edge. */}
      <span
        aria-hidden="true"
        className="absolute inset-x-0 bottom-0 h-1 origin-left scale-x-0 bg-linear-to-r from-accent-300 to-accent-500 transition-transform duration-700 ease-smooth group-hover:scale-x-100"
      />
    </article>
  );
}
