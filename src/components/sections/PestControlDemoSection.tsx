import type { CSSProperties } from "react";
import Card from "@/components/ui/Card";
import Container from "@/components/ui/Container";
import SectionHeading from "@/components/ui/SectionHeading";
import { getTranslations } from "@/translations/get-translations";

type BugSpot = {
  /** Where the bug stops, inside the picture (800 wide, 300 tall). */
  x: number;
  y: number;
  /** 1 is normal size. Bugs nearer to the viewer (lower down) are a bit bigger. */
  size: number;
  /** How far to the right the bug starts, in picture units. */
  startDistance: number;
};

type PuffSpot = {
  radius: number;
  /** How far the mist travels to the right and down, in picture units. */
  reach: number;
  fall: number;
  delayInSeconds: number;
};

// Fixed lists (not random), so the server and the browser draw the same thing.
// The picture is 800 wide and 440 tall. The floor of the room is at y 243. Everything below that is soil.
// Cockroaches walk in along the floor from the right wall of the room (x 456).
const BUG_SPOTS: BugSpot[] = [
  { x: 290, y: 232, size: 1, startDistance: 160 },
  { x: 335, y: 228, size: 0.9, startDistance: 110 },
  { x: 385, y: 233, size: 1.1, startDistance: 65 },
  { x: 425, y: 229, size: 0.95, startDistance: 25 },
];

// Termites crawl through the soil towards the house and stop at the protected soil (it ends at x 550).
const TERMITE_SPOTS: BugSpot[] = [
  { x: 578, y: 280, size: 0.9, startDistance: 205 },
  { x: 578, y: 320, size: 0.9, startDistance: 215 },
  { x: 578, y: 368, size: 0.9, startDistance: 195 },
];

const PUFF_SPOTS: PuffSpot[] = [
  { radius: 6, reach: 60, fall: 14, delayInSeconds: 0 },
  { radius: 8, reach: 90, fall: 30, delayInSeconds: 0.15 },
  { radius: 5, reach: 75, fall: 50, delayInSeconds: 0.3 },
  { radius: 9, reach: 100, fall: 24, delayInSeconds: 0.45 },
  { radius: 7, reach: 85, fall: 58, delayInSeconds: 0.6 },
  { radius: 8, reach: 95, fall: 40, delayInSeconds: 0.75 },
];

// Where the spray leaves the nozzle.
const NOZZLE_X = 352;
const NOZZLE_Y = 176;

// Pipes under the floor: two long rows joined to the injection point, and three cross pipes.
const INJECTION_POINT_X = 520;
const FLOOR_Y = 243;
const PIPE_PATHS = [
  `M70 296 H${INJECTION_POINT_X} V${FLOOR_Y}`,
  `M70 340 H${INJECTION_POINT_X}`,
  "M170 296 V340",
  "M290 296 V340",
  "M410 296 V340",
];

// Hose lying on the ground, from the medicine drum to the injection point.
const HOSE_PATH = `M706 230 C696 241 680 241 660 241 L548 241 Q534 241 531 232`;

type MarkerSpot = { number: number; x: number; y: number };

// Where the numbered circles sit. They match the numbered step cards under the picture.
const MARKER_SPOTS: MarkerSpot[] = [
  { number: 1, x: 405, y: 188 },
  { number: 2, x: 300, y: 128 },
  { number: 3, x: 520, y: 196 },
  { number: 4, x: 602, y: 44 },
];

