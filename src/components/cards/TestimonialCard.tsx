import Card from "@/components/ui/Card";
import { MapPinIcon } from "@/components/ui/icons";
import { services } from "@/data/services";
import type { Testimonial } from "@/data/testimonials";
import type { Language } from "@/translations/languages";

type TestimonialCardProps = {
  testimonial: Testimonial;
  language: Language;
};

const MAXIMUM_STARS = 5;

/** 4 becomes "★★★★☆". */
function buildStarText(rating: number): string {
  return "★".repeat(rating) + "☆".repeat(MAXIMUM_STARS - rating);
}

/** Card for one written customer review: stars, the service, what they said, and who said it (round initial, name, place). */
export default function TestimonialCard({ testimonial, language }: TestimonialCardProps) {
  const serviceName = services.find((service) => service.slug === testimonial.serviceSlug)?.name[language];
  const customerInitial = testimonial.customerName.charAt(0);

  return (
    <Card className="group relative flex h-full flex-col overflow-hidden border-t-4 border-t-accent-400 transition-shadow duration-500 hover:shadow-lift">
      <span className="pointer-events-none absolute right-4 top-1 text-8xl font-serif leading-none text-brand-100" aria-hidden="true">
        ”
      </span>

      <p className="text-xl tracking-wider text-amber-500" aria-label={`${testimonial.rating} / ${MAXIMUM_STARS}`}>
        {buildStarText(testimonial.rating)}
      </p>

      {serviceName && (
        <span className="mt-3 inline-flex w-fit items-center rounded-full bg-brand-50 px-3 py-1 text-xs font-semibold text-brand-800 ring-1 ring-brand-200">
          {serviceName}
        </span>
      )}

      <p className="mt-3 flex-1 leading-relaxed text-zinc-700">“{testimonial.text[language]}”</p>

      <div className="mt-5 flex items-center gap-3 border-t border-zinc-100 pt-4">
        <span
          aria-hidden="true"
          className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-linear-to-br from-brand-500 to-brand-800 text-lg font-bold text-white shadow-md shadow-brand-700/30 transition duration-500 group-hover:scale-110"
        >
          {customerInitial}
        </span>
        <div className="min-w-0">
          <p className="font-semibold text-zinc-900">{testimonial.customerName}</p>
          <p className="flex items-center gap-1 text-sm text-zinc-500">
            <MapPinIcon width={14} height={14} className="shrink-0 text-brand-600" />
            {testimonial.location}
          </p>
        </div>
      </div>
    </Card>
  );
}
