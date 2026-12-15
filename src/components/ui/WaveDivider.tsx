type WaveDividerProps = {
  /** Tailwind text colour of the NEXT section's background, e.g. "text-white". */
  colorClassName?: string;
};

/** Curvy edge at the bottom of a banner, so it flows into the next section instead of ending in a straight line. */
export default function WaveDivider({ colorClassName = "text-white" }: WaveDividerProps) {
  return (
    <svg
      viewBox="0 0 1440 80"
      preserveAspectRatio="none"
      aria-hidden="true"
      className={`absolute inset-x-0 bottom-[-1px] block h-8 w-full sm:h-14 ${colorClassName}`}
    >
      <path
        fill="currentColor"
        d="M0,48 C240,96 480,0 720,32 C960,64 1200,96 1440,40 L1440,80 L0,80 Z"
      />
    </svg>
  );
}