/** One pest (a cockroach seen from the side, facing left). Its movement is in globals.css (demo-bug). */
function Bug({ x, y, size, startDistance }: BugSpot) {
  return (
    <g transform={`translate(${x} ${y}) scale(${size})`}>
      <g className="demo-bug" style={{ "--start": `${startDistance}px` } as CSSProperties}>
        <g className="demo-legs-walk" strokeWidth="2" strokeLinecap="round" fill="none">
          <g className="stroke-orange-950">
            <path d="M-8 -6 L-13 -14 M0 -7 L-2 -16 M8 -6 L11 -14" />
            <path d="M-8 6 L-13 14 M0 7 L-2 16 M8 6 L11 14" />
          </g>
        </g>
        <g className="demo-legs-dead" strokeWidth="2" strokeLinecap="round" fill="none">
          <g className="stroke-orange-950">
            <path d="M-8 -6 L-6 -15 M0 -7 L4 -14 M8 -6 L14 -11" />
            <path d="M-8 6 L-12 13 M0 7 L-5 15 M8 6 L12 12" />
          </g>
        </g>
        <path d="M-20 -3 Q-30 -12 -37 -9 M-20 3 Q-30 12 -37 9" className="stroke-orange-950" strokeWidth="1.5" fill="none" />
        <ellipse cx="0" cy="0" rx="16" ry="9" className="fill-orange-900" />
        <ellipse cx="2" cy="0" rx="10" ry="5" className="fill-orange-700" />
        <circle cx="-16" cy="0" r="6" className="fill-orange-950" />
      </g>
    </g>
  );
}

/** A technician in the green uniform, without any tools: legs and shoes, body with a bright stripe, head with cap and mask. Faces right. */
function Worker() {
  return (
    <g>
      {/* legs and shoes */}
      <rect x="172" y="185" width="22" height="55" rx="8" className="fill-slate-700" />
      <rect x="200" y="185" width="22" height="55" rx="8" className="fill-slate-700" />
      <rect x="166" y="232" width="34" height="11" rx="5" className="fill-zinc-800" />
      <rect x="198" y="232" width="34" height="11" rx="5" className="fill-zinc-800" />

      {/* body with a bright stripe */}
      <rect x="160" y="105" width="70" height="95" rx="18" className="fill-brand-600" />
      <rect x="160" y="152" width="70" height="8" className="fill-accent-300" />

      {/* head, cap and mask */}
      <circle cx="195" cy="80" r="22" fill="#f2c29b" />
      <path d="M172 78 a23 23 0 0 1 46 0 z" className="fill-brand-800" />
      <rect x="196" y="71" width="30" height="7" rx="3" className="fill-brand-800" />
      <path d="M198 86 h22 a2 2 0 0 1 2 2 v4 a8 8 0 0 1 -8 8 h-14 z" className="fill-white" />
      <circle cx="209" cy="81" r="2.6" className="fill-zinc-900" />
    </g>
  );
}

/** Technician 1 (left, inside the room): yellow spray tank on the back and a hose to the spray wand. His arm moves in globals.css (demo-arm). */
function Technician() {
  return (
    <g>
      {/* spray tank on the back (behind the body) */}
      <rect x="128" y="112" width="36" height="80" rx="10" className="fill-accent-400" />
      <rect x="136" y="99" width="20" height="15" rx="4" className="fill-zinc-700" />
      <rect x="134" y="124" width="6" height="56" rx="3" className="fill-white/40" />

      <Worker />

      {/* hose from the tank to the shoulder (does not move) */}
      <path d="M146 112 C120 60 190 58 214 114" fill="none" strokeWidth="4" strokeLinecap="round" className="stroke-zinc-700" />

      {/* arm, hose end, wand and nozzle (moves while spraying) */}
      <g className="demo-arm">
        <path d="M214 114 C232 122 252 138 268 150" fill="none" strokeWidth="4" strokeLinecap="round" className="stroke-zinc-700" />
        <line x1="215" y1="125" x2="268" y2="152" strokeWidth="16" strokeLinecap="round" className="stroke-brand-600" />
        <circle cx="271" cy="153" r="8" className="fill-zinc-800" />
        <line x1="271" y1="153" x2="334" y2="171" strokeWidth="6" strokeLinecap="round" className="stroke-zinc-500" />
        <path d="M332 165 L352 176 L332 180 Z" className="fill-zinc-800" />
      </g>
    </g>
  );
}

