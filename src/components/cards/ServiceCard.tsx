import Image from "next/image";
import Link from "next/link";
import Card from "@/components/ui/Card";
import type { Service } from "@/data/services";
import type { Language } from "@/translations/languages";
import { buildPageLink } from "@/utils/language-paths";

type ServiceCardProps = {
  service: Service;
  language: Language;
  learnMoreLabel: string;
};

/** Clickable card for one service. Opens that service's own page. */
export default function ServiceCard({ service, language, learnMoreLabel }: ServiceCardProps) {
  const servicePageLink = buildPageLink(language, `services/${service.slug}`);

  return (
    <Link href={servicePageLink} className="group block h-full">
      {/* Phones: icon on the left, text on the right (compact). Tablets and up: icon on top. */}
      <Card className="relative flex h-full items-center gap-4 overflow-hidden transition-all duration-500 ease-smooth group-hover:-translate-y-2 group-hover:border-brand-600 group-hover:shadow-lift group-active:scale-[0.98] sm:flex-col sm:items-start sm:gap-0">
        {/* Green colour that spreads over the card from the top-left corner when the mouse is over it. */}
        <span
          className="absolute inset-0 bg-linear-to-br from-brand-600 to-brand-900 transition-[clip-path] duration-700 ease-smooth [clip-path:circle(0%_at_0_0)] group-hover:[clip-path:circle(150%_at_0_0)]"
          aria-hidden="true"
        />

        {/* Gold line that slides in along the top edge. */}
        <span
          className="absolute inset-x-0 top-0 z-10 h-1 origin-left scale-x-0 bg-linear-to-r from-accent-300 to-accent-500 transition-transform duration-700 ease-smooth group-hover:scale-x-100"
          aria-hidden="true"
        />

        {service.imagePath ? (
          /* Photo: small square on phones. Tablets and up: picture touching the top and side edges of the card (negative margins cancel the card padding). Zooms slowly on hover. */
          <span className="relative z-10 block h-20 w-20 shrink-0 overflow-hidden rounded-2xl shadow-soft sm:-mx-6 sm:-mt-6 sm:h-48 sm:w-[calc(100%+3rem)] sm:rounded-none sm:shadow-none">
            <Image
              src={service.imagePath}
              alt=""
              width={960}
              height={640}
              className="h-full w-full object-cover transition-transform duration-700 ease-smooth group-hover:scale-110"
            />
          </span>
        ) : (
          /* No photo: icon box that changes into a soft blob shape, turns and grows. The picture inside wiggles. */
          <span
            className="relative z-10 flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl bg-linear-to-br from-brand-50 to-brand-100 text-4xl shadow-inner transition-all duration-500 ease-smooth group-hover:rotate-12 group-hover:scale-110 group-hover:rounded-[60%_40%_55%_45%/50%_60%_40%_50%] group-hover:bg-white group-hover:shadow-glass"
            aria-hidden="true"
          >
            <span className="inline-block group-hover:animate-wiggle">{service.icon}</span>
          </span>
        )}

        <div className="relative z-10 min-w-0 flex-1 sm:mt-5 sm:flex sm:w-full sm:flex-col">
          <h3 className="text-lg font-semibold text-zinc-900 transition-colors duration-500 group-hover:text-white sm:text-xl">
            {service.name[language]}
          </h3>
          <p className="mt-1 text-sm text-zinc-600 transition-colors duration-500 group-hover:text-brand-100 sm:mt-2 sm:flex-1 sm:text-base">
            {service.shortDescription[language]}
          </p>
          <span className="mt-3 inline-flex items-center gap-2 text-sm font-semibold text-brand-700 transition-colors duration-500 group-hover:text-accent-300 sm:mt-5">
            {learnMoreLabel}
            {/* Round arrow button: fills gold and slides forward on hover. */}
            <span
              className="flex h-7 w-7 items-center justify-center rounded-full bg-brand-100 transition-all duration-500 ease-smooth group-hover:translate-x-1.5 group-hover:bg-accent-400 group-hover:text-brand-950"
              aria-hidden="true"
            >
              →
            </span>
          </span>
        </div>
      </Card>
    </Link>
  );
}
