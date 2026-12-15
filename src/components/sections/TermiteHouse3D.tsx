"use client";

import { useEffect, useRef, useState, type PointerEvent, type ReactNode } from "react";

/** A spot in the 3D world: [x (left-right), y (up-down), z (towards the viewer)]. */
type Point3D = [number, number, number];

type DrawItem = {
  /** Things further away are drawn first, so nearer things cover them. */
  depth: number;
  element: ReactNode;
};

type FaceStyle = {
  fill: string;
  opacity: number;
  stroke?: string;
};

type TermiteHouse3DProps = {
  /** Short description for screen readers. */
  description: string;
};

// ---- Size of the picture and how we look at the scene ----
const VIEW_WIDTH = 800;
const VIEW_HEIGHT = 540;
const CENTER_X = 400;
const CENTER_Y = 280;
const SCALE = 27;
/** How much we look down on the scene, in radians (0 = from the side, 1.57 = from straight above). */
const LOOK_DOWN_ANGLE = 0.5;
const START_TURN = 0.6;
const AUTO_TURN_SPEED = 0.25;
const TURN_PER_DRAGGED_PIXEL = 0.01;

// ---- The scene (all sizes in world units) ----
const SOIL_HALF = 8;
const SOIL_DEPTH = 3.2;
const HOUSE_HALF = 4;
const WALL_TOP = 3.2;
const ROOF_TOP = 5.2;
const ROOF_OVERHANG = 0.4;
const BARRIER_HALF = 4.6;
const BARRIER_TOP = -0.3;
const BARRIER_BOTTOM = -2.9;
const PIPE_DEPTH = -1;
const RISER_X = 4.6;
const RISER_Z = 3;

// ---- Termites ----
const TERMITE_COUNT = 16;
const TERMITE_CYCLE_SECONDS = 9;
/** Part of the cycle spent walking. After that the termite is stopped by the barrier, then fades away. */
const WALKING_SHARE = 0.7;
const FADE_OUT_START = 0.9;
const FADE_IN_END = 0.05;
const TERMITE_START_DISTANCE = 7.6;
const TERMITE_STOP_DISTANCE = BARRIER_HALF + 0.35;
/** Time shown when the visitor prefers less motion: every termite stands still at the barrier. */
const STILL_TIME = TERMITE_CYCLE_SECONDS * 0.8;

const COLORS = {
  grassTop: "#86c06c",
  soilSideA: "#9a6a43",
  soilSideB: "#845836",
  soilBottom: "#5e3f27",
  barrier: "#38bdf8",
  barrierEdge: "#0ea5e9",
  slab: "#cbd5e1",
  wall: "#fbe3bd",
  wallEdge: "#b08a57",
  roof: "#b45309",
  pipe: "#27272a",
  flow: "#7dd3fc",
  drum: "#2563eb",
  liveTermite: "#d9a35a",
  stoppedTermite: "#ef4444",
};

// The pipes under the floor: a loop, a cross in the middle, and a pipe that comes up outside the wall.
const PIPE_SEGMENTS: [Point3D, Point3D][] = [
  [[-3, PIPE_DEPTH, -3], [3, PIPE_DEPTH, -3]],
  [[3, PIPE_DEPTH, -3], [3, PIPE_DEPTH, 3]],
  [[3, PIPE_DEPTH, 3], [-3, PIPE_DEPTH, 3]],
  [[-3, PIPE_DEPTH, 3], [-3, PIPE_DEPTH, -3]],
  [[0, PIPE_DEPTH, -3], [0, PIPE_DEPTH, 3]],
  [[-3, PIPE_DEPTH, 0], [3, PIPE_DEPTH, 0]],
  [[3, PIPE_DEPTH, RISER_Z], [RISER_X, PIPE_DEPTH, RISER_Z]],
  [[RISER_X, PIPE_DEPTH, RISER_Z], [RISER_X, 0.9, RISER_Z]],
  [[RISER_X, 0.9, RISER_Z], [5.4, 0.6, RISER_Z]],
];

