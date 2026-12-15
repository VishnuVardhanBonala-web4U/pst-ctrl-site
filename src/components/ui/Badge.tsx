import type { ReactNode } from "react";

type BadgeTone = "green" | "gray" | "amber";

type BadgeProps = {
  children: ReactNode;
  tone?: BadgeTone;
};

const toneClassNames: Record<BadgeTone, string> = {
  green: "bg-brand-100 text-brand-800",
  gray: "bg-zinc-100 text-zinc-700",
  amber: "bg-amber-100 text-amber-800",
};

/** Small rounded label, like "Most Popular" or "Eco-friendly". */
export default function Badge({ children, tone = "green" }: BadgeProps) {
  return (
    <span className={`inline-block rounded-full px-3 py-1 text-xs font-semibold ${toneClassNames[tone]}`}>
      {children}
    </span>
  );
}
