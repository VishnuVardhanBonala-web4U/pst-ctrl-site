type TapHintProps = {
  /** Short instruction, for example "Tap to call". Comes from the translation files. */
  label: string;
  className?: string;
};

/**
 * Small gold pill with a pulsing dot, shown next to a phone number or button.
 * It tells visitors that the number can be tapped to start the call or chat directly.
 */
export default function TapHint({ label, className = "" }: TapHintProps) {
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full bg-accent-400 px-2.5 py-0.5 text-[11px] font-bold leading-snug text-brand-950 ${className}`}
    >
      <span className="animate-pulse-gold h-2 w-2 shrink-0 rounded-full bg-brand-900" aria-hidden="true" />
      {label}
    </span>
  );
}
