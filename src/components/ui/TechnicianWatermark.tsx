type TechnicianWatermarkProps = {
  /** Size and colour, e.g. "h-32 w-24 text-brand-700/10". The picture takes the text colour. */
  className?: string;
};

/**
 * Our own simple drawing of a pest control technician with a spray tank on the back, spraying.
 * Meant as a faint picture behind other content. It is only decoration, so screen readers skip it.
 */
export default function TechnicianWatermark({ className = "" }: TechnicianWatermarkProps) {
  return (
    <svg viewBox="0 0 120 140" fill="currentColor" aria-hidden="true" className={className}>
      {/* Cap and head */}
      <path d="M36 20a14 14 0 0 1 28 0z" />
      <rect x="34" y="19" width="38" height="4" rx="2" />
      <circle cx="50" cy="29" r="11" />
      {/* Spray tank on the back */}
      <rect x="18" y="42" width="17" height="36" rx="7" />
      {/* Body */}
      <rect x="32" y="42" width="36" height="46" rx="11" />
      {/* Arm and spray wand */}
      <path d="M62 52 86 68" stroke="currentColor" strokeWidth="9" strokeLinecap="round" fill="none" />
      <path d="M86 68 104 60" stroke="currentColor" strokeWidth="4" strokeLinecap="round" fill="none" />
      {/* Spray mist */}
      <circle cx="108" cy="56" r="4" />
      <circle cx="115" cy="63" r="3" />
      <circle cx="111" cy="70" r="2.5" />
      {/* Legs and boots */}
      <rect x="35" y="86" width="13" height="40" rx="6" />
      <rect x="53" y="86" width="13" height="40" rx="6" />
      <rect x="31" y="122" width="19" height="10" rx="5" />
      <rect x="51" y="122" width="19" height="10" rx="5" />
    </svg>
  );
}
