import type { ReactNode } from "react";
import Card from "@/components/ui/Card";
import TapHint from "@/components/ui/TapHint";

export type WorkingHoursRow = {
  /** "Mon – Fri" */
  days: string;
  /** One text for each time the office is open that day, e.g. "8:00 AM – 1:00 PM". */
  slots: string[];
};

type ContactMethodCardProps = {
  icon: ReactNode;
  title: string;
  /** Use a list when there are several lines. */
  detail?: string | string[];
  /** Working hours, shown as neat rows (days on the left, time slots as tags on the right). Use instead of "detail". */
  hours?: WorkingHoursRow[];
  /** Leave empty for details that are not clickable, like working hours. */
  link?: string;
  opensInNewTab?: boolean;
  /** Small "Tap to call" style note, so visitors know the number is clickable. */
  tapHint?: string;
  /** Takes the full width of the two-column grid on tablets and bigger (good for long details like working hours). */
  isWide?: boolean;
  /** Colours of the round icon, e.g. green for WhatsApp. Default is the teal brand colour. */
  iconColorClassName?: string;
};

/** Card for one way to reach us: icon, title and the number, or the working hours. */
export default function ContactMethodCard({
  icon,
  title,
  detail = [],
  hours,
  link,
  opensInNewTab = false,
  tapHint,
  isWide = false,
  iconColorClassName = "from-brand-500 to-brand-700",
}: ContactMethodCardProps) {
  const detailLines = Array.isArray(detail) ? detail : [detail];

  const card = (
    <Card
      className={`group/card relative flex h-full items-start gap-4 overflow-hidden p-5 transition duration-300 ease-smooth ${
        link ? "hover:border-accent-400 hover:shadow-lift" : ""
      } ${isWide ? "sm:col-span-2" : ""}`}
    >
      <span
        className={`flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-linear-to-br text-white shadow-md transition duration-300 ease-smooth group-hover/card:scale-105 ${iconColorClassName}`}
      >
        {icon}
      </span>

      <div className="min-w-0 flex-1">
        <h3 className="text-sm font-semibold uppercase tracking-wider text-brand-700">{title}</h3>

        {detailLines.map((detailLine) => (
          <p key={detailLine} className="mt-1 break-words text-xl font-bold text-zinc-900">
            {detailLine}
          </p>
        ))}

        {hours && (
          <ul className="mt-3 divide-y divide-brand-100">
            {hours.map((hoursRow) => (
              <li key={hoursRow.days} className="flex flex-col gap-2 py-3 first:pt-0 last:pb-0 sm:flex-row sm:items-center sm:gap-4">
                <span className="w-28 shrink-0 font-semibold text-brand-900">{hoursRow.days}</span>
                <span className="flex flex-wrap gap-2">
                  {hoursRow.slots.map((slot) => (
                    <span
                      key={slot}
                      className="rounded-full bg-brand-50 px-3 py-1 text-sm font-medium text-brand-800 ring-1 ring-brand-200"
                    >
                      {slot}
                    </span>
                  ))}
                </span>
              </li>
            ))}
          </ul>
        )}

        {tapHint && <TapHint label={tapHint} className="mt-2" />}
      </div>

      {/* Arrow that moves when the card is pointed at: tells visitors the card is clickable. */}
      {link && (
        <span
          aria-hidden="true"
          className="self-center text-2xl font-bold text-brand-300 transition duration-300 ease-smooth group-hover/card:translate-x-1 group-hover/card:text-accent-500"
        >
          →
        </span>
      )}
    </Card>
  );

  if (!link) return card;

  return (
    <a
      href={link}
      className="block h-full transition duration-300 ease-smooth hover:-translate-y-1"
      target={opensInNewTab ? "_blank" : undefined}
      rel={opensInNewTab ? "noopener noreferrer" : undefined}
    >
      {card}
    </a>
  );
}
