type WaveLayer = {
  /** Tailwind classes for the colour (see-through for the back layers). */
  colourClassName: string;
  /** Which speed to use. Different speeds make the waves look deep. */
  animationClassName: string;
  /** How tall this wave is, compared to the tallest one. Different heights make the layers overlap nicely. */
  heightPercent: number;
};

type AnimatedWavesProps = {
  /** Tailwind text colour of the NEXT section's background, e.g. "text-white". */
  colorClassName?: string;
};

// The pattern repeats every 1440 units, and the picture is 2880 wide, so it can loop forever.
const WAVE_PATH =
  "M0,50 C240,100 480,0 720,50 C960,100 1200,0 1440,50 C1680,100 1920,0 2160,50 C2400,100 2640,0 2880,50 L2880,100 L0,100 Z";

// Back to front. The last one (front) is drawn in the next section's colour.
const BACK_LAYERS: WaveLayer[] = [
  { colourClassName: "text-accent-300/25", animationClassName: "animate-wave-slow", heightPercent: 100 },
  { colourClassName: "text-white/25", animationClassName: "animate-wave-medium", heightPercent: 85 },
  { colourClassName: "text-white/50", animationClassName: "animate-wave-fast", heightPercent: 70 },
];

const WAVE_HEIGHT_CLASS_NAME = "h-20 sm:h-36";

function WaveStrip({ colourClassName, animationClassName, heightPercent }: WaveLayer) {
  return (
    <div className="absolute inset-x-0 bottom-0 overflow-hidden" style={{ height: `${heightPercent}%` }}>
      <svg
        viewBox="0 0 2880 100"
        preserveAspectRatio="none"
        className={`block h-full w-[200%] max-w-none ${colourClassName} ${animationClassName}`}
      >
        <path fill="currentColor" d={WAVE_PATH} />
      </svg>
    </div>
  );
}

/** Moving waves at the bottom of a banner. The front wave uses the next section's colour, so the banner flows into it. */
export default function AnimatedWaves({ colorClassName = "text-white" }: AnimatedWavesProps) {
  return (
    <div aria-hidden="true" className={`pointer-events-none absolute inset-x-0 bottom-[-1px] ${WAVE_HEIGHT_CLASS_NAME}`}>
      {BACK_LAYERS.map((layer) => (
        <WaveStrip key={layer.animationClassName} {...layer} />
      ))}
      <WaveStrip colourClassName={colorClassName} animationClassName="animate-wave-front" heightPercent={50} />
    </div>
  );
}
