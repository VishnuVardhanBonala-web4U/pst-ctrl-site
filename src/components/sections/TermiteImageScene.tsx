import type { CSSProperties } from "react";
import Image from "next/image";

type TermiteImageSceneProps = {
  /** Short description of the picture for screen readers. */
  description: string;
};

/** Size of the picture file. The animation below is drawn on the same grid, so everything stays in place at every screen size. */
const IMAGE_WIDTH = 1152;
const IMAGE_HEIGHT = 864;

/** One termite: where it starts and how far it walks (dx, dy) before the blue medicine barrier stops it. */
type TermiteWalk = { startX: number; startY: number; dx: number; dy: number };

// Termites walk on the cut-open soil, from the outer edges towards the blue barrier around the pipes.
const WALKS_FROM_LEFT: TermiteWalk[] = [
  { startX: 120, startY: 470, dx: 170, dy: 56 },
  { startX: 150, startY: 505, dx: 140, dy: 46 },
  { startX: 125, startY: 540, dx: 165, dy: 54 },
  { startX: 170, startY: 488, dx: 120, dy: 39 },
  { startX: 140, startY: 560, dx: 150, dy: 49 },
];

const WALKS_FROM_RIGHT: TermiteWalk[] = [
  { startX: 1035, startY: 455, dx: -130, dy: 60 },
  { startX: 1010, startY: 490, dx: -105, dy: 53 },
  { startX: 1040, startY: 525, dx: -135, dy: 60 },
  { startX: 985, startY: 470, dx: -80, dy: 37 },
  { startX: 1025, startY: 560, dx: -120, dy: 55 },
];

const ALL_WALKS = [...WALKS_FROM_LEFT, ...WALKS_FROM_RIGHT];

/** The medicine path inside the white pipe: from the far end, around the corners, to the pipe that comes up by the wall. */
const PIPE_PATH = "M355 527 L475 575 L690 620 L835 527 L800 495 L797 425";

const TERMITE_CYCLE_SECONDS = 9;

type WalkStyle = CSSProperties & Record<"--dx" | "--dy" | "--walk-delay", string>;

function TermiteWalker({ walk, walkNumber }: { walk: TermiteWalk; walkNumber: number }) {
  // Face the way the termite is walking.
  const headingAngle = (Math.atan2(walk.dy, walk.dx) * 180) / Math.PI;
  // Negative delays make every termite start at a different point of its walk, so they do not move together.
  const walkStyle: WalkStyle = {
    "--dx": `${walk.dx}px`,
    "--dy": `${walk.dy}px`,
    "--walk-delay": `-${((walkNumber * 1.3) % TERMITE_CYCLE_SECONDS).toFixed(1)}s`,
  };

  return (
    <g transform={`translate(${walk.startX} ${walk.startY})`}>
      <g className="termite-walker" style={walkStyle}>
        <g transform={`rotate(${headingAngle.toFixed(0)})`}>
          <ellipse rx={10} ry={6} className="termite-body" stroke="#5b3a14" strokeWidth={1.2} />
          <circle cx={10} r={4.5} className="termite-body" stroke="#5b3a14" strokeWidth={1.2} />
          <path d="M13 -3 L20 -8 M13 3 L20 8" stroke="#5b3a14" strokeWidth={1.2} strokeLinecap="round" />
        </g>
        {/* Red cross: shown once the termite has been stopped by the barrier. */}
        <path
          className="termite-cross"
          d="M-7 -18 L7 -8 M7 -18 L-7 -8"
          stroke="#b91c1c"
          strokeWidth={3}
          strokeLinecap="round"
        />
      </g>
    </g>
  );
}

/**
 * Our own 3D picture of a house with termite pipes (public/images/termite-3d-house.jpg) with live animation on top:
 * termites walk through the soil and are stopped at the blue medicine barrier, and medicine flows through the pipe.
 * The animation styles are in globals.css. Visitors who prefer less motion see the stopped termites without movement.
 */
export default function TermiteImageScene({ description }: TermiteImageSceneProps) {
  return (
    <div className="relative overflow-hidden rounded-3xl bg-white shadow-lift ring-1 ring-brand-900/10">
      <Image
        src="/images/termite-3d-house.jpg"
        alt={description}
        width={IMAGE_WIDTH}
        height={IMAGE_HEIGHT}
        sizes="(min-width: 896px) 896px, 100vw"
        className="block h-auto w-full"
        priority={false}
      />
      <svg
        viewBox={`0 0 ${IMAGE_WIDTH} ${IMAGE_HEIGHT}`}
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 h-full w-full"
      >
        <path
          d={PIPE_PATH}
          fill="none"
          stroke="#7dd3fc"
          strokeWidth={5}
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeOpacity={0.9}
          strokeDasharray="10 16"
          className="termite-pipe-flow"
        />
        {ALL_WALKS.map((walk, walkNumber) => (
          <TermiteWalker key={`${walk.startX}-${walk.startY}`} walk={walk} walkNumber={walkNumber} />
        ))}
      </svg>
    </div>
  );
}
