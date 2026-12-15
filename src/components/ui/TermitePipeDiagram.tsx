import SectionHeading from "@/components/ui/SectionHeading";

type TermitePipeDiagramProps = {
  heading: string;
  intro: string;
  /** Four short names for the numbered parts of the drawing, in number order. */
  legend: string[];
};

type Marker = {
  number: number;
  x: number;
  y: number;
};

// Where the numbered circles sit on the drawing (800 wide, 360 tall).
const MARKERS: Marker[] = [
  { number: 1, x: 200, y: 140 },
  { number: 2, x: 310, y: 195 },
  { number: 3, x: 664, y: 92 },
  { number: 4, x: 112, y: 244 },
];

// Pipes under the floor: two long rows joined to the injection point on the right, and three cross pipes.
const MAIN_PIPE_PATHS = ["M130 176 H664 V152", "M130 214 H664 V176"];
const CROSS_PIPE_PATHS = ["M250 176 V214", "M370 176 V214", "M490 176 V214"];

function NumberMarker({ number, x, y }: Marker) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <circle r="15" className="fill-accent-400 stroke-white" strokeWidth="3" />
      <text textAnchor="middle" dy="5" className="fill-brand-950 text-[16px] font-bold">
        {number}
      </text>
    </g>
  );
}

/** A termite seen from above, walking to the right. Walking is in globals.css (termite-walk). */
function Termite({ x, y, delayInSeconds }: { x: number; y: number; delayInSeconds: number }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <g className="termite-walk" style={{ animationDelay: `${delayInSeconds}s` }}>
        <ellipse cx="-9" cy="0" rx="9" ry="5.5" className="fill-amber-100 stroke-amber-300" strokeWidth="1" />
        <ellipse cx="6" cy="0" rx="7" ry="5" className="fill-amber-100 stroke-amber-300" strokeWidth="1" />
        <circle cx="16" cy="0" r="4.5" className="fill-amber-900" />
        <path d="M-12 -5 L-16 -11 M-4 -5 L-6 -11 M4 -5 L5 -11 M-12 5 L-16 11 M-4 5 L-6 11 M4 5 L5 11" className="stroke-amber-200" strokeWidth="1.5" strokeLinecap="round" fill="none" />
      </g>
    </g>
  );
}

/** Drawing of a house floor from the side, with the pipe grid under it, the injection point and the protected soil. */
export default function TermitePipeDiagram({ heading, intro, legend }: TermitePipeDiagramProps) {
  return (
    <div className="mt-12">
      <SectionHeading title={heading} subtitle={intro} />

      <div
        data-reveal=""
        className="mx-auto max-w-4xl overflow-hidden rounded-3xl border border-white/60 bg-white shadow-lift ring-1 ring-brand-900/5"
      >
        <svg viewBox="0 0 800 360" role="img" aria-label={heading} className="block h-auto w-full">
          {/* sky */}
          <rect width="800" height="360" className="fill-sky-50" />

          {/* soil, with lighter specks */}
          <rect y="152" width="800" height="208" className="fill-amber-800" />
          <g className="fill-amber-700">
            <circle cx="40" cy="190" r="5" />
            <circle cx="90" cy="330" r="6" />
            <circle cx="180" cy="290" r="4" />
            <circle cx="300" cy="320" r="6" />
            <circle cx="420" cy="285" r="5" />
            <circle cx="540" cy="325" r="5" />
            <circle cx="650" cy="290" r="6" />
            <circle cx="760" cy="200" r="5" />
            <circle cx="740" cy="320" r="4" />
          </g>

          {/* protected soil around the pipes */}
          <rect x="98" y="152" width="560" height="100" rx="18" className="fill-brand-400/30 stroke-brand-300" strokeWidth="2" strokeDasharray="8 6" />

          {/* house: roof, walls and floor slab */}
          <polygon points="94,62 370,8 646,62" className="fill-brand-700" />
          <rect x="124" y="62" width="492" height="66" className="fill-white/80" />
          <rect x="110" y="62" width="14" height="66" className="fill-zinc-300" />
          <rect x="616" y="62" width="14" height="66" className="fill-zinc-300" />
          <rect x="110" y="128" width="520" height="24" rx="3" className="fill-zinc-400" />

          {/* pipes: black tube with moving medicine inside */}
          <g fill="none" strokeLinecap="round" strokeLinejoin="round">
            {[...MAIN_PIPE_PATHS, ...CROSS_PIPE_PATHS].map((pipePath) => (
              <g key={pipePath}>
                <path d={pipePath} strokeWidth="9" className="stroke-zinc-800" />
                <path d={pipePath} strokeWidth="3" className="pipe-flow stroke-sky-300" />
              </g>
            ))}
          </g>

          {/* injection point outside the house */}
          <rect x="650" y="122" width="28" height="30" rx="5" className="fill-accent-400" />
          <rect x="645" y="115" width="38" height="9" rx="3" className="fill-zinc-700" />

          {/* termites trying to reach the house, stopped by the protected soil */}
          <Termite x={24} y={175} delayInSeconds={0} />
          <Termite x={24} y={240} delayInSeconds={1.5} />
          <g className="stroke-red-500" strokeWidth="5" strokeLinecap="round">
            <path d="M80 200 L96 216 M96 200 L80 216" />
          </g>

          {MARKERS.map((marker) => (
            <NumberMarker key={marker.number} {...marker} />
          ))}
        </svg>
      </div>

      <ol className="mx-auto mt-6 grid max-w-4xl gap-3 sm:grid-cols-2">
        {legend.map((legendText, legendNumber) => (
          <li key={legendText} className="flex items-center gap-3 rounded-2xl bg-white/80 p-3 shadow-soft ring-1 ring-brand-900/5">
            <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-accent-400 font-bold text-brand-950">
              {legendNumber + 1}
            </span>
            <span className="text-zinc-700">{legendText}</span>
          </li>
        ))}
      </ol>
    </div>
  );
}