type TermiteTrack = {
  start: Point3D;
  end: Point3D;
  /** Where in the cycle this termite starts, so they do not all move together. */
  phase: number;
};

/** Each termite walks in a straight line from the edge of the soil towards the house, from one of the four sides. */
function buildTermiteTracks(): TermiteTrack[] {
  return Array.from({ length: TERMITE_COUNT }, (_, termiteNumber) => {
    const side = termiteNumber % 4;
    const along = (((termiteNumber * 37) % 100) / 100 - 0.5) * 2 * 3.8;
    const height = -0.8 - (((termiteNumber * 53) % 100) / 100) * 1.8;
    const phase = (termiteNumber * 0.173) % 1;

    const startAndEnd: [Point3D, Point3D][] = [
      [[TERMITE_START_DISTANCE, height, along], [TERMITE_STOP_DISTANCE, height, along]],
      [[-TERMITE_START_DISTANCE, height, along], [-TERMITE_STOP_DISTANCE, height, along]],
      [[along, height, TERMITE_START_DISTANCE], [along, height, TERMITE_STOP_DISTANCE]],
      [[along, height, -TERMITE_START_DISTANCE], [along, height, -TERMITE_STOP_DISTANCE]],
    ];

    return { start: startAndEnd[side][0], end: startAndEnd[side][1], phase };
  });
}

const termiteTracks = buildTermiteTracks();

/** Turns a spot in the 3D world into a spot on the screen. "nearness" is used to decide what is drawn first. */
function project([x, y, z]: Point3D, turn: number) {
  const turnedX = x * Math.cos(turn) + z * Math.sin(turn);
  const turnedZ = -x * Math.sin(turn) + z * Math.cos(turn);
  const screenUp = y * Math.cos(LOOK_DOWN_ANGLE) - turnedZ * Math.sin(LOOK_DOWN_ANGLE);
  const nearness = turnedZ * Math.cos(LOOK_DOWN_ANGLE) + y * Math.sin(LOOK_DOWN_ANGLE);

  return { x: CENTER_X + turnedX * SCALE, y: CENTER_Y - screenUp * SCALE, nearness };
}

function mix(from: number, to: number, share: number): number {
  return from + (to - from) * share;
}

/** One flat shape (like a wall or one side of the soil) as a SVG polygon. */
function buildFace(key: string, points: Point3D[], turn: number, style: FaceStyle, depthShift = 0): DrawItem {
  const projectedPoints = points.map((point) => project(point, turn));
  const depth = projectedPoints.reduce((sum, point) => sum + point.nearness, 0) / projectedPoints.length + depthShift;
  const pointsText = projectedPoints.map((point) => `${point.x.toFixed(1)},${point.y.toFixed(1)}`).join(" ");

  return {
    depth,
    element: (
      <polygon
        key={key}
        points={pointsText}
        fill={style.fill}
        fillOpacity={style.opacity}
        stroke={style.stroke ?? "none"}
        strokeOpacity={0.55}
        strokeWidth={1}
        strokeLinejoin="round"
      />
    ),
  };
}

type BoxColors = { top: FaceStyle; sideA: FaceStyle; sideB: FaceStyle; bottom: FaceStyle };

/** A box made of six faces. sideA are the two faces across the x direction, sideB the two across z. */
function buildBox(
  key: string,
  [minX, minY, minZ]: Point3D,
  [maxX, maxY, maxZ]: Point3D,
  turn: number,
  colors: BoxColors,
  depthShift = 0,
): DrawItem[] {
  return [
    buildFace(`${key}-top`, [[minX, maxY, minZ], [maxX, maxY, minZ], [maxX, maxY, maxZ], [minX, maxY, maxZ]], turn, colors.top, depthShift),
    buildFace(`${key}-bottom`, [[minX, minY, minZ], [maxX, minY, minZ], [maxX, minY, maxZ], [minX, minY, maxZ]], turn, colors.bottom, depthShift),
    buildFace(`${key}-right`, [[maxX, minY, minZ], [maxX, minY, maxZ], [maxX, maxY, maxZ], [maxX, maxY, minZ]], turn, colors.sideA, depthShift),
    buildFace(`${key}-left`, [[minX, minY, minZ], [minX, minY, maxZ], [minX, maxY, maxZ], [minX, maxY, minZ]], turn, colors.sideA, depthShift),
    buildFace(`${key}-front`, [[minX, minY, maxZ], [maxX, minY, maxZ], [maxX, maxY, maxZ], [minX, maxY, maxZ]], turn, colors.sideB, depthShift),
    buildFace(`${key}-back`, [[minX, minY, minZ], [maxX, minY, minZ], [maxX, maxY, minZ], [minX, maxY, minZ]], turn, colors.sideB, depthShift),
  ];
}