/** Spray mist: a soft cone plus puffs that fly out of the nozzle. */
function SprayMist() {
  return (
    <g>
      <path d={`M${NOZZLE_X} ${NOZZLE_Y} L450 200 L450 ${FLOOR_Y} Z`} className="demo-cone fill-sky-200" />
      {PUFF_SPOTS.map((puff) => (
        <circle
          key={puff.delayInSeconds}
          cx={NOZZLE_X + 4}
          cy={NOZZLE_Y}
          r={puff.radius}
          className="demo-puff fill-sky-100 stroke-sky-300"
          strokeWidth="1.5"
          style={
            {
              "--reach": `${puff.reach}px`,
              "--fall": `${puff.fall}px`,
              animationDelay: `${puff.delayInSeconds}s`,
            } as CSSProperties
          }
        />
      ))}
    </g>
  );
}

/** A termite seen from the side, facing left. It crawls through the soil and stops at the protected soil (same movement as the cockroaches: demo-bug). */
function Termite({ x, y, size, startDistance }: BugSpot) {
  return (
    <g transform={`translate(${x} ${y}) scale(${size})`}>
      <g className="demo-bug" style={{ "--start": `${startDistance}px` } as CSSProperties}>
        <g className="demo-legs-walk" strokeWidth="1.8" strokeLinecap="round" fill="none">
          <g className="stroke-amber-200">
            <path d="M-8 -4 L-12 -11 M0 -5 L-1 -12 M8 -4 L11 -10" />
            <path d="M-8 4 L-12 11 M0 5 L-1 12 M8 4 L11 10" />
          </g>
        </g>
        <g className="demo-legs-dead" strokeWidth="1.8" strokeLinecap="round" fill="none">
          <g className="stroke-amber-200">
            <path d="M-8 -4 L-6 -12 M0 -5 L4 -11 M8 -4 L13 -8" />
            <path d="M-8 4 L-12 10 M0 5 L-5 12 M8 4 L12 9" />
          </g>
        </g>
        <ellipse cx="10" cy="0" rx="12" ry="7" className="fill-amber-100 stroke-amber-300" strokeWidth="1" />
        <ellipse cx="-6" cy="0" rx="7" ry="5.5" className="fill-amber-100 stroke-amber-300" strokeWidth="1" />
        <circle cx="-16" cy="0" r="5" className="fill-amber-900" />
        <path d="M-19 -4 Q-24 -9 -28 -7 M-19 4 Q-24 9 -28 7" className="stroke-amber-200" strokeWidth="1.2" fill="none" />
      </g>
    </g>
  );
}

/** Technician 2 (right, outside the house): works the hand pump on the medicine drum. The pumping arm moves in globals.css (demo-pump). */
function PumpOperator() {
  return (
    <g>
      {/* hose lying on the ground, from the drum to the injection point. Drawn first so the technician stands in front of it. */}
      <path d={HOSE_PATH} fill="none" strokeWidth="8" strokeLinecap="round" className="stroke-zinc-700" />
      <path d={HOSE_PATH} fill="none" strokeWidth="3" strokeLinecap="round" className="demo-flow stroke-sky-300" />

      {/* medicine drum with a label, a pressure gauge and the pump head */}
      <rect x="706" y="150" width="66" height="93" rx="10" className="fill-blue-600" />
      <rect x="714" y="160" width="7" height="70" rx="3" className="fill-white/30" />
      <rect x="706" y="185" width="66" height="28" className="fill-white/90" />
      <path d="M739 188 C739 188 731 198 731 203 a8 8 0 0 0 16 0 C747 198 739 188 739 188 Z" className="fill-blue-500" />
      <rect x="726" y="145" width="24" height="10" rx="3" className="fill-zinc-700" />
      <circle cx="760" cy="166" r="8" className="fill-white stroke-zinc-700" strokeWidth="2" />
      <path d="M760 166 L764 160" className="stroke-red-500" strokeWidth="2" strokeLinecap="round" />

      {/* the technician (same person as technician 1, moved to the right) */}
      <g transform="translate(440 0)">
        <Worker />
      </g>

      {/* pumping arm: arm, hand, pump rod and handle go up and down together */}
      <g className="demo-pump">
        <line x1="650" y1="126" x2="708" y2="131" strokeWidth="14" strokeLinecap="round" className="stroke-brand-600" />
        <line x1="738" y1="130" x2="738" y2="148" strokeWidth="6" strokeLinecap="round" className="stroke-zinc-500" />
        <rect x="702" y="125" width="58" height="8" rx="4" className="fill-zinc-700" />
        <circle cx="712" cy="131" r="7.5" fill="#f2c29b" />
      </g>
    </g>
  );
}

