type SectionHeadingProps = {
  title: string;
  subtitle?: string;
  alignment?: "center" | "left";
};

/** Big title (with optional small text under it) that starts each block of a page. */
export default function SectionHeading({
  title,
  subtitle,
  alignment = "center",
}: SectionHeadingProps) {
  const alignmentClassName = alignment === "center" ? "mx-auto text-center" : "text-left";

  return (
    <div data-reveal="" className={`mb-8 max-w-2xl sm:mb-10 ${alignmentClassName}`}>
      <h2 className="text-2xl font-bold text-zinc-900 sm:text-3xl">{title}</h2>
      <span
        aria-hidden="true"
        className={`mt-4 block h-1 w-16 rounded-full bg-linear-to-r from-brand-500 to-accent-400 ${alignment === "center" ? "mx-auto" : ""}`}
      />
      {subtitle && <p className="mt-4 text-base text-zinc-600 sm:text-lg">{subtitle}</p>}
    </div>
  );
}
