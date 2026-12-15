type Bubble = {
  /** Distance from the left edge, in percent. */
  leftPercent: number;
  sizeInPixels: number;
  delayInSeconds: number;
  durationInSeconds: number;
};

// Fixed list (not random), so the server and the browser draw the same thing.
const BUBBLES: Bubble[] = [
  { leftPercent: 4, sizeInPixels: 14, delayInSeconds: 0, durationInSeconds: 9 },
  { leftPercent: 10, sizeInPixels: 26, delayInSeconds: 3, durationInSeconds: 12 },
  { leftPercent: 17, sizeInPixels: 9, delayInSeconds: 6, durationInSeconds: 8 },
  { leftPercent: 24, sizeInPixels: 18, delayInSeconds: 1, durationInSeconds: 10 },
  { leftPercent: 31, sizeInPixels: 32, delayInSeconds: 7, durationInSeconds: 14 },
  { leftPercent: 38, sizeInPixels: 11, delayInSeconds: 4, durationInSeconds: 9 },
  { leftPercent: 45, sizeInPixels: 20, delayInSeconds: 9, durationInSeconds: 11 },
  { leftPercent: 52, sizeInPixels: 12, delayInSeconds: 2, durationInSeconds: 8 },
  { leftPercent: 59, sizeInPixels: 28, delayInSeconds: 5, durationInSeconds: 13 },
  { leftPercent: 66, sizeInPixels: 10, delayInSeconds: 8, durationInSeconds: 9 },
  { leftPercent: 72, sizeInPixels: 22, delayInSeconds: 0, durationInSeconds: 12 },
  { leftPercent: 79, sizeInPixels: 15, delayInSeconds: 6, durationInSeconds: 10 },
  { leftPercent: 85, sizeInPixels: 30, delayInSeconds: 3, durationInSeconds: 14 },
  { leftPercent: 91, sizeInPixels: 12, delayInSeconds: 10, durationInSeconds: 9 },
  { leftPercent: 96, sizeInPixels: 19, delayInSeconds: 2, durationInSeconds: 11 },
];

/** Soft bubbles rising from the bottom of a banner. Pure decoration. */
export default function FloatingBubbles() {
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
      {BUBBLES.map((bubble) => (
        <span
          key={bubble.leftPercent}
          className="animate-bubble-rise absolute bottom-4 rounded-full border border-white/50 bg-white/20 opacity-0 shadow-[inset_0_0_8px_rgb(255_255_255/0.35)]"
          style={{
            left: `${bubble.leftPercent}%`,
            width: bubble.sizeInPixels,
            height: bubble.sizeInPixels,
            animationDelay: `${bubble.delayInSeconds}s`,
            animationDuration: `${bubble.durationInSeconds}s`,
          }}
        />
      ))}
    </div>
  );
}