/** The termite pipe system under the floor: black pipes with medicine moving inside, the injection point outside the house, and the protected soil. */
function TermitePipeSystem() {
  return (
    <g>
      {/* protected soil: the medicine spreads out of the pipes into the soil (appears while the pump works) */}
      <g className="demo-barrier">
        <rect x="40" y="268" width="510" height="126" rx="18" className="fill-sky-300/35 stroke-sky-200" strokeWidth="2" strokeDasharray="8 6" />
        <g className="fill-sky-200">
          <circle cx="120" cy="318" r="3" />
          <circle cx="230" cy="372" r="3" />
          <circle cx="350" cy="318" r="3" />
          <circle cx="470" cy="372" r="3" />
          <circle cx="535" cy="312" r="3" />
        </g>
      </g>

      {/* pipes: black tube with moving medicine inside */}
      <g fill="none" strokeLinecap="round" strokeLinejoin="round">
        {PIPE_PATHS.map((pipePath) => (
          <g key={pipePath}>
            <path d={pipePath} strokeWidth="9" className="stroke-zinc-800" />
            <path d={pipePath} strokeWidth="3" className="demo-flow stroke-sky-300" />
          </g>
        ))}
      </g>

      {/* injection point where the hose connects */}
      <rect x={INJECTION_POINT_X - 12} y="221" width="24" height="22" rx="4" className="fill-accent-400" />
      <rect x={INJECTION_POINT_X - 17} y="214" width="34" height="9" rx="3" className="fill-zinc-700" />
    </g>
  );
}

/** Gold numbered circle, matching the numbered step cards under the picture. */
function NumberMarker({ number, x, y }: MarkerSpot) {
  return (
    <g transform={`translate(${x} ${y})`}>
      {/* A bit large on purpose: the whole picture shrinks on phones, and the numbers must stay readable. */}
      <circle r="22" className="fill-accent-400 stroke-white" strokeWidth="3" />
      <text textAnchor="middle" dy="9" className="fill-brand-950 text-[26px] font-bold">
        {number}
      </text>
    </g>
  );
}

/** Green tick that pops up once the pests are gone. */
function PestFreeBadge() {
  return (
    <g transform="translate(555 88)">
      <g className="demo-badge">
        <circle r="44" className="fill-brand-500/20" />
        <circle r="32" className="fill-brand-600" />
        <path d="M-14 1 L-4 11 L15 -10" fill="none" stroke="white" strokeWidth="7" strokeLinecap="round" strokeLinejoin="round" />
        <circle cx="-42" cy="-30" r="3.5" className="animate-twinkle fill-accent-300" />
        <circle cx="46" cy="-24" r="3" className="animate-twinkle fill-accent-300 [animation-delay:1s]" />
        <circle cx="40" cy="34" r="3.5" className="animate-twinkle fill-accent-300 [animation-delay:2s]" />
      </g>
    </g>
  );
}