function buildPipe(key: string, [from, to]: [Point3D, Point3D], turn: number, time: number): DrawItem {
  const start = project(from, turn);
  const end = project(to, turn);
  const lineProps = { x1: start.x, y1: start.y, x2: end.x, y2: end.y, strokeLinecap: "round" as const };

  return {
    depth: (start.nearness + end.nearness) / 2,
    element: (
      <g key={key}>
        <line {...lineProps} stroke={COLORS.pipe} strokeWidth={8} />
        <line {...lineProps} stroke="#ffffff" strokeOpacity={0.35} strokeWidth={2} />
        {/* Medicine flowing through the pipe */}
        <line {...lineProps} stroke={COLORS.flow} strokeWidth={3} strokeDasharray="5 9" strokeDashoffset={-time * 30} />
      </g>
    ),
  };
}

function buildTermite(key: string, track: TermiteTrack, turn: number, time: number): DrawItem | null {
  const cycleShare = (time / TERMITE_CYCLE_SECONDS + track.phase) % 1;
  const walkShare = Math.min(cycleShare / WALKING_SHARE, 1);
  const isBlocked = cycleShare >= WALKING_SHARE;

  let opacity = 1;
  if (cycleShare < FADE_IN_END) opacity = cycleShare / FADE_IN_END;
  if (cycleShare > FADE_OUT_START) opacity = (1 - cycleShare) / (1 - FADE_OUT_START);

  const wiggle = isBlocked ? 0 : Math.sin(time * 9 + track.phase * 20) * 0.08;
  const spot: Point3D = [
    mix(track.start[0], track.end[0], walkShare) + wiggle,
    track.start[1],
    mix(track.start[2], track.end[2], walkShare) + wiggle,
  ];
  const ahead: Point3D = [
    mix(track.start[0], track.end[0], Math.min(walkShare + 0.05, 1)),
    track.start[1],
    mix(track.start[2], track.end[2], Math.min(walkShare + 0.05, 1)),
  ];

  const body = project(spot, turn);
  const front = project(ahead, turn);
  const headingAngle = (Math.atan2(front.y - body.y, front.x - body.x) * 180) / Math.PI;
  const fill = isBlocked ? COLORS.stoppedTermite : COLORS.liveTermite;

  return {
    depth: body.nearness,
    element: (
      <g key={key} opacity={opacity} transform={`translate(${body.x.toFixed(1)} ${body.y.toFixed(1)})`}>
        <g transform={`rotate(${headingAngle.toFixed(0)})`}>
          <ellipse rx={5.5} ry={3.4} fill={fill} stroke="#5b3a14" strokeWidth={0.8} />
          <circle cx={5.5} r={2.6} fill={fill} stroke="#5b3a14" strokeWidth={0.8} />
        </g>
        {isBlocked && (
          <path d="M-4 -9 L4 -3 M4 -9 L-4 -3" stroke="#b91c1c" strokeWidth={1.8} strokeLinecap="round" />
        )}
      </g>
    ),
  };
}

