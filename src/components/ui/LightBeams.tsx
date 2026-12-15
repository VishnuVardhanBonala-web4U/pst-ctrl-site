type Sparkle = {
  leftPercent: number;
  topPercent: number;
  delayInSeconds: number;
};

// Fixed positions (not random), so the server and the browser draw the same thing.
const SPARKLES: Sparkle[] = [
  { leftPercent: 12, topPercent: 20, delayInSeconds: 0 },
  { leftPercent: 28, topPercent: 62, delayInSeconds: 1.2 },
  { leftPercent: 46, topPercent: 14, delayInSeconds: 2.1 },
  { leftPercent: 63, topPercent: 70, delayInSeconds: 0.6 },
  { leftPercent: 78, topPercent: 26, delayInSeconds: 1.8 },
  { leftPercent: 90, topPercent: 58, delayInSeconds: 2.6 },
];

/** Sweeping stripes of light and twinkling gold stars behind the banner text. Pure decoration. */
export default function LightBeams() {
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
      <div className="animate-light-beam absolute -top-10 bottom-0 left-0 w-40 bg-linear-to-r from-transparent via-white/15 to-transparent sm:w-64" />
      <div className="animate-light-beam absolute -top-10 bottom-0 left-0 w-20 bg-linear-to-r from-transparent via-white/10 to-transparent [animation-delay:-5s] sm:w-32" />
      {SPARKLES.map((sparkle) => (
        <span
          key={sparkle.leftPercent}
          className="animate-twinkle absolute h-1.5 w-1.5 rounded-full bg-accent-300 shadow-[0_0_10px_3px_rgb(252_211_77/0.6)]"
          style={{
            left: `${sparkle.leftPercent}%`,
            top: `${sparkle.topPercent}%`,
            animationDelay: `${sparkle.delayInSeconds}s`,
          }}
        />
      ))}
    </div>
  );
}