/**
 * Home page block: a cartoon that loops (10 seconds). It shows both of our methods:
 * technician 1 sprays the cockroaches in the room, and technician 2 pumps medicine into the termite pipe system under the floor.
 * The medicine spreads into the soil, termites stop at it, and the house ends up pest-free.
 */
export default async function PestControlDemoSection() {
  const translations = await getTranslations();
  const sectionText = translations.home.demo;

  return (
    <section className="bg-linear-to-b from-white to-brand-50 py-12 sm:py-16">
      <Container>
        <SectionHeading title={sectionText.heading} subtitle={sectionText.subheading} />

        <div
          data-reveal=""
          className="mx-auto max-w-5xl overflow-hidden rounded-3xl border border-white/60 bg-white shadow-lift ring-1 ring-brand-900/5"
        >
          <svg viewBox="0 0 800 440" role="img" aria-label={sectionText.sceneDescription} className="block h-auto w-full">
            {/* sky outside */}
            <rect width="800" height="440" className="fill-sky-50" />

            {/* soil, with lighter specks. The grass strip is only outside the house. */}
            <rect y={FLOOR_Y} width="800" height={440 - FLOOR_Y} className="fill-amber-800" />
            <g className="fill-amber-700">
              <circle cx="40" cy="410" r="6" />
              <circle cx="150" cy="268" r="4" />
              <circle cx="250" cy="418" r="5" />
              <circle cx="380" cy="272" r="5" />
              <circle cx="470" cy="420" r="6" />
              <circle cx="600" cy="405" r="5" />
              <circle cx="690" cy="300" r="6" />
              <circle cx="770" cy="395" r="5" />
              <circle cx="735" cy="270" r="4" />
            </g>
            <rect x="470" y={FLOOR_Y - 3} width="330" height="7" rx="3" className="fill-emerald-500" />

            {/* house seen from the side: roof, walls, window and the concrete floor */}
            <rect x="34" y="22" width="422" height={FLOOR_Y - 22} className="fill-brand-50" />
            <rect x="6" y="4" width="478" height="18" rx="5" className="fill-brand-700" />
            <rect x="20" y="22" width="14" height={FLOOR_Y - 22} className="fill-zinc-300" />
            <rect x="456" y="22" width="14" height={FLOOR_Y - 22} className="fill-zinc-300" />
            <rect x="252" y="48" width="96" height="84" rx="6" className="fill-sky-100 stroke-brand-200" strokeWidth="6" />
            <line x1="300" y1="48" x2="300" y2="132" className="stroke-brand-200" strokeWidth="4" />
            <rect x="14" y={FLOOR_Y} width="462" height="22" rx="3" className="fill-zinc-400" />

            <TermitePipeSystem />

            {/* termites in the soil, outside the protected soil */}
            {TERMITE_SPOTS.map((termiteSpot) => (
              <Termite key={termiteSpot.y} {...termiteSpot} />
            ))}

            <PumpOperator />
            <Technician />
            <SprayMist />
            {BUG_SPOTS.map((bugSpot) => (
              <Bug key={bugSpot.x} {...bugSpot} />
            ))}
            <PestFreeBadge />

            {MARKER_SPOTS.map((markerSpot) => (
              <NumberMarker key={markerSpot.number} {...markerSpot} />
            ))}
          </svg>
        </div>

        <ol className="mx-auto mt-6 grid max-w-5xl gap-3 sm:grid-cols-2 sm:gap-5 lg:grid-cols-4">
          {sectionText.steps.map((step, stepNumber) => (
            <li key={step.title}>
              <Card className="flex h-full items-start gap-3 p-4">
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-linear-to-br from-accent-300 to-accent-500 font-bold text-brand-950 shadow-md">
                  {stepNumber + 1}
                </span>
                <div>
                  <h3 className="font-semibold text-zinc-900">{step.title}</h3>
                  <p className="mt-1 text-sm text-zinc-600">{step.description}</p>
                </div>
              </Card>
            </li>
          ))}
        </ol>
      </Container>
    </section>
  );
}