/** Everything in the scene, with the things further away first. */
function buildScene(turn: number, time: number): ReactNode[] {
  const items: DrawItem[] = [];

  // The soil is see-through and always drawn first (behind everything), so the pipes and termites inside stay clear.
  items.push(
    ...buildBox(
      "soil",
      [-SOIL_HALF, -SOIL_DEPTH, -SOIL_HALF],
      [SOIL_HALF, 0, SOIL_HALF],
      turn,
      {
        top: { fill: COLORS.grassTop, opacity: 0.35, stroke: "#4d7c3a" },
        sideA: { fill: COLORS.soilSideA, opacity: 0.55, stroke: "#5e3f27" },
        sideB: { fill: COLORS.soilSideB, opacity: 0.55, stroke: "#5e3f27" },
        bottom: { fill: COLORS.soilBottom, opacity: 0.6 },
      },
      -1000,
    ),
  );

  // The blue protected zone under the house.
  const barrierStyle: FaceStyle = { fill: COLORS.barrier, opacity: 0.22, stroke: COLORS.barrierEdge };
  items.push(
    ...buildBox(
      "barrier",
      [-BARRIER_HALF, BARRIER_BOTTOM, -BARRIER_HALF],
      [BARRIER_HALF, BARRIER_TOP, BARRIER_HALF],
      turn,
      { top: barrierStyle, sideA: barrierStyle, sideB: barrierStyle, bottom: barrierStyle },
    ),
  );

  PIPE_SEGMENTS.forEach((segment, segmentNumber) => items.push(buildPipe(`pipe-${segmentNumber}`, segment, turn, time)));

  termiteTracks.forEach((track, termiteNumber) => {
    const termite = buildTermite(`termite-${termiteNumber}`, track, turn, time);
    if (termite) items.push(termite);
  });

  // Blue drum with the pump, outside the wall, joined to the pipe that comes up from the soil.
  const drumStyle: FaceStyle = { fill: COLORS.drum, opacity: 0.95, stroke: "#1e3a8a" };
  items.push(
    ...buildBox("drum", [5.4, 0, RISER_Z - 0.8], [6.6, 1.3, RISER_Z + 0.8], turn, {
      top: drumStyle,
      sideA: drumStyle,
      sideB: drumStyle,
      bottom: drumStyle,
    }),
  );

  // The house: floor, four see-through walls and a roof. See-through so the pipes below stay visible.
  items.push(
    ...buildBox("floor", [-HOUSE_HALF, 0, -HOUSE_HALF], [HOUSE_HALF, 0.3, HOUSE_HALF], turn, {
      top: { fill: COLORS.slab, opacity: 0.9, stroke: "#64748b" },
      sideA: { fill: COLORS.slab, opacity: 0.9, stroke: "#64748b" },
      sideB: { fill: COLORS.slab, opacity: 0.9, stroke: "#64748b" },
      bottom: { fill: COLORS.slab, opacity: 0.5 },
    }),
  );

  const wallStyle: FaceStyle = { fill: COLORS.wall, opacity: 0.3, stroke: COLORS.wallEdge };
  const h = HOUSE_HALF;
  items.push(
    buildFace("wall-front", [[-h, 0.3, h], [h, 0.3, h], [h, WALL_TOP, h], [-h, WALL_TOP, h]], turn, wallStyle),
    buildFace("wall-back", [[-h, 0.3, -h], [h, 0.3, -h], [h, WALL_TOP, -h], [-h, WALL_TOP, -h]], turn, wallStyle),
    buildFace("wall-left", [[-h, 0.3, -h], [-h, 0.3, h], [-h, WALL_TOP, h], [-h, WALL_TOP, -h]], turn, wallStyle),
    buildFace("wall-right", [[h, 0.3, -h], [h, 0.3, h], [h, WALL_TOP, h], [h, WALL_TOP, -h]], turn, wallStyle),
  );

  const roofStyle: FaceStyle = { fill: COLORS.roof, opacity: 0.55, stroke: "#7c2d12" };
  const r = HOUSE_HALF + ROOF_OVERHANG;
  const top: Point3D = [0, ROOF_TOP, 0];
  items.push(
    buildFace("roof-front", [[-r, WALL_TOP, r], [r, WALL_TOP, r], top], turn, roofStyle),
    buildFace("roof-back", [[-r, WALL_TOP, -r], [r, WALL_TOP, -r], top], turn, roofStyle),
    buildFace("roof-left", [[-r, WALL_TOP, -r], [-r, WALL_TOP, r], top], turn, roofStyle),
    buildFace("roof-right", [[r, WALL_TOP, -r], [r, WALL_TOP, r], top], turn, roofStyle),
  );

  return items.sort((first, second) => first.depth - second.depth).map((item) => item.element);
}

/**
 * Our own 3D picture (no 3D library): a house on soil with termite pipes under the floor.
 * Termites walk towards the house and are stopped by the blue medicine barrier. Drag left or right to turn it.
 */
export default function TermiteHouse3D({ description }: TermiteHouse3DProps) {
  const [turn, setTurn] = useState(START_TURN);
  const [time, setTime] = useState(STILL_TIME);
  const [isMotionAllowed, setIsMotionAllowed] = useState(false);
  const [isInView, setIsInView] = useState(false);
  const [isDragging, setIsDragging] = useState(false);
  const frameRef = useRef<HTMLDivElement>(null);
  const lastPointerXRef = useRef(0);

  // Visitors who set "reduce motion" in their phone or computer get a still picture (they can still turn it by hand).
  useEffect(() => {
    const motionQuery = window.matchMedia("(prefers-reduced-motion: no-preference)");
    setIsMotionAllowed(motionQuery.matches);

    function updateMotionSetting(event: MediaQueryListEvent) {
      setIsMotionAllowed(event.matches);
    }

    motionQuery.addEventListener("change", updateMotionSetting);
    return () => motionQuery.removeEventListener("change", updateMotionSetting);
  }, []);

  // The animation only runs while the picture is on screen, to save the phone's battery.
  useEffect(() => {
    const frame = frameRef.current;
    if (!frame) return;

    const observer = new IntersectionObserver(([entry]) => setIsInView(entry.isIntersecting));
    observer.observe(frame);
    return () => observer.disconnect();
  }, []);

  const isDraggingRef = useRef(false);
  useEffect(() => {
    isDraggingRef.current = isDragging;
  }, [isDragging]);

  useEffect(() => {
    if (!isMotionAllowed || !isInView) return;

    let frameId = 0;
    let lastFrameTime = performance.now();

    function showNextFrame(now: number) {
      const seconds = Math.min((now - lastFrameTime) / 1000, 0.1);
      lastFrameTime = now;

      setTime((previousTime) => previousTime + seconds);
      if (!isDraggingRef.current) setTurn((previousTurn) => previousTurn + seconds * AUTO_TURN_SPEED);

      frameId = requestAnimationFrame(showNextFrame);
    }

    frameId = requestAnimationFrame(showNextFrame);
    return () => cancelAnimationFrame(frameId);
  }, [isMotionAllowed, isInView]);

  function startDragging(event: PointerEvent<HTMLDivElement>) {
    lastPointerXRef.current = event.clientX;
    event.currentTarget.setPointerCapture(event.pointerId);
    setIsDragging(true);
  }

  function dragToTurn(event: PointerEvent<HTMLDivElement>) {
    if (!isDragging) return;

    const movedPixels = event.clientX - lastPointerXRef.current;
    lastPointerXRef.current = event.clientX;
    setTurn((previousTurn) => previousTurn + movedPixels * TURN_PER_DRAGGED_PIXEL);
  }

  function stopDragging() {
    setIsDragging(false);
  }

  return (
    <div
      ref={frameRef}
      onPointerDown={startDragging}
      onPointerMove={dragToTurn}
      onPointerUp={stopDragging}
      onPointerCancel={stopDragging}
      // "pan-y": the page still scrolls up and down on phones, while a sideways drag turns the house.
      style={{ touchAction: "pan-y" }}
      className={`select-none overflow-hidden rounded-3xl bg-linear-to-b from-sky-100 via-sky-50 to-brand-50 shadow-lift ring-1 ring-brand-900/10 ${
        isDragging ? "cursor-grabbing" : "cursor-grab"
      }`}
    >
      <svg viewBox={`0 0 ${VIEW_WIDTH} ${VIEW_HEIGHT}`} role="img" aria-label={description} className="block h-auto w-full">
        {buildScene(turn, time)}
      </svg>
    </div>
  );
}
