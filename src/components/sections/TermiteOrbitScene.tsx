"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import * as THREE from "three";
import { OrbitControls } from "three/addons/controls/OrbitControls.js";
import { mergeGeometries } from "three/addons/utils/BufferGeometryUtils.js";

/** Parts of the scene that get a small name tag pointing at them. */
const PART_KEYS = ["building", "pipe", "medicine", "termite", "barrel", "tap"] as const;
/** Views the visitor can switch between, from the full building down to only the pipes. */
const LAYER_MODES = ["full", "filling", "open", "beforeFloor", "afterFloor", "pipesOnly"] as const;
type LayerMode = (typeof LAYER_MODES)[number];
/** The views change by themselves in this order, so visitors discover them without having to click. */
const TOUR_SECONDS_PER_VIEW = 5;
/**
 * See-through things are drawn in this fixed order, from back to front. Without it, parts at the same distance
 * from the camera (like a pipe and the medicine glow around it) swap places on every frame and flicker.
 */
const RENDER_ORDER = {
  treatedSoil: 0,
  medicineGlow: 1,
  pipeShell: 2,
  droplets: 3,
  soilWalls: 4,
  glassTiles: 5,
  xRayWalls: 6,
  termites: 7,
};
/** Light mode draws at most this many pictures per second, which saves battery on phones. */
const LIGHT_MODE_FRAMES_PER_SECOND = 30;
/** A device with this many processor cores or fewer, or this much memory (in GB) or less, starts in light mode. */
const WEAK_DEVICE_MAX_CORES = 4;
const WEAK_DEVICE_MAX_MEMORY_IN_GB = 3;
/** The scene times itself: if the first frames average below this speed, it switches itself to light mode. */
const MINIMUM_SMOOTH_FRAMES_PER_SECOND = 40;
const FRAMES_TO_MEASURE = 90;
/** A gap longer than this (browser tab hidden, scrolled away) is not counted as slowness. */
const LONGEST_COUNTED_FRAME_GAP_IN_MS = 250;
const LIGHT_PIXEL_RATIO = 1.25;
type PartKey = (typeof PART_KEYS)[number];

export type TermiteOrbitLabels = {
  dragHint: string;
  zoomIn: string;
  zoomOut: string;
  reset: string;
  parts: Record<PartKey, string>;
  layers: Record<LayerMode, string>;
  /** One short sentence for each view, shown while that view is on. */
  layerCaptions: Record<LayerMode, string>;
  seeInside: string;
  playTour: string;
  pauseTour: string;
};

type TermiteOrbitSceneProps = {
  /** Short description of the scene for screen readers. */
  description: string;
  /** Shown instead of the 3D scene when the visitor's device cannot show 3D. */
  fallback: ReactNode;
  labels: TermiteOrbitLabels;
  /** Call and WhatsApp buttons shown on top of the scene, so visitors can contact us right from it. */
  actions?: ReactNode;
};

type TermiteTrack = {
  start: THREE.Vector3;
  end: THREE.Vector3;
  /** Which way the termite faces while walking (it may walk upwards through the soil). */
  facing: THREE.Quaternion;
  phase: number;
};

type PipePiece = [THREE.Vector3, THREE.Vector3];

type Termite = {
  track: TermiteTrack;
  group: THREE.Group;
  bodyMaterial: THREE.MeshStandardMaterial;
  headMaterial: THREE.MeshStandardMaterial;
  legs: THREE.Mesh[];
};

type Droplet = {
  start: THREE.Vector3;
  direction: THREE.Vector3;
  phase: number;
};

type Size3 = [number, number, number];

// ---- Ground block (all sizes in world units) ----
const SOIL_HALF = 10;
const SOIL_BOTTOM = -3.6;
const SLAB_HALF = 6.7;
const SLAB_TOP = 0.25;
const PATH_HALF_WIDTH = 0.9;

// ---- City plot: paver blocks, compound wall with a gate, garden beds, footpath and road in front ----
const COMPOUND_WALL_HEIGHT = 1.1;
const COMPOUND_WALL_THICKNESS = 0.2;
/** The compound wall runs this far in from the edge of the soil block. */
const COMPOUND_WALL_LINE = SOIL_HALF - 0.15;
const FRONT_WALL_Z = 7.5;
const FOOTPATH_END_Z = 8.1;
const GATE_HALF_WIDTH = 1.3;
const GARDEN_BED_HEIGHT = 0.22;
/** Garden beds along the left and back walls: [from x, to x, from z, to z]. */
const GARDEN_BEDS: [number, number, number, number][] = [
  [-COMPOUND_WALL_LINE + 0.1, -7.5, -COMPOUND_WALL_LINE + 0.1, FRONT_WALL_Z - 0.1],
  [-7.5, COMPOUND_WALL_LINE - 0.1, -COMPOUND_WALL_LINE + 0.1, -7.8],
];
const LANE_MARK_LENGTH = 0.8;
const LANE_MARK_GAP = 0.8;
/** See-through amount of the soil walls: low enough to see the pipes and termites inside, high enough to look like earth. */
const SOIL_WALL_OPACITY = 0.45;
const GRASS_BLADE_COUNT = 2600;
/** Phones and weaker devices get a lighter scene, so it stays smooth. */
const LIGHT_GRASS_BLADE_COUNT = 900;

// ---- Building: ground floor + 2 floors, flat roof, like most Indian apartment buildings ----
const BUILDING_HALF = 5.6;
const PLINTH_TOP = 0.75;
const FLOOR_HEIGHT = 2.4;
const FLOOR_COUNT = 3;
const ROOF_TOP = PLINTH_TOP + FLOOR_HEIGHT * FLOOR_COUNT;
const PARAPET_HEIGHT = 0.6;
/** Height of a window's centre above its floor. */
const WINDOW_OFFSET_Y = 1.25;

// ---- Pipes under the floor tiles: a loop along the walls of every ground-floor room ----
const WALL_THICKNESS = 0.2;
const PARTITION_THICKNESS = 0.14;
const TILE_THICKNESS = 0.1;
/** Pipes lie in a trench, clearly below the tiles. */
const PIPE_Y = PLINTH_TOP - 0.3;
const PIPE_RADIUS = 0.2;
const PIPE_HOLE_SPACING = 0.3;
/** The pipes run this far in from each wall. */
const PIPE_WALL_GAP = 0.3;
const GLOW_RADIUS = 0.3;
/** Width of the tile strip along each wall that is drawn as glass, so the pipe under it shows. */
const GLASS_TILE_BAND = PIPE_WALL_GAP + 0.55;
/** Soil under the building that the medicine soaks into. Termites cannot cross it. */
const TREATED_SOIL_HALF = BUILDING_HALF + 0.15;
const TREATED_SOIL_DEPTH = 1.1;
/** Where the hose from the medicine tank joins the pipes, on the outside of the right wall. */
const INJECTION_Z = 1.5;
const DRUM_SPOT = new THREE.Vector3(7.8, 0, 4.6);
/** The liquid pattern inside the pipes repeats every this many units, and moves at this speed (units per second). */
const LIQUID_PATTERN_LENGTH = 0.5;
const LIQUID_SPEED = 1.2;
const DROPLET_COUNT = 160;
const LIGHT_DROPLET_COUNT = 70;
const DROPLET_LIFE_SECONDS = 2.2;
const DROPLET_SPREAD = 0.35;

// ---- Camera ----
const START_CAMERA_POSITION = new THREE.Vector3(23, 24, 27);
const LOOK_AT_POINT = new THREE.Vector3(0, 1, 0);
const MIN_CAMERA_DISTANCE = 12;
const MAX_CAMERA_DISTANCE = 60;
const ZOOM_STEP = 0.8;
const AUTO_TURN_SPEED = 0.8;
/** After the visitor lets go, the building starts turning slowly again after this many milliseconds. */
const AUTO_TURN_RESUME_DELAY_IN_MS = 6000;

// ---- Termites ----
const TERMITE_COUNT = 24;
const LIGHT_TERMITE_COUNT = 12;
const TERMITE_SIZE = 1.4;
const TERMITE_CYCLE_SECONDS = 9;
const WALKING_SHARE = 0.7;
const FADE_OUT_START = 0.9;
const FADE_IN_END = 0.05;
const TERMITE_START_DISTANCE = SOIL_HALF - 0.35;
const TERMITE_STOP_DISTANCE = TREATED_SOIL_HALF + 0.3;
/** This termite carries the "Termite" name tag. It walks on the side facing the camera at the start. */
const LABELLED_TERMITE_NUMBER = 5;
/** Time shown when the visitor prefers less motion: every termite stands still at the barrier. */
const STILL_TIME = TERMITE_CYCLE_SECONDS * 0.8;

const COLORS = {
  wall: 0xf1e8d6,
  pillar: 0xd8ccb4,
  plinth: 0xb9b2a5,
  slab: 0xcfc9be,
  trim: 0xfafaf7,
  rail: 0x374151,
  glass: 0x34454f,
  door: 0x8a5530,
  doorPanel: 0x744423,
  knob: 0xd4a73a,
  waterTank: 0x1f2937,
  pipeShell: 0xf4f5f2,
  valve: 0xc9a227,
  valveHandle: 0xdc2626,
  valveCap: 0x9ca3af,
  compoundWall: 0xe9dfcc,
  kerb: 0xa8a29e,
  road: 0x3f3f46,
  laneMark: 0xf8fafc,
  streetLight: 0x52525b,
  lamp: 0xfff7d6,
  floorBed: 0xd2bf94,
  coupling: 0xe7e9e4,
  drum: 0x1d4ed8,
  drumRib: 0x1e3a8a,
  hose: 0x334155,
  medicine: 0x38bdf8,
  droplet: 0x7dd3fc,
  liquidGlow: 0x0369a1,
  leaf: 0x3f7d2c,
  trunk: 0x6b4a2f,
  soilInside: 0x9a8a7a,
  soilDark: 0x3b2616,
  termiteBody: 0xf3e3c3,
  termiteHead: 0xb7712f,
  stoppedBody: 0xef4444,
  stoppedHead: 0x991b1b,
};

/** Soil layers on the cut faces, top to bottom: where each starts (share of the height) and its colour. */
const SOIL_STRATA = [
  { from: 0.05, color: "#b89d74", wave: 0.003 },
  { from: 0.1, color: "#5a3c25", wave: 0.012 },
  { from: 0.36, color: "#8b6944", wave: 0.02 },
  { from: 0.62, color: "#9a5a35", wave: 0.025 },
  { from: 0.84, color: "#6e3a22", wave: 0.02 },
];

function mix(from: number, to: number, share: number): number {
  return from + (to - from) * share;
}

/** Random numbers that are the same on every visit, so the grass and pebbles never jump around. */
function createRandom(seed: number): () => number {
  let state = seed;
  return () => {
    state = (state + 0x6d2b79f5) | 0;
    let value = Math.imul(state ^ (state >>> 15), 1 | state);
    value = (value + Math.imul(value ^ (value >>> 7), 61 | value)) ^ value;
    return ((value ^ (value >>> 14)) >>> 0) / 4294967296;
  };
}

/** Paints a picture in code and turns it into a texture, so no image files need to be downloaded. */
function createCanvasTexture(
  width: number,
  height: number,
  draw: (context: CanvasRenderingContext2D, width: number, height: number) => void,
): THREE.CanvasTexture {
  const canvas = document.createElement("canvas");
  canvas.width = width;
  canvas.height = height;
  const context = canvas.getContext("2d");
  if (context) draw(context, width, height);

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.wrapS = THREE.RepeatWrapping;
  texture.wrapT = THREE.RepeatWrapping;
  texture.anisotropy = 4;
  return texture;
}

/** The cut face of the ground: paver blocks on top, a sand bed, then layers of earth with grains, pebbles and roots. */
function drawSoilSide(context: CanvasRenderingContext2D, width: number, height: number) {
  const random = createRandom(7);
  context.fillStyle = "#958c80";
  context.fillRect(0, 0, width, height);

  SOIL_STRATA.forEach((layer, layerNumber) => {
    context.fillStyle = layer.color;
    context.beginPath();
    context.moveTo(0, height);
    for (let x = 0; x <= width; x += 8) {
      const wave = Math.sin(x / 70 + layerNumber * 2) * layer.wave + Math.sin(x / 23 + layerNumber) * layer.wave * 0.4;
      context.lineTo(x, (layer.from + wave) * height);
    }
    context.lineTo(width, height);
    context.closePath();
    context.fill();
  });

  for (let grain = 0; grain < 9000; grain += 1) {
    context.fillStyle = random() > 0.5 ? "rgba(255,240,215,0.10)" : "rgba(30,15,5,0.16)";
    context.fillRect(random() * width, (0.08 + random() * 0.92) * height, 1 + random() * 2, 1 + random() * 2);
  }

  for (let pebble = 0; pebble < 160; pebble += 1) {
    const radius = 1.5 + random() * 4.5;
    const shade = 140 + Math.floor(random() * 80);
    context.fillStyle = `rgb(${shade},${shade - 12},${shade - 28})`;
    context.strokeStyle = "rgba(40,25,10,0.35)";
    context.lineWidth = 1;
    context.beginPath();
    context.ellipse(random() * width, (0.12 + random() * 0.86) * height, radius * 1.4, radius, random() * Math.PI, 0, Math.PI * 2);
    context.fill();
    context.stroke();
  }

  context.strokeStyle = "rgba(225,200,160,0.55)";
  for (let root = 0; root < 34; root += 1) {
    const x = random() * width;
    context.lineWidth = 0.6 + random() * 1.2;
    context.beginPath();
    context.moveTo(x, height * 0.1);
    context.bezierCurveTo(
      x + (random() - 0.5) * 30,
      height * 0.15,
      x + (random() - 0.5) * 40,
      height * 0.22,
      x + (random() - 0.5) * 50,
      height * (0.18 + random() * 0.2),
    );
    context.stroke();
  }

  // Joints between the paver blocks.
  context.strokeStyle = "rgba(60,50,40,0.6)";
  context.lineWidth = 2;
  for (let x = 0; x <= width; x += 24) {
    context.beginPath();
    context.moveTo(x, 0);
    context.lineTo(x, height * 0.05);
    context.stroke();
  }
}

/** Interlocking paver blocks seen from above, as in most city compounds. */
function drawPaverTop(context: CanvasRenderingContext2D, width: number, height: number) {
  const random = createRandom(29);
  const shades = ["#b5aa9a", "#a89d8d", "#bcb2a3", "#9f9383"];
  const brickWidth = width / 8;
  const brickHeight = height / 16;
  context.fillStyle = "#7d7468";
  context.fillRect(0, 0, width, height);
  for (let row = 0; row < 16; row += 1) {
    const shift = (row % 2) * (brickWidth / 2);
    for (let column = -1; column < 9; column += 1) {
      context.fillStyle = shades[Math.floor(random() * shades.length)];
      context.fillRect(column * brickWidth + shift + 1.5, row * brickHeight + 1.5, brickWidth - 3, brickHeight - 3);
    }
  }
}

/** The lawn seen from above. */
function drawGrassTop(context: CanvasRenderingContext2D, width: number, height: number) {
  const random = createRandom(3);
  context.fillStyle = "#4f8a30";
  context.fillRect(0, 0, width, height);
  for (let stroke = 0; stroke < 14000; stroke += 1) {
    const x = random() * width;
    const y = random() * height;
    const angle = random() * Math.PI * 2;
    const length = 3 + random() * 5;
    context.strokeStyle = `rgb(${55 + Math.floor(random() * 40)},${105 + Math.floor(random() * 75)},${30 + Math.floor(random() * 30)})`;
    context.lineWidth = 1;
    context.beginPath();
    context.moveTo(x, y);
    context.lineTo(x + Math.cos(angle) * length, y + Math.sin(angle) * length);
    context.stroke();
  }
}

/** A white pipe with two lines of small holes, where the medicine comes out. */
function drawPipeHoles(context: CanvasRenderingContext2D, width: number, height: number) {
  context.fillStyle = "#f4f5f2";
  context.fillRect(0, 0, width, height);
  context.fillStyle = "#4b5563";
  [0.25, 0.75].forEach((across) => {
    context.beginPath();
    context.arc(width * across, height / 2, 3.5, 0, Math.PI * 2);
    context.fill();
  });
}

/** Light floor tiles with grout lines. */
function drawFloorTiles(context: CanvasRenderingContext2D, width: number, height: number) {
  context.fillStyle = "#efe7da";
  context.fillRect(0, 0, width, height);
  context.strokeStyle = "#b9ad9a";
  context.lineWidth = 3;
  for (let line = 0; line <= 4; line += 1) {
    const spot = (line / 4) * width;
    context.beginPath();
    context.moveTo(spot, 0);
    context.lineTo(spot, height);
    context.moveTo(0, spot);
    context.lineTo(width, spot);
    context.stroke();
  }
}

/** Blue liquid with ripples and air bubbles. The picture slides along the pipe, so the liquid looks like it flows. */
function drawLiquid(context: CanvasRenderingContext2D, width: number, height: number) {
  const random = createRandom(19);
  const gradient = context.createLinearGradient(0, 0, 0, height);
  gradient.addColorStop(0, "#0369a1");
  gradient.addColorStop(0.45, "#38bdf8");
  gradient.addColorStop(0.55, "#7dd3fc");
  gradient.addColorStop(1, "#0369a1");
  context.fillStyle = gradient;
  context.fillRect(0, 0, width, height);

  context.fillStyle = "rgba(224,242,254,0.45)";
  context.fillRect(0, height * 0.2, width, height * 0.06);
  context.fillRect(0, height * 0.7, width, height * 0.04);

  context.fillStyle = "rgba(255,255,255,0.8)";
  for (let bubble = 0; bubble < 7; bubble += 1) {
    context.beginPath();
    context.arc(random() * width, random() * height, 1.5 + random() * 2.5, 0, Math.PI * 2);
    context.fill();
  }
}

/**
 * Joins all solid, unmoving meshes that share a material into one mesh each.
 * The building has hundreds of small boxes; drawing them one by one slows down phones, drawing a few big meshes does not.
 * Transparent, moving and multi-material meshes are left alone.
 */
function mergeSolidMeshes(root: THREE.Object3D) {
  root.updateWorldMatrix(true, true);
  const rootInverse = root.matrixWorld.clone().invert();
  const groups = new Map<THREE.Material, THREE.Mesh[]>();

  root.traverse((object) => {
    if (!(object instanceof THREE.Mesh) || object instanceof THREE.InstancedMesh) return;
    const material = object.material;
    if (Array.isArray(material) || material.transparent || !object.geometry.index) return;
    groups.set(material, [...(groups.get(material) ?? []), object]);
  });

  groups.forEach((meshes, material) => {
    if (meshes.length < 2) return;

    const geometries = meshes.map((mesh) => {
      const geometry = mesh.geometry.clone();
      geometry.applyMatrix4(rootInverse.clone().multiply(mesh.matrixWorld));
      return geometry;
    });
    const merged = mergeGeometries(geometries);
    geometries.forEach((geometry) => geometry.dispose());
    if (!merged) return;

    const mergedMesh = new THREE.Mesh(merged, material);
    mergedMesh.castShadow = meshes[0].castShadow;
    mergedMesh.receiveShadow = meshes[0].receiveShadow;
    root.add(mergedMesh);
    meshes.forEach((mesh) => {
      mesh.removeFromParent();
      mesh.geometry.dispose();
    });
  });
}

function createMaterial(color: THREE.ColorRepresentation, roughness: number): THREE.MeshStandardMaterial {
  return new THREE.MeshStandardMaterial({ color, roughness });
}

function addBox(parent: THREE.Object3D, material: THREE.Material, size: Size3, position: Size3): THREE.Mesh {
  const box = new THREE.Mesh(new THREE.BoxGeometry(...size), material);
  box.position.set(...position);
  parent.add(box);
  return box;
}

/** A round rod between two points: used for pipes, the liquid inside them and the tree trunk. */
function buildRod(
  from: THREE.Vector3,
  to: THREE.Vector3,
  radius: number,
  material: THREE.Material,
  roundness = 20,
): THREE.Mesh {
  const direction = to.clone().sub(from);
  const rod = new THREE.Mesh(new THREE.CylinderGeometry(radius, radius, direction.length(), roundness), material);
  rod.position.copy(from).add(to).multiplyScalar(0.5);
  rod.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), direction.normalize());
  return rod;
}

/** Puts a window, door or balcony on one of the four outside walls. `turn` 0 is the front wall. */
function placeOnWall(object: THREE.Object3D, along: number, height: number, turn: number) {
  object.position.set(
    Math.cos(turn) * along + Math.sin(turn) * BUILDING_HALF,
    height,
    -Math.sin(turn) * along + Math.cos(turn) * BUILDING_HALF,
  );
  object.rotation.y = turn;
}

function buildWindow(trimMaterial: THREE.Material, glassMaterial: THREE.Material): THREE.Group {
  const windowGroup = new THREE.Group();
  addBox(windowGroup, trimMaterial, [1.25, 1.25, 0.1], [0, 0, 0.03]);
  addBox(windowGroup, glassMaterial, [1.05, 1.05, 0.06], [0, 0, 0.07]);
  addBox(windowGroup, trimMaterial, [0.06, 1.05, 0.05], [0, 0, 0.11]);
  addBox(windowGroup, trimMaterial, [1.05, 0.06, 0.05], [0, 0.1, 0.11]);
  // Sill below and a small concrete sunshade (chajja) above, as on most Indian buildings.
  addBox(windowGroup, trimMaterial, [1.45, 0.08, 0.22], [0, -0.68, 0.1]);
  addBox(windowGroup, trimMaterial, [1.7, 0.08, 0.55], [0, 0.82, 0.27]);
  return windowGroup;
}

function buildDoor(trimMaterial: THREE.Material): THREE.Group {
  const door = new THREE.Group();
  addBox(door, trimMaterial, [1.35, 2.25, 0.1], [0, 0.05, 0.03]);
  addBox(door, createMaterial(COLORS.door, 0.7), [1.1, 2.1, 0.08], [0, 0, 0.07]);

  const panelMaterial = createMaterial(COLORS.doorPanel, 0.75);
  [
    [-0.25, 0.5],
    [0.25, 0.5],
    [-0.25, -0.45],
    [0.25, -0.45],
  ].forEach(([x, y]) => addBox(door, panelMaterial, [0.38, 0.75, 0.04], [x, y, 0.12]));

  const knob = new THREE.Mesh(
    new THREE.SphereGeometry(0.05, 12, 12),
    new THREE.MeshStandardMaterial({ color: COLORS.knob, metalness: 0.8, roughness: 0.3 }),
  );
  knob.position.set(0.42, -0.05, 0.14);
  door.add(knob);

  // Entrance canopy.
  addBox(door, trimMaterial, [2, 0.09, 0.8], [0, 1.22, 0.4]);
  return door;
}

/** A balcony with a glass door and metal railing. Its floor is at the group's y = 0. */
function buildBalcony(trimMaterial: THREE.Material, glassMaterial: THREE.Material, railMaterial: THREE.Material): THREE.Group {
  const balcony = new THREE.Group();
  addBox(balcony, trimMaterial, [1.2, 2.1, 0.1], [0, 1.05, 0.03]);
  addBox(balcony, glassMaterial, [1, 1.95, 0.06], [0, 1, 0.07]);
  addBox(balcony, trimMaterial, [0.05, 1.95, 0.05], [0, 1, 0.11]);

  addBox(balcony, trimMaterial, [2.4, 0.12, 1], [0, 0.06, 0.5]);

  addBox(balcony, railMaterial, [2.4, 0.06, 0.06], [0, 1, 0.97]);
  [-1.17, 1.17].forEach((x) => {
    addBox(balcony, railMaterial, [0.06, 0.06, 1], [x, 1, 0.5]);
    for (let bar = 1; bar < 5; bar += 1) addBox(balcony, railMaterial, [0.03, 0.88, 0.03], [x, 0.56, bar * 0.2]);
  });
  for (let bar = 0; bar <= 12; bar += 1) {
    addBox(balcony, railMaterial, [0.03, 0.88, 0.03], [-1.17 + bar * (2.34 / 12), 0.56, 0.97]);
  }
  return balcony;
}

type BuildingLayers = {
  /** Floors above the ground floor, roof, pillars and roof-top parts. */
  upper: THREE.Group;
  /** See-through ground floor walls, inside walls, ground floor windows and door. */
  groundWalls: THREE.Group;
  /** Plinth, sand bed and steps. */
  base: THREE.Group;
  /** All floor tiles. */
  tiles: THREE.Group;
  /** The tile strips over the pipes: glass normally, solid in the "after flooring" view. */
  tileStrips: THREE.Mesh[];
  solidTileMaterial: THREE.Material;
  glassTileMaterial: THREE.Material;
};

function buildBuilding(tileTexture: THREE.Texture): { building: THREE.Group; layers: BuildingLayers } {
  const building = new THREE.Group();
  const upper = new THREE.Group();
  const groundWalls = new THREE.Group();
  const base = new THREE.Group();
  const tiles = new THREE.Group();
  const tileStrips: THREE.Mesh[] = [];
  building.add(upper, groundWalls, base, tiles);
  const wallMaterial = createMaterial(COLORS.wall, 0.95);
  const trimMaterial = createMaterial(COLORS.trim, 0.6);
  const glassMaterial = new THREE.MeshStandardMaterial({ color: COLORS.glass, roughness: 0.12, metalness: 0.5 });
  const railMaterial = new THREE.MeshStandardMaterial({ color: COLORS.rail, roughness: 0.4, metalness: 0.6 });
  const half = BUILDING_HALF;

  const seeThroughParts: THREE.Mesh[] = [];

  // Plinth: only the outer band, so the floor inside can be seen from above.
  const plinthHeight = PLINTH_TOP - SLAB_TOP;
  const plinthY = SLAB_TOP + plinthHeight / 2;
  const plinthMaterial = createMaterial(COLORS.plinth, 0.95);
  const plinthOuter = half + 0.15;
  const plinthBand = 0.35;
  const plinthCenter = plinthOuter - plinthBand / 2;
  addBox(base, plinthMaterial, [plinthOuter * 2, plinthHeight, plinthBand], [0, plinthY, plinthCenter]);
  addBox(base, plinthMaterial, [plinthOuter * 2, plinthHeight, plinthBand], [0, plinthY, -plinthCenter]);
  addBox(base, plinthMaterial, [plinthBand, plinthHeight, plinthOuter * 2 - plinthBand * 2], [plinthCenter, plinthY, 0]);
  addBox(base, plinthMaterial, [plinthBand, plinthHeight, plinthOuter * 2 - plinthBand * 2], [-plinthCenter, plinthY, 0]);

  // Sand bed of the floor: the pipes lie on it, under the tiles.
  const bedTop = PIPE_Y;
  const insideHalf = plinthOuter - plinthBand;
  addBox(base, createMaterial(COLORS.floorBed, 1), [insideHalf * 2, bedTop - SLAB_TOP, insideHalf * 2], [
    0,
    (bedTop + SLAB_TOP) / 2,
    0,
  ]);

  // Floor tiles in each room: solid in the middle, and see-through glass strips along the walls,
  // so visitors can see the pipe lying under the tiles in every room.
  const solidTileMaterial = new THREE.MeshStandardMaterial({ map: tileTexture, roughness: 0.35 });
  const glassTileMaterial = new THREE.MeshStandardMaterial({
    map: tileTexture,
    roughness: 0.2,
    transparent: true,
    opacity: 0.16,
    depthWrite: false,
  });
  const tileY = PLINTH_TOP - TILE_THICKNESS / 2;
  const roomNear = PARTITION_THICKNESS / 2;
  const roomFar = half - WALL_THICKNESS;
  const middleNear = roomNear + GLASS_TILE_BAND;
  const middleFar = roomFar - GLASS_TILE_BAND;
  function addTile(material: THREE.Material, fromX: number, toX: number, fromZ: number, toZ: number) {
    return addBox(tiles, material, [Math.abs(toX - fromX), TILE_THICKNESS, Math.abs(toZ - fromZ)], [
      (fromX + toX) / 2,
      tileY,
      (fromZ + toZ) / 2,
    ]);
  }
  [
    [1, 1],
    [1, -1],
    [-1, 1],
    [-1, -1],
  ].forEach(([sideX, sideZ]) => {
    addTile(solidTileMaterial, sideX * middleNear, sideX * middleFar, sideZ * middleNear, sideZ * middleFar);
    const glassStrips: [number, number, number, number][] = [
      [roomNear, roomFar, roomNear, middleNear],
      [roomNear, roomFar, middleFar, roomFar],
      [roomNear, middleNear, middleNear, middleFar],
      [middleFar, roomFar, middleNear, middleFar],
    ];
    glassStrips.forEach(([fromX, toX, fromZ, toZ]) => {
      const strip = addTile(glassTileMaterial, sideX * fromX, sideX * toX, sideZ * fromZ, sideZ * toZ);
      strip.renderOrder = RENDER_ORDER.glassTiles;
      seeThroughParts.push(strip);
      tileStrips.push(strip);
    });
  });

  // Ground floor walls are see-through (like an X-ray), with the rooms inside. The floors above are solid.
  const xRayMaterial = new THREE.MeshStandardMaterial({
    color: COLORS.wall,
    transparent: true,
    opacity: 0.1,
    depthWrite: false,
    roughness: 0.9,
  });
  const groundFloorY = PLINTH_TOP + FLOOR_HEIGHT / 2;
  const wallCenter = half - WALL_THICKNESS / 2;
  // Doorways in the inside walls sit between these two distances from the middle.
  const inside = half - WALL_THICKNESS;
  const doorStart = inside * 0.4;
  const doorEnd = inside * 0.7;
  const xRayWalls: [Size3, Size3][] = [
    [[half * 2, FLOOR_HEIGHT, WALL_THICKNESS], [0, groundFloorY, wallCenter]],
    [[half * 2, FLOOR_HEIGHT, WALL_THICKNESS], [0, groundFloorY, -wallCenter]],
    [[WALL_THICKNESS, FLOOR_HEIGHT, half * 2 - WALL_THICKNESS * 2], [wallCenter, groundFloorY, 0]],
    [[WALL_THICKNESS, FLOOR_HEIGHT, half * 2 - WALL_THICKNESS * 2], [-wallCenter, groundFloorY, 0]],
    // Inside walls split the floor into four rooms, each with a doorway.
    [[PARTITION_THICKNESS, FLOOR_HEIGHT, doorStart + inside], [0, groundFloorY, (doorStart - inside) / 2]],
    [[PARTITION_THICKNESS, FLOOR_HEIGHT, inside - doorEnd], [0, groundFloorY, (doorEnd + inside) / 2]],
    [[inside - doorEnd, FLOOR_HEIGHT, PARTITION_THICKNESS], [-(doorEnd + inside) / 2, groundFloorY, 0]],
    [[inside + doorStart, FLOOR_HEIGHT, PARTITION_THICKNESS], [(inside - doorStart) / 2, groundFloorY, 0]],
  ];
  xRayWalls.forEach(([size, position]) => {
    const wall = addBox(groundWalls, xRayMaterial, size, position);
    wall.renderOrder = RENDER_ORDER.xRayWalls;
    seeThroughParts.push(wall);
  });

  const upperFloorsBottom = PLINTH_TOP + FLOOR_HEIGHT;
  const upperFloorsHeight = ROOF_TOP - upperFloorsBottom;
  addBox(upper, wallMaterial, [half * 2, upperFloorsHeight, half * 2], [0, upperFloorsBottom + upperFloorsHeight / 2, 0]);

  const bodyHeight = ROOF_TOP - PLINTH_TOP;
  const bodyCenterY = PLINTH_TOP + bodyHeight / 2;

  // Corner pillars and a band at each floor show the storeys clearly.
  const pillarMaterial = createMaterial(COLORS.pillar, 0.9);
  [
    [1, 1],
    [1, -1],
    [-1, 1],
    [-1, -1],
  ].forEach(([sideX, sideZ]) => {
    addBox(upper, pillarMaterial, [0.42, bodyHeight, 0.42], [sideX * (half - 0.12), bodyCenterY, sideZ * (half - 0.12)]);
  });
  for (let floor = 1; floor < FLOOR_COUNT; floor += 1) {
    addBox(upper, trimMaterial, [half * 2 + 0.3, 0.14, half * 2 + 0.3], [0, PLINTH_TOP + floor * FLOOR_HEIGHT, 0]);
  }

  // Flat roof with a low wall around it.
  addBox(upper, trimMaterial, [half * 2 + 0.5, 0.2, half * 2 + 0.5], [0, ROOF_TOP + 0.1, 0]);
  const roofFloor = ROOF_TOP + 0.2;
  const parapetY = roofFloor + PARAPET_HEIGHT / 2;
  const parapetEdge = half + 0.17;
  const parapetLength = half * 2 + 0.5;
  addBox(upper, wallMaterial, [parapetLength, PARAPET_HEIGHT, 0.16], [0, parapetY, parapetEdge]);
  addBox(upper, wallMaterial, [parapetLength, PARAPET_HEIGHT, 0.16], [0, parapetY, -parapetEdge]);
  addBox(upper, wallMaterial, [0.16, PARAPET_HEIGHT, parapetLength], [parapetEdge, parapetY, 0]);
  addBox(upper, wallMaterial, [0.16, PARAPET_HEIGHT, parapetLength], [-parapetEdge, parapetY, 0]);

  const windowSpots = [
    { along: -3.6, turn: 0 },
    { along: 3.6, turn: 0 },
    { along: -3.4, turn: Math.PI },
    { along: 0, turn: Math.PI },
    { along: 3.4, turn: Math.PI },
    { along: -3.4, turn: Math.PI / 2 },
    { along: 0, turn: Math.PI / 2 },
    { along: 3.4, turn: Math.PI / 2 },
    { along: -3.4, turn: -Math.PI / 2 },
    { along: 0, turn: -Math.PI / 2 },
    { along: 3.4, turn: -Math.PI / 2 },
  ];
  for (let floor = 0; floor < FLOOR_COUNT; floor += 1) {
    const floorLevel = PLINTH_TOP + floor * FLOOR_HEIGHT;
    windowSpots.forEach(({ along, turn }) => {
      const windowGroup = buildWindow(trimMaterial, glassMaterial);
      placeOnWall(windowGroup, along, floorLevel + WINDOW_OFFSET_Y, turn);
      (floor === 0 ? groundWalls : upper).add(windowGroup);
    });

    // Main door on the ground floor, a balcony on each floor above it.
    const middle = floor === 0 ? buildDoor(trimMaterial) : buildBalcony(trimMaterial, glassMaterial, railMaterial);
    placeOnWall(middle, 0, floor === 0 ? PLINTH_TOP + 1.05 : floorLevel, 0);
    (floor === 0 ? groundWalls : upper).add(middle);
  }

  // Two steps up to the door.
  const stepMaterial = createMaterial(COLORS.slab, 0.9);
  addBox(base, stepMaterial, [1.9, 0.25, 0.8], [0, SLAB_TOP + 0.125, half + 0.55]);
  addBox(base, stepMaterial, [1.9, 0.25, 0.4], [0, SLAB_TOP + 0.375, half + 0.35]);

  // Staircase room on the roof with the black water tank on top.
  addBox(upper, wallMaterial, [1.8, 2.2, 1.8], [-1.5, roofFloor + 1.1, -1.4]);
  addBox(upper, trimMaterial, [2.1, 0.15, 2.1], [-1.5, roofFloor + 2.275, -1.4]);
  addBox(upper, createMaterial(COLORS.door, 0.7), [0.8, 1.7, 0.06], [-1.5, roofFloor + 0.85, -0.48]);
  const tankMaterial = createMaterial(COLORS.waterTank, 0.5);
  const tank = new THREE.Mesh(new THREE.CylinderGeometry(0.6, 0.6, 1.1, 24), tankMaterial);
  tank.position.set(-1.5, roofFloor + 2.35 + 0.55, -1.4);
  upper.add(tank);
  const tankLid = new THREE.Mesh(new THREE.CylinderGeometry(0.25, 0.25, 0.12, 16), tankMaterial);
  tankLid.position.set(-1.5, roofFloor + 2.35 + 1.16, -1.4);
  upper.add(tankLid);

  building.traverse((object) => {
    if (!(object instanceof THREE.Mesh)) return;
    object.castShadow = true;
    object.receiveShadow = true;
  });
  // See-through parts must not throw shadows, or the rooms inside would look dark.
  seeThroughParts.forEach((part) => {
    part.castShadow = false;
  });
  [upper, groundWalls, base, tiles].forEach(mergeSolidMeshes);
  return {
    building,
    layers: { upper, groundWalls, base, tiles, tileStrips, solidTileMaterial, glassTileMaterial },
  };
}

function buildBush(random: () => number, material: THREE.Material): THREE.Group {
  const bush = new THREE.Group();
  for (let ball = 0; ball < 4; ball += 1) {
    const leafBall = new THREE.Mesh(new THREE.IcosahedronGeometry(0.35 + random() * 0.25, 1), material);
    leafBall.position.set((random() - 0.5) * 0.8, 0.35 + random() * 0.25, (random() - 0.5) * 0.8);
    leafBall.castShadow = true;
    bush.add(leafBall);
  }
  return bush;
}

function buildTree(leafMaterial: THREE.Material): THREE.Group {
  const tree = new THREE.Group();
  const trunk = buildRod(new THREE.Vector3(0, 0, 0), new THREE.Vector3(0, 2.3, 0), 0.18, createMaterial(COLORS.trunk, 0.9), 10);
  trunk.castShadow = true;
  tree.add(trunk);

  const crowns: [number, number, number, number][] = [
    [0, 2.8, 0, 1.15],
    [0.55, 2.35, 0.2, 0.8],
    [-0.45, 2.45, 0.35, 0.75],
    [0.1, 2.4, -0.55, 0.75],
  ];
  crowns.forEach(([x, y, z, radius]) => {
    const crown = new THREE.Mesh(new THREE.IcosahedronGeometry(radius, 1), leafMaterial);
    crown.position.set(x, y, z);
    crown.castShadow = true;
    tree.add(crown);
  });
  return tree;
}

/** The blue medicine barrel, like the ones pest control teams carry. */
function buildDrum(): THREE.Group {
  const drum = new THREE.Group();
  const body = new THREE.Mesh(
    new THREE.CylinderGeometry(0.5, 0.5, 1.25, 28),
    new THREE.MeshStandardMaterial({ color: COLORS.drum, roughness: 0.4 }),
  );
  body.position.y = 0.625;
  drum.add(body);

  const ribMaterial = createMaterial(COLORS.drumRib, 0.5);
  [0.42, 0.85].forEach((height) => {
    const rib = new THREE.Mesh(new THREE.TorusGeometry(0.5, 0.035, 8, 28), ribMaterial);
    rib.rotation.x = Math.PI / 2;
    rib.position.y = height;
    drum.add(rib);
  });

  const lid = new THREE.Mesh(new THREE.CylinderGeometry(0.42, 0.42, 0.04, 24), ribMaterial);
  lid.position.y = 1.27;
  drum.add(lid);

  drum.traverse((object) => {
    if (object instanceof THREE.Mesh) object.castShadow = true;
  });
  return drum;
}

/** A worker termite: pale segmented body, brown head with jaws, six legs and two feelers. It faces +x. */
function buildTermite(
  bodyGeometry: THREE.BufferGeometry,
  legGeometry: THREE.BufferGeometry,
  feelerGeometry: THREE.BufferGeometry,
  jawGeometry: THREE.BufferGeometry,
) {
  const group = new THREE.Group();
  const bodyMaterial = new THREE.MeshStandardMaterial({ color: COLORS.termiteBody, roughness: 0.45, transparent: true });
  const headMaterial = new THREE.MeshStandardMaterial({ color: COLORS.termiteHead, roughness: 0.4, transparent: true });

  const bodyParts: [number, number, number, number, number, THREE.Material][] = [
    [-0.42, 0, 0.2, 0.15, 0.16, bodyMaterial],
    [-0.24, 0, 0.17, 0.15, 0.16, bodyMaterial],
    [-0.08, 0, 0.13, 0.13, 0.14, bodyMaterial],
    [0.08, 0.01, 0.09, 0.08, 0.09, bodyMaterial],
    [0.24, 0.02, 0.1, 0.085, 0.095, headMaterial],
  ];
  bodyParts.forEach(([x, y, scaleX, scaleY, scaleZ, material]) => {
    const part = new THREE.Mesh(bodyGeometry, material);
    part.position.set(x, y, 0);
    part.scale.set(scaleX, scaleY, scaleZ);
    group.add(part);
  });

  [1, -1].forEach((side) => {
    const jaw = new THREE.Mesh(jawGeometry, headMaterial);
    jaw.position.set(0.35, 0, side * 0.03);
    jaw.rotation.z = -Math.PI / 2;
    group.add(jaw);

    const feeler = new THREE.Mesh(feelerGeometry, headMaterial);
    feeler.position.set(0.3, 0.05, side * 0.03);
    feeler.rotation.set(side * 0.4, 0, -1);
    group.add(feeler);
  });

  const legs: THREE.Mesh[] = [];
  [0.14, 0.07, 0].forEach((x, pairNumber) => {
    [1, -1].forEach((side) => {
      const leg = new THREE.Mesh(legGeometry, bodyMaterial);
      leg.position.set(x, 0, side * 0.05);
      leg.rotation.x = -side * 1.1;
      leg.userData.forward = (1 - pairNumber) * 0.5;
      leg.userData.step = pairNumber * Math.PI + (side > 0 ? 0 : Math.PI);
      leg.rotation.z = leg.userData.forward;
      legs.push(leg);
      group.add(leg);
    });
  });

  group.traverse((object) => {
    object.renderOrder = RENDER_ORDER.termites;
  });
  group.scale.setScalar(TERMITE_SIZE);
  return { group, bodyMaterial, headMaterial, legs };
}

/**
 * Termites come from the soil towards the building: half walk in from the four sides, half climb up from deep below.
 * All of them stop at the soil that the medicine has soaked into.
 */
function buildTermiteTracks(count: number): TermiteTrack[] {
  return Array.from({ length: count }, (_, termiteNumber) => {
    const shareA = ((termiteNumber * 37) % 100) / 100;
    const shareB = ((termiteNumber * 53) % 100) / 100;
    const phase = (termiteNumber * 0.137) % 1;

    let start: THREE.Vector3;
    let end: THREE.Vector3;
    if (termiteNumber % 2 === 0) {
      const x = (shareA - 0.5) * 2 * (BUILDING_HALF - 0.4);
      const z = (shareB - 0.5) * 2 * (BUILDING_HALF - 0.4);
      start = new THREE.Vector3(x * 1.8, SOIL_BOTTOM + 0.3, z * 1.8);
      end = new THREE.Vector3(x, -TREATED_SOIL_DEPTH - 0.25, z);
    } else {
      const side = (termiteNumber >> 1) % 4;
      const along = (shareA - 0.5) * 2 * (BUILDING_HALF - 0.4);
      const height = -0.35 - shareB * 0.6;
      const far = TERMITE_START_DISTANCE;
      const near = TERMITE_STOP_DISTANCE;
      const startAndEnd: [THREE.Vector3, THREE.Vector3][] = [
        [new THREE.Vector3(far, height, along), new THREE.Vector3(near, height, along)],
        [new THREE.Vector3(-far, height, along), new THREE.Vector3(-near, height, along)],
        [new THREE.Vector3(along, height, far), new THREE.Vector3(along, height, near)],
        [new THREE.Vector3(along, height, -far), new THREE.Vector3(along, height, -near)],
      ];
      [start, end] = startAndEnd[side];
    }

    const facing = new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(1, 0, 0), end.clone().sub(start).normalize());
    return { start, end, facing, phase };
  });
}

/** Medicine droplets that seep out of the pipe holes into the floor bed on both sides. */
function buildDroplets(pipePieces: PipePiece[], count: number): Droplet[] {
  const random = createRandom(23);
  return Array.from({ length: count }, () => {
    const [from, to] = pipePieces[Math.floor(random() * pipePieces.length)];
    const alongPipe = to.clone().sub(from).normalize();
    const sideways = new THREE.Vector3(-alongPipe.z, 0, alongPipe.x).multiplyScalar(random() > 0.5 ? 1 : -1);
    // Mostly sideways and a little downwards, as liquid soaks into the sand.
    const angle = -0.6 + random() * 0.6;
    const direction = sideways.multiplyScalar(Math.cos(angle)).add(new THREE.Vector3(0, Math.sin(angle), 0)).normalize();

    return { start: from.clone().lerp(to, 0.04 + random() * 0.92), direction, phase: random() };
  });
}

/**
 * Real 3D scene (three.js): an apartment building on a cut-away block of soil. The ground floor is see-through, showing
 * the termite pipes under the floor tiles along the walls of every room, with blue medicine flowing inside and seeping
 * out into the soil below. Termites come through the soil and are stopped by the treated soil under the building.
 * Name tags point at each part. The visitor drags to turn it all the way round, like a 3D map.
 * Every texture is painted in code, so there are no image downloads.
 */
export default function TermiteOrbitScene({ description, fallback, labels, actions }: TermiteOrbitSceneProps) {
  const hostRef = useRef<HTMLDivElement>(null);
  const labelRefs = useRef<(HTMLSpanElement | null)[]>([]);
  const zoomRef = useRef<(factor: number) => void>(() => undefined);
  const resetRef = useRef<() => void>(() => undefined);
  const [canShow3D, setCanShow3D] = useState(true);
  const [hasInteracted, setHasInteracted] = useState(false);
  const [isDragging, setIsDragging] = useState(false);
  const [layerMode, setLayerMode] = useState<LayerMode>("full");
  const [isTourPlaying, setIsTourPlaying] = useState(true);
  const showLayerRef = useRef<(mode: LayerMode) => void>(() => undefined);

  useEffect(() => {
    const host = hostRef.current;
    if (!host) return;

    // Judged by what the device can do, not by its screen size: a strong phone gets the full scene.
    // Chrome-based browsers tell us the memory; other browsers (like iPhone Safari) do not, and those devices are strong enough.
    const deviceMemoryInGb = (navigator as Navigator & { deviceMemory?: number }).deviceMemory ?? 8;
    const isWeakDevice =
      (navigator.hardwareConcurrency ?? 8) <= WEAK_DEVICE_MAX_CORES || deviceMemoryInGb <= WEAK_DEVICE_MAX_MEMORY_IN_GB;
    // Can change later: a device that looked strong but runs slowly is switched to light mode by the timer below.
    let isLightMode = isWeakDevice;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({ antialias: !isWeakDevice, alpha: true, powerPreference: "high-performance" });
    } catch {
      // Very old devices or blocked graphics: show the still picture instead.
      setCanShow3D(false);
      return;
    }

    const isLessMotionPreferred = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const grassBladeCount = isLightMode ? LIGHT_GRASS_BLADE_COUNT : GRASS_BLADE_COUNT;
    const dropletCount = isLightMode ? LIGHT_DROPLET_COUNT : DROPLET_COUNT;
    const termiteCount = isLightMode ? LIGHT_TERMITE_COUNT : TERMITE_COUNT;

    renderer.setPixelRatio(Math.min(window.devicePixelRatio, isLightMode ? LIGHT_PIXEL_RATIO : 2));
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.1;
    // Shadows are the most expensive part, so light mode skips them.
    renderer.shadowMap.enabled = !isLightMode;
    renderer.shadowMap.type = THREE.PCFShadowMap;
    renderer.domElement.style.display = "block";
    renderer.domElement.style.width = "100%";
    renderer.domElement.style.height = "100%";
    host.appendChild(renderer.domElement);

    const textures: THREE.Texture[] = [];
    function keepTexture<T extends THREE.Texture>(texture: T): T {
      textures.push(texture);
      return texture;
    }

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(38, 4 / 3, 0.1, 200);
    camera.position.copy(START_CAMERA_POSITION);

    // Soft sky light, warm sun with soft shadows, and a cool fill light from the other side.
    scene.add(new THREE.HemisphereLight(0xdfefff, 0x8a6a48, 1.1));
    const sun = new THREE.DirectionalLight(0xfff1dc, 2.6);
    sun.position.set(12, 24, 10);
    sun.castShadow = !isLightMode;
    const shadowDetail = isLightMode ? 1024 : 2048;
    sun.shadow.mapSize.set(shadowDetail, shadowDetail);
    sun.shadow.camera.left = -16;
    sun.shadow.camera.right = 16;
    sun.shadow.camera.top = 16;
    sun.shadow.camera.bottom = -16;
    sun.shadow.camera.near = 1;
    sun.shadow.camera.far = 70;
    sun.shadow.bias = -0.0005;
    sun.shadow.normalBias = 0.02;
    scene.add(sun);
    const fillLight = new THREE.DirectionalLight(0xcfe3ff, 0.6);
    fillLight.position.set(-12, 8, -10);
    scene.add(fillLight);

    // ---- Ground block ----
    const soilSideTexture = keepTexture(createCanvasTexture(1024, 256, drawSoilSide));
    const grassTexture = keepTexture(createCanvasTexture(512, 512, drawGrassTop));
    grassTexture.repeat.set(6, 6);

    const soilGeometry = new THREE.BoxGeometry(SOIL_HALF * 2, -SOIL_BOTTOM, SOIL_HALF * 2);
    // Box faces in order: right, left, top, bottom, front, back.
    const soilWall = new THREE.MeshStandardMaterial({
      map: soilSideTexture,
      transparent: true,
      opacity: SOIL_WALL_OPACITY,
      depthWrite: false,
      roughness: 1,
    });
    const paverTexture = keepTexture(createCanvasTexture(512, 512, drawPaverTop));
    paverTexture.repeat.set(8, 8);
    const paverTop = new THREE.MeshStandardMaterial({ map: paverTexture, roughness: 0.95 });
    const soilBottom = createMaterial(COLORS.soilDark, 1);
    const soilOutside = new THREE.Mesh(soilGeometry, [soilWall, soilWall, paverTop, soilBottom, soilWall, soilWall]);
    soilOutside.position.y = SOIL_BOTTOM / 2;
    soilOutside.renderOrder = RENDER_ORDER.soilWalls;
    soilOutside.castShadow = true;
    soilOutside.receiveShadow = true;
    scene.add(soilOutside);

    // The inside of the far walls, seen through the near walls: solid earth, like a cut-away model.
    const soilInsideWall = new THREE.MeshStandardMaterial({
      map: soilSideTexture,
      color: COLORS.soilInside,
      side: THREE.BackSide,
      roughness: 1,
    });
    const soilInsideDark = new THREE.MeshStandardMaterial({ color: COLORS.soilDark, side: THREE.BackSide, roughness: 1 });
    const soilInside = new THREE.Mesh(soilGeometry, [
      soilInsideWall,
      soilInsideWall,
      soilInsideDark,
      soilInsideDark,
      soilInsideWall,
      soilInsideWall,
    ]);
    soilInside.position.y = SOIL_BOTTOM / 2;
    scene.add(soilInside);

    const shadowFloor = new THREE.Mesh(new THREE.PlaneGeometry(80, 80), new THREE.ShadowMaterial({ opacity: 0.18 }));
    shadowFloor.rotation.x = -Math.PI / 2;
    shadowFloor.position.y = SOIL_BOTTOM - 0.01;
    shadowFloor.receiveShadow = true;
    scene.add(shadowFloor);

    const concreteMaterial = createMaterial(COLORS.slab, 0.9);
    const slab = addBox(scene, concreteMaterial, [SLAB_HALF * 2, SLAB_TOP, SLAB_HALF * 2], [0, SLAB_TOP / 2, 0]);
    slab.receiveShadow = true;
    const pathLength = FRONT_WALL_Z - SLAB_HALF;
    const path = addBox(scene, concreteMaterial, [PATH_HALF_WIDTH * 2, SLAB_TOP - 0.02, pathLength], [
      0,
      (SLAB_TOP - 0.02) / 2,
      SLAB_HALF + pathLength / 2,
    ]);
    path.receiveShadow = true;

    // ---- Compound wall with an open gate ----
    const compoundWallMaterial = createMaterial(COLORS.compoundWall, 0.9);
    const copingMaterial = createMaterial(COLORS.trim, 0.6);
    function addCompoundWall(fromX: number, toX: number, fromZ: number, toZ: number) {
      const width = Math.max(Math.abs(toX - fromX), COMPOUND_WALL_THICKNESS);
      const depth = Math.max(Math.abs(toZ - fromZ), COMPOUND_WALL_THICKNESS);
      const centerX = (fromX + toX) / 2;
      const centerZ = (fromZ + toZ) / 2;
      const wall = addBox(scene, compoundWallMaterial, [width, COMPOUND_WALL_HEIGHT, depth], [centerX, COMPOUND_WALL_HEIGHT / 2, centerZ]);
      const coping = addBox(scene, copingMaterial, [width + 0.08, 0.08, depth + 0.08], [centerX, COMPOUND_WALL_HEIGHT + 0.04, centerZ]);
      [wall, coping].forEach((part) => {
        part.castShadow = true;
        part.receiveShadow = true;
      });
    }
    const wallLine = COMPOUND_WALL_LINE;
    addCompoundWall(-wallLine, wallLine, -wallLine, -wallLine);
    addCompoundWall(-wallLine, -wallLine, -wallLine, FRONT_WALL_Z);
    addCompoundWall(wallLine, wallLine, -wallLine, FRONT_WALL_Z);
    addCompoundWall(-wallLine, -GATE_HALF_WIDTH, FRONT_WALL_Z, FRONT_WALL_Z);
    addCompoundWall(GATE_HALF_WIDTH, wallLine, FRONT_WALL_Z, FRONT_WALL_Z);

    const gatePostMaterial = createMaterial(COLORS.pillar, 0.9);
    [-GATE_HALF_WIDTH, GATE_HALF_WIDTH].forEach((x) => {
      const post = addBox(scene, gatePostMaterial, [0.4, COMPOUND_WALL_HEIGHT + 0.3, 0.4], [x, (COMPOUND_WALL_HEIGHT + 0.3) / 2, FRONT_WALL_Z]);
      post.castShadow = true;
    });
    // One metal gate leaf, swung open into the compound.
    const gateMaterial = new THREE.MeshStandardMaterial({ color: COLORS.rail, roughness: 0.4, metalness: 0.6 });
    const gateLeafLength = GATE_HALF_WIDTH * 2 - 0.4;
    const gateX = GATE_HALF_WIDTH - 0.15;
    const gateStartZ = FRONT_WALL_Z - 0.2;
    [0.15, 0.95].forEach((height) => {
      addBox(scene, gateMaterial, [0.05, 0.06, gateLeafLength], [gateX, height, gateStartZ - gateLeafLength / 2]);
    });
    for (let bar = 0; bar <= 12; bar += 1) {
      addBox(scene, gateMaterial, [0.03, 0.86, 0.03], [gateX, 0.55, gateStartZ - (bar / 12) * gateLeafLength]);
    }

    // ---- Footpath, road and a street light in front of the plot ----
    const roadWidth = SOIL_HALF * 2;
    const footpath = addBox(scene, createMaterial(COLORS.kerb, 0.95), [roadWidth, 0.15, FOOTPATH_END_Z - FRONT_WALL_Z - 0.1], [
      0,
      0.075,
      (FRONT_WALL_Z + 0.1 + FOOTPATH_END_Z) / 2,
    ]);
    footpath.receiveShadow = true;
    const roadDepth = SOIL_HALF - FOOTPATH_END_Z;
    const road = addBox(scene, createMaterial(COLORS.road, 0.85), [roadWidth, 0.04, roadDepth], [0, 0.02, FOOTPATH_END_Z + roadDepth / 2]);
    road.receiveShadow = true;
    const laneMarkMaterial = createMaterial(COLORS.laneMark, 0.6);
    const laneZ = FOOTPATH_END_Z + roadDepth / 2;
    for (let x = -SOIL_HALF + 0.4; x < SOIL_HALF - LANE_MARK_LENGTH; x += LANE_MARK_LENGTH + LANE_MARK_GAP) {
      addBox(scene, laneMarkMaterial, [LANE_MARK_LENGTH, 0.01, 0.1], [x + LANE_MARK_LENGTH / 2, 0.045, laneZ]);
    }

    const poleMaterial = new THREE.MeshStandardMaterial({ color: COLORS.streetLight, roughness: 0.5, metalness: 0.5 });
    const poleBase = new THREE.Vector3(6.5, 0.15, FOOTPATH_END_Z - 0.25);
    const poleTop = poleBase.clone().add(new THREE.Vector3(0, 3.4, 0));
    const armEnd = poleTop.clone().add(new THREE.Vector3(0, 0, 0.9));
    [buildRod(poleBase, poleTop, 0.06, poleMaterial, 10), buildRod(poleTop, armEnd, 0.04, poleMaterial, 8)].forEach((part) => {
      part.castShadow = true;
      scene.add(part);
    });
    const lamp = addBox(
      scene,
      new THREE.MeshStandardMaterial({ color: COLORS.lamp, emissive: COLORS.lamp, emissiveIntensity: 0.6 }),
      [0.3, 0.08, 0.45],
      [armEnd.x, armEnd.y - 0.06, armEnd.z],
    );
    lamp.castShadow = true;

    // ---- Garden beds with grass along the walls ----
    const kerbMaterial = createMaterial(COLORS.kerb, 0.95);
    const bedGrassMaterial = new THREE.MeshStandardMaterial({ map: grassTexture, roughness: 1 });
    GARDEN_BEDS.forEach(([fromX, toX, fromZ, toZ]) => {
      const bed = new THREE.Mesh(
        new THREE.BoxGeometry(toX - fromX, GARDEN_BED_HEIGHT, toZ - fromZ),
        [kerbMaterial, kerbMaterial, bedGrassMaterial, kerbMaterial, kerbMaterial, kerbMaterial],
      );
      bed.position.set((fromX + toX) / 2, GARDEN_BED_HEIGHT / 2, (fromZ + toZ) / 2);
      bed.receiveShadow = true;
      scene.add(bed);
    });

    // Grass blades in the beds, drawn in one go so they stay fast.
    const bladeGeometry = new THREE.ConeGeometry(0.035, 0.32, 3);
    bladeGeometry.translate(0, 0.16, 0);
    const grassBlades = new THREE.InstancedMesh(bladeGeometry, new THREE.MeshStandardMaterial({ roughness: 0.9 }), grassBladeCount);
    const grassRandom = createRandom(11);
    const placer = new THREE.Object3D();
    const bladeColor = new THREE.Color();
    const bedAreas = GARDEN_BEDS.map(([fromX, toX, fromZ, toZ]) => (toX - fromX) * (toZ - fromZ));
    const totalBedArea = bedAreas.reduce((sum, area) => sum + area, 0);
    for (let bladeNumber = 0; bladeNumber < grassBladeCount; bladeNumber += 1) {
      // Bigger beds get more blades, so the grass looks equally thick everywhere.
      let pick = grassRandom() * totalBedArea;
      let bedNumber = 0;
      while (pick > bedAreas[bedNumber] && bedNumber < GARDEN_BEDS.length - 1) {
        pick -= bedAreas[bedNumber];
        bedNumber += 1;
      }
      const [fromX, toX, fromZ, toZ] = GARDEN_BEDS[bedNumber];
      placer.position.set(mix(fromX + 0.08, toX - 0.08, grassRandom()), GARDEN_BED_HEIGHT, mix(fromZ + 0.08, toZ - 0.08, grassRandom()));
      placer.rotation.set((grassRandom() - 0.5) * 0.5, grassRandom() * Math.PI, (grassRandom() - 0.5) * 0.5);
      placer.scale.setScalar(0.7 + grassRandom() * 0.8);
      placer.updateMatrix();
      grassBlades.setMatrixAt(bladeNumber, placer.matrix);
      grassBlades.setColorAt(bladeNumber, bladeColor.setHSL(0.27 + grassRandom() * 0.06, 0.55, 0.28 + grassRandom() * 0.14));
    }
    scene.add(grassBlades);

    const leafMaterial = new THREE.MeshStandardMaterial({ color: COLORS.leaf, roughness: 0.85, flatShading: true });
    const bushRandom = createRandom(5);
    [
      [-8.7, -4],
      [-8.7, 0],
      [-8.7, 4],
      [-2, -8.9],
      [2.5, -8.9],
      [6.5, -8.9],
    ].forEach(([x, z]) => {
      const bush = buildBush(bushRandom, leafMaterial);
      bush.position.set(x, GARDEN_BED_HEIGHT, z);
      scene.add(bush);
    });
    const tree = buildTree(leafMaterial);
    tree.position.set(-8.7, GARDEN_BED_HEIGHT, -8.9);
    scene.add(tree);

    const tileTexture = keepTexture(createCanvasTexture(256, 256, drawFloorTiles));
    tileTexture.repeat.set(1, 1);
    const { building, layers } = buildBuilding(tileTexture);
    scene.add(building);

    let currentLayerMode: LayerMode = "full";
    showLayerRef.current = (mode: LayerMode) => {
      currentLayerMode = mode;
      // The tank is only there while filling; after that it is taken away and the tap is closed.
      setFillingState(mode === "filling");
      const isOpen = mode !== "full" && mode !== "filling";
      layers.upper.visible = !isOpen;
      layers.groundWalls.visible = mode !== "pipesOnly";
      layers.base.visible = mode !== "pipesOnly";
      // Before flooring: no tiles, so the pipes lying in their trench are in full view.
      layers.tiles.visible = mode !== "beforeFloor" && mode !== "pipesOnly";
      // After flooring: the strips over the pipes become normal tiles, like the finished home.
      const stripMaterial = mode === "afterFloor" ? layers.solidTileMaterial : layers.glassTileMaterial;
      layers.tileStrips.forEach((strip) => {
        strip.material = stripMaterial;
      });
    };

    // ---- Pipes under the floor tiles: one loop along the walls of each room, joined through the inside walls ----
    const roomEdgeNear = PARTITION_THICKNESS / 2 + PIPE_WALL_GAP;
    const roomEdgeFar = BUILDING_HALF - WALL_THICKNESS - PIPE_WALL_GAP;
    const roomSides: [number, number][] = [
      [1, 1],
      [-1, 1],
      [-1, -1],
      [1, -1],
    ];
    const roomLoops = roomSides.map(([sideX, sideZ]) => [
      new THREE.Vector3(sideX * roomEdgeNear, PIPE_Y, sideZ * roomEdgeNear),
      new THREE.Vector3(sideX * roomEdgeFar, PIPE_Y, sideZ * roomEdgeNear),
      new THREE.Vector3(sideX * roomEdgeFar, PIPE_Y, sideZ * roomEdgeFar),
      new THREE.Vector3(sideX * roomEdgeNear, PIPE_Y, sideZ * roomEdgeFar),
    ]);
    const roomPipes: PipePiece[] = roomLoops.flatMap((loop) =>
      loop.map((corner, cornerNumber): PipePiece => [corner, loop[(cornerNumber + 1) % loop.length]]),
    );
    // Short pipes through the inside walls carry the medicine from room to room.
    const linkSpot = (roomEdgeNear + roomEdgeFar) / 2;
    const linkPipes: PipePiece[] = [
      [new THREE.Vector3(roomEdgeNear, PIPE_Y, linkSpot), new THREE.Vector3(-roomEdgeNear, PIPE_Y, linkSpot)],
      [new THREE.Vector3(-linkSpot, PIPE_Y, roomEdgeNear), new THREE.Vector3(-linkSpot, PIPE_Y, -roomEdgeNear)],
      [new THREE.Vector3(-roomEdgeNear, PIPE_Y, -linkSpot), new THREE.Vector3(roomEdgeNear, PIPE_Y, -linkSpot)],
    ];
    // Injection point on the outside of the right wall, where the hose from the tank connects.
    const injectionTop = new THREE.Vector3(BUILDING_HALF + 0.4, PLINTH_TOP + 0.25, INJECTION_Z);
    const injectionBottom = new THREE.Vector3(BUILDING_HALF + 0.4, PIPE_Y, INJECTION_Z);
    const entryPipes: PipePiece[] = [
      [injectionTop, injectionBottom],
      [injectionBottom, new THREE.Vector3(roomEdgeFar, PIPE_Y, INJECTION_Z)],
    ];

    const pipeHoleTexture = keepTexture(createCanvasTexture(64, 32, drawPipeHoles));
    const liquidTexture = keepTexture(createCanvasTexture(32, 64, drawLiquid));
    const liquidTextures: THREE.Texture[] = [];
    const couplingMaterial = new THREE.MeshStandardMaterial({ color: COLORS.coupling, roughness: 0.4 });
    const glowMaterial = new THREE.MeshStandardMaterial({
      color: COLORS.medicine,
      emissive: COLORS.medicine,
      emissiveIntensity: 0.35,
      transparent: true,
      opacity: 0.2,
      depthWrite: false,
    });

    function addSeeThrough(object: THREE.Mesh, renderOrder: number = RENDER_ORDER.medicineGlow) {
      object.renderOrder = renderOrder;
      scene.add(object);
    }

    /**
     * A see-through pipe with blue liquid flowing inside, from `from` to `to`.
     * The pipe is drawn half see-through so visitors can watch the medicine move, as in a teaching model.
     */
    function addPipeWithLiquid([from, to]: PipePiece, hasHoles: boolean) {
      const length = from.distanceTo(to);

      const flowTexture = keepTexture(liquidTexture.clone());
      flowTexture.repeat.set(1, Math.max(1, Math.round(length / LIQUID_PATTERN_LENGTH)));
      flowTexture.needsUpdate = true;
      liquidTextures.push(flowTexture);
      const liquidMaterial = new THREE.MeshStandardMaterial({
        map: flowTexture,
        emissive: COLORS.liquidGlow,
        emissiveIntensity: 0.4,
        roughness: 0.2,
      });
      scene.add(buildRod(from, to, PIPE_RADIUS * 0.72, liquidMaterial, 12));

      const shellMaterial = new THREE.MeshStandardMaterial({
        color: COLORS.pipeShell,
        roughness: 0.25,
        transparent: true,
        opacity: 0.45,
        depthWrite: false,
      });
      if (hasHoles) {
        // Each pipe gets its own copy of the hole pattern, so the holes stay evenly spaced.
        const holeTexture = keepTexture(pipeHoleTexture.clone());
        holeTexture.repeat.set(1, Math.max(1, Math.round(length / PIPE_HOLE_SPACING)));
        holeTexture.needsUpdate = true;
        shellMaterial.map = holeTexture;
      }
      addSeeThrough(buildRod(from, to, PIPE_RADIUS, shellMaterial, 16), RENDER_ORDER.pipeShell);

      const joint = new THREE.Mesh(new THREE.SphereGeometry(PIPE_RADIUS * 1.25, 12, 12), couplingMaterial);
      joint.position.copy(to);
      scene.add(joint);
    }

    entryPipes.forEach((piece) => addPipeWithLiquid(piece, false));
    linkPipes.forEach((piece) => addPipeWithLiquid(piece, false));
    roomPipes.forEach((piece) => {
      addPipeWithLiquid(piece, true);
      // Medicine soaked into the sand around the pipe.
      addSeeThrough(buildRod(piece[0], piece[1], GLOW_RADIUS, glowMaterial, 12));
    });

    // ---- The tap: it stays on the pipe for ever. Closed with a cap after filling, opened again to refill later. ----
    const valve = new THREE.Group();
    valve.position.copy(injectionTop);
    const valveMaterial = new THREE.MeshStandardMaterial({ color: COLORS.valve, roughness: 0.35, metalness: 0.6 });
    valve.add(new THREE.Mesh(new THREE.BoxGeometry(0.36, 0.3, 0.36), valveMaterial));

    // The nozzle points outwards, where the hose from the tank connects.
    const nozzle = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.11, 0.4, 16), valveMaterial);
    nozzle.rotation.z = Math.PI / 2;
    nozzle.position.x = 0.3;
    valve.add(nozzle);
    const nozzleCap = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.16, 0.12, 16), createMaterial(COLORS.valveCap, 0.4));
    nozzleCap.rotation.z = Math.PI / 2;
    nozzleCap.position.x = 0.54;
    valve.add(nozzleCap);

    // The handle lies across the pipe when the tap is closed and points along it when open.
    const valveHandle = new THREE.Group();
    valveHandle.position.y = 0.2;
    const handleMaterial = createMaterial(COLORS.valveHandle, 0.45);
    valveHandle.add(new THREE.Mesh(new THREE.BoxGeometry(0.75, 0.07, 0.07), handleMaterial));
    [-0.375, 0.375].forEach((x) => {
      const knob = new THREE.Mesh(new THREE.SphereGeometry(0.07, 12, 12), handleMaterial);
      knob.position.x = x;
      valveHandle.add(knob);
    });
    valve.add(valveHandle);
    valve.traverse((object) => {
      if (object instanceof THREE.Mesh) object.castShadow = true;
    });
    scene.add(valve);

    // The tank and its hose are only there while filling.
    const fillingParts = new THREE.Group();
    scene.add(fillingParts);

    let isFilling = false;
    function setFillingState(shouldFill: boolean) {
      isFilling = shouldFill;
      fillingParts.visible = shouldFill;
      nozzleCap.visible = !shouldFill;
      valveHandle.rotation.z = shouldFill ? Math.PI / 2 : 0;
    }
    setFillingState(false);

    // The soil under the building, soaked with medicine: termites stop when they reach it.
    const treatedSoil = new THREE.Mesh(
      new THREE.BoxGeometry(TREATED_SOIL_HALF * 2, TREATED_SOIL_DEPTH, TREATED_SOIL_HALF * 2),
      glowMaterial,
    );
    treatedSoil.position.y = -TREATED_SOIL_DEPTH / 2;
    addSeeThrough(treatedSoil, RENDER_ORDER.treatedSoil);

    const drum = buildDrum();
    drum.position.copy(DRUM_SPOT);
    fillingParts.add(drum);

    const hoseCurve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(DRUM_SPOT.x + 0.05, 1.3, DRUM_SPOT.z),
      new THREE.Vector3(DRUM_SPOT.x + 0.4, 1.7, DRUM_SPOT.z - 1.2),
      new THREE.Vector3(injectionTop.x + 1.5, injectionTop.y + 0.25, injectionTop.z + 0.5),
      injectionTop.clone().add(new THREE.Vector3(0.62, 0, 0)),
    ]);
    const hose = new THREE.Mesh(new THREE.TubeGeometry(hoseCurve, 40, 0.05, 8), createMaterial(COLORS.hose, 0.6));
    hose.castShadow = true;
    fillingParts.add(hose);

    // Droplets seeping out of the holes, drawn in one go.
    const droplets = buildDroplets(roomPipes, dropletCount);
    const dropletMesh = new THREE.InstancedMesh(
      new THREE.SphereGeometry(1, 8, 8),
      new THREE.MeshStandardMaterial({
        color: COLORS.droplet,
        emissive: COLORS.medicine,
        emissiveIntensity: 0.6,
        transparent: true,
        opacity: 0.85,
        depthWrite: false,
      }),
      dropletCount,
    );
    addSeeThrough(dropletMesh, RENDER_ORDER.droplets);

    function placeDroplets(time: number) {
      droplets.forEach((droplet, dropletNumber) => {
        const life = (time / DROPLET_LIFE_SECONDS + droplet.phase) % 1;
        placer.position.copy(droplet.start).addScaledVector(droplet.direction, PIPE_RADIUS + life * DROPLET_SPREAD);
        placer.rotation.set(0, 0, 0);
        // Droplets shrink as they soak into the soil.
        placer.scale.setScalar(0.01 + (1 - life) * 0.035);
        placer.updateMatrix();
        dropletMesh.setMatrixAt(dropletNumber, placer.matrix);
      });
      dropletMesh.instanceMatrix.needsUpdate = true;
    }

    function moveLiquid(time: number) {
      const shift = (time * LIQUID_SPEED) / LIQUID_PATTERN_LENGTH;
      liquidTextures.forEach((texture) => {
        texture.offset.y = -(shift % 1);
      });
    }

    // Walls, gate, road marks and the like: many small solid meshes become a few big ones.
    // The building is taken out for a moment: its layers must stay separate so the view buttons can hide them.
    const unmergedParts = [building, valve, fillingParts];
    scene.remove(...unmergedParts);
    mergeSolidMeshes(scene);
    scene.add(...unmergedParts);

    // ---- Termites ----
    const termiteBodyGeometry = new THREE.SphereGeometry(1, 16, 12);
    const termiteLegGeometry = new THREE.CylinderGeometry(0.01, 0.008, 0.26, 5);
    termiteLegGeometry.translate(0, -0.13, 0);
    const termiteFeelerGeometry = new THREE.CylinderGeometry(0.006, 0.006, 0.24, 4);
    termiteFeelerGeometry.translate(0, 0.12, 0);
    const termiteJawGeometry = new THREE.ConeGeometry(0.02, 0.09, 5);

    const termites: Termite[] = buildTermiteTracks(termiteCount).map((track) => {
      const termite = buildTermite(termiteBodyGeometry, termiteLegGeometry, termiteFeelerGeometry, termiteJawGeometry);
      scene.add(termite.group);
      return { track, ...termite };
    });

    function placeTermites(time: number) {
      termites.forEach(({ track, group, bodyMaterial, headMaterial, legs }) => {
        const cycleShare = (time / TERMITE_CYCLE_SECONDS + track.phase) % 1;
        const walkShare = Math.min(cycleShare / WALKING_SHARE, 1);
        const isBlocked = cycleShare >= WALKING_SHARE;

        let opacity = 1;
        if (cycleShare < FADE_IN_END) opacity = cycleShare / FADE_IN_END;
        if (cycleShare > FADE_OUT_START) opacity = (1 - cycleShare) / (1 - FADE_OUT_START);

        group.position.set(
          mix(track.start.x, track.end.x, walkShare),
          mix(track.start.y, track.end.y, walkShare) + (isBlocked ? 0 : Math.abs(Math.sin(time * 16 + track.phase * 20)) * 0.02),
          mix(track.start.z, track.end.z, walkShare),
        );
        group.quaternion.copy(track.facing);

        // Legs swing while walking and stop once the termite is blocked.
        legs.forEach((leg) => {
          const swing = isBlocked ? 0 : Math.sin(time * 16 + leg.userData.step) * 0.35;
          leg.rotation.z = leg.userData.forward + swing;
        });

        bodyMaterial.color.set(isBlocked ? COLORS.stoppedBody : COLORS.termiteBody);
        headMaterial.color.set(isBlocked ? COLORS.stoppedHead : COLORS.termiteHead);
        bodyMaterial.opacity = opacity;
        headMaterial.opacity = opacity;
      });
    }

    // ---- Name tags: each follows its part on screen as the scene turns ----
    const labelledTermite = termites[LABELLED_TERMITE_NUMBER];
    const termiteTagSpot = new THREE.Vector3();
    const tagSpot = new THREE.Vector3();
    const tagSpots: Record<PartKey, () => THREE.Vector3> = {
      building: () => tagSpot.set(0, currentLayerMode === "full" ? ROOF_TOP + 0.8 : PLINTH_TOP + FLOOR_HEIGHT, BUILDING_HALF),
      pipe: () => tagSpot.set(1.6, PIPE_Y + PIPE_RADIUS, roomEdgeFar),
      medicine: () => tagSpot.set(TREATED_SOIL_HALF, -0.5, -1.2),
      termite: () => termiteTagSpot.copy(labelledTermite.group.position).setY(labelledTermite.group.position.y + 0.35),
      barrel: () => tagSpot.set(DRUM_SPOT.x, DRUM_SPOT.y + 1.4, DRUM_SPOT.z),
      tap: () => tagSpot.set(injectionTop.x + 0.2, injectionTop.y + 0.75, injectionTop.z),
    };
    const onScreen = new THREE.Vector3();
    let hostWidth = 0;
    let hostHeight = 0;

    /** True when the lawn on top of the soil hides this underground spot from the camera. */
    function isHiddenByLawn(spot: THREE.Vector3): boolean {
      if (spot.y >= 0 || camera.position.y <= 0) return false;
      const share = camera.position.y / (camera.position.y - spot.y);
      const crossX = mix(camera.position.x, spot.x, share);
      const crossZ = mix(camera.position.z, spot.z, share);
      return Math.abs(crossX) < SOIL_HALF && Math.abs(crossZ) < SOIL_HALF;
    }

    function placeNameTags() {
      PART_KEYS.forEach((partKey, partNumber) => {
        const tag = labelRefs.current[partNumber];
        if (!tag) return;

        const spot = tagSpots[partKey]();
        onScreen.copy(spot).project(camera);
        const x = ((onScreen.x + 1) / 2) * hostWidth;
        const y = ((1 - onScreen.y) / 2) * hostHeight;
        const isTurnedOff =
          (partKey === "building" && currentLayerMode === "pipesOnly") || (partKey === "barrel" && currentLayerMode !== "filling");
        const isInFront = onScreen.z < 1 && !isHiddenByLawn(spot) && !isTurnedOff;
        const opacity = partKey === "termite" ? labelledTermite.bodyMaterial.opacity : 1;
        tag.style.transform = `translate(${x}px, ${y}px) translate(-50%, -100%)`;
        tag.style.opacity = isInFront ? String(opacity) : "0";
      });
    }

    // ---- Moving around with the mouse or finger ----
    const controls = new OrbitControls(camera, renderer.domElement);
    controls.target.copy(LOOK_AT_POINT);
    controls.enableDamping = true;
    controls.dampingFactor = 0.08;
    // Zoom with the + and - buttons, not the mouse wheel, so the wheel never traps the page scroll.
    controls.enableZoom = false;
    controls.enablePan = false;
    controls.minPolarAngle = 0.3;
    controls.maxPolarAngle = 1.45;
    controls.autoRotate = !isLessMotionPreferred;
    controls.autoRotateSpeed = AUTO_TURN_SPEED;
    // On phones the page still scrolls up and down, and a sideways drag turns the building.
    renderer.domElement.style.touchAction = "pan-y";
    controls.update();

    let resumeTimer: ReturnType<typeof setTimeout> | undefined;

    function stopAutoTurn() {
      controls.autoRotate = false;
      clearTimeout(resumeTimer);
      setHasInteracted(true);
      setIsDragging(true);
      setIsTourPlaying(false);
    }

    function resumeAutoTurnLater() {
      setIsDragging(false);
      if (isLessMotionPreferred) return;
      clearTimeout(resumeTimer);
      resumeTimer = setTimeout(() => {
        controls.autoRotate = true;
      }, AUTO_TURN_RESUME_DELAY_IN_MS);
    }

    controls.addEventListener("start", stopAutoTurn);
    controls.addEventListener("end", resumeAutoTurnLater);

    zoomRef.current = (factor: number) => {
      const offset = camera.position.clone().sub(controls.target).multiplyScalar(factor);
      offset.setLength(THREE.MathUtils.clamp(offset.length(), MIN_CAMERA_DISTANCE, MAX_CAMERA_DISTANCE));
      camera.position.copy(controls.target).add(offset);
      setHasInteracted(true);
    };

    resetRef.current = () => {
      camera.position.copy(START_CAMERA_POSITION);
      controls.target.copy(LOOK_AT_POINT);
      controls.autoRotate = !isLessMotionPreferred;
      controls.update();
    };

    function fitToHost() {
      hostWidth = host?.clientWidth ?? 0;
      hostHeight = host?.clientHeight ?? 0;
      if (!hostWidth || !hostHeight) return;

      renderer.setSize(hostWidth, hostHeight, false);
      camera.aspect = hostWidth / hostHeight;
      camera.updateProjectionMatrix();
    }

    const resizeObserver = new ResizeObserver(fitToHost);
    resizeObserver.observe(host);
    fitToHost();

    // Only draw while the scene is on screen, to save the phone's battery.
    let isInView = false;
    const viewObserver = new IntersectionObserver(([entry]) => {
      isInView = entry.isIntersecting;
    });
    viewObserver.observe(host);

    let frameId = 0;
    const startTime = performance.now();

    let lastDrawTime = 0;
    let minimumFrameGap = isLightMode ? 1000 / LIGHT_MODE_FRAMES_PER_SECOND - 2 : 0;

    /** Turns off the expensive extras while the scene is running. Used when the device turns out to be slow. */
    function switchToLightMode() {
      isLightMode = true;
      renderer.shadowMap.enabled = false;
      sun.castShadow = false;
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, LIGHT_PIXEL_RATIO));
      fitToHost();
      minimumFrameGap = 1000 / LIGHT_MODE_FRAMES_PER_SECOND - 2;
      grassBlades.count = Math.min(grassBlades.count, LIGHT_GRASS_BLADE_COUNT);
      dropletMesh.count = Math.min(dropletMesh.count, LIGHT_DROPLET_COUNT);
      termites.forEach((termite, termiteNumber) => {
        termite.group.visible = termiteNumber < LIGHT_TERMITE_COUNT;
      });
    }

    // Times the first frames. A slow device is switched to light mode once, a smooth one is left alone.
    let measuredGapTotal = 0;
    let measuredFrameCount = 0;
    let isMeasuring = !isLightMode;

    function measureSpeed(gap: number) {
      if (gap > LONGEST_COUNTED_FRAME_GAP_IN_MS) return;
      measuredGapTotal += gap;
      measuredFrameCount += 1;
      if (measuredFrameCount < FRAMES_TO_MEASURE) return;

      isMeasuring = false;
      const framesPerSecond = 1000 / (measuredGapTotal / measuredFrameCount);
      if (framesPerSecond < MINIMUM_SMOOTH_FRAMES_PER_SECOND) switchToLightMode();
    }

    // The medicine flows only while the tap is open. Once the pipes are full and the tap is closed, it stands still.
    let liquidFlowTime = 0;

    function drawFrame(now: number) {
      frameId = requestAnimationFrame(drawFrame);
      if (!isInView || now - lastDrawTime < minimumFrameGap) return;
      if (isMeasuring && lastDrawTime > 0) measureSpeed(now - lastDrawTime);
      const secondsSinceLastDraw = Math.min(now - lastDrawTime, 100) / 1000;
      lastDrawTime = now;
      if (isFilling && !isLessMotionPreferred) liquidFlowTime += secondsSinceLastDraw;

      const time = isLessMotionPreferred ? STILL_TIME : (now - startTime) / 1000;
      placeTermites(time);
      moveLiquid(liquidFlowTime);
      placeDroplets(time);
      // The soaked medicine gently pulses, so it reads as active.
      glowMaterial.opacity = 0.18 + Math.sin(time * 2) * 0.04;
      controls.update();
      renderer.render(scene, camera);
      placeNameTags();
    }

    frameId = requestAnimationFrame(drawFrame);

    return () => {
      cancelAnimationFrame(frameId);
      clearTimeout(resumeTimer);
      resizeObserver.disconnect();
      viewObserver.disconnect();
      controls.dispose();

      scene.traverse((object) => {
        if (!(object instanceof THREE.Mesh)) return;
        object.geometry.dispose();
        const materials = Array.isArray(object.material) ? object.material : [object.material];
        materials.forEach((material) => material.dispose());
      });
      textures.forEach((texture) => texture.dispose());
      renderer.dispose();
      renderer.domElement.remove();
    };
  }, []);

  useEffect(() => {
    showLayerRef.current(layerMode);
  }, [layerMode]);

  // Auto tour: moves to the next view every few seconds while the scene is on screen, until the visitor takes over.
  useEffect(() => {
    const host = hostRef.current;
    if (!isTourPlaying || !host || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let isOnScreen = false;
    const viewObserver = new IntersectionObserver(([entry]) => {
      isOnScreen = entry.isIntersecting;
    });
    viewObserver.observe(host);

    const timer = setInterval(() => {
      if (!isOnScreen) return;
      setLayerMode((current) => LAYER_MODES[(LAYER_MODES.indexOf(current) + 1) % LAYER_MODES.length]);
    }, TOUR_SECONDS_PER_VIEW * 1000);

    return () => {
      clearInterval(timer);
      viewObserver.disconnect();
    };
  }, [isTourPlaying]);

  if (!canShow3D) {
    return (
      <>
        {fallback}
        {actions && <div className="mt-3">{actions}</div>}
      </>
    );
  }

  const buttonClassName =
    "flex h-10 w-10 items-center justify-center rounded-full bg-white/90 text-xl font-bold text-brand-800 shadow-md ring-1 ring-brand-900/10 backdrop-blur transition duration-300 ease-smooth hover:bg-accent-400 hover:text-brand-950 active:scale-95";

  return (
    <div className="relative overflow-hidden rounded-3xl bg-linear-to-b from-sky-200 via-sky-50 to-white shadow-lift ring-1 ring-brand-900/10">
      <div
        ref={hostRef}
        role="img"
        aria-label={description}
        className={`aspect-4/3 w-full select-none ${isDragging ? "cursor-grabbing" : "cursor-grab"}`}
      />

      {/* Name tags. Their place on screen is set on every frame by the scene, so they stay on their part while it turns. */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
        {PART_KEYS.map((partKey, partNumber) => (
          <span
            key={partKey}
            ref={(element) => {
              labelRefs.current[partNumber] = element;
            }}
            className="absolute left-0 top-0 flex flex-col items-center opacity-0"
          >
            <span className="whitespace-nowrap rounded-full bg-white/95 px-2 py-0.5 text-[10px] font-semibold text-brand-900 shadow-md ring-1 ring-brand-900/10 sm:text-xs">
              {labels.parts[partKey]}
            </span>
            <span className="h-3 w-px bg-brand-900/60" />
            <span className="h-2 w-2 rounded-full bg-accent-400 ring-2 ring-white" />
          </span>
        ))}
      </div>

      {/* View buttons: open up the building step by step, down to only the pipes. They also play by themselves as a tour. */}
      <div
        role="group"
        className="absolute inset-x-3 top-3 flex items-center gap-1.5 overflow-x-auto pb-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
      >
        <span className="flex shrink-0 items-center gap-1 rounded-full bg-brand-900/85 px-3 py-1.5 text-xs font-semibold text-white shadow-md sm:text-sm">
          <span aria-hidden="true">👁</span>
          {labels.seeInside}
        </span>
        {LAYER_MODES.map((mode) => {
          const isActive = mode === layerMode;
          return (
            <button
              key={mode}
              type="button"
              aria-pressed={isActive}
              onClick={() => {
                setLayerMode(mode);
                setIsTourPlaying(false);
                setHasInteracted(true);
              }}
              className={`shrink-0 rounded-full px-3 py-1.5 text-xs font-semibold shadow-md ring-1 transition duration-300 ease-smooth active:scale-95 sm:text-sm ${
                isActive
                  ? "bg-brand-700 text-white ring-brand-800"
                  : "bg-white/90 text-brand-800 ring-brand-900/10 backdrop-blur hover:bg-accent-400 hover:text-brand-950"
              }`}
            >
              {labels.layers[mode]}
            </button>
          );
        })}
        <button
          type="button"
          aria-label={isTourPlaying ? labels.pauseTour : labels.playTour}
          title={isTourPlaying ? labels.pauseTour : labels.playTour}
          onClick={() => setIsTourPlaying((isPlaying) => !isPlaying)}
          className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-accent-400 text-xs font-bold text-brand-950 shadow-md transition duration-300 ease-smooth hover:bg-accent-500 active:scale-95"
        >
          {isTourPlaying ? "❚❚" : "▶"}
        </button>
      </div>

      {/* Says in one sentence what the current view shows. */}
      <p
        aria-live="polite"
        className="pointer-events-none absolute left-3 top-14 max-w-[calc(100%-5rem)] rounded-2xl bg-brand-900/85 px-3 py-1.5 text-xs font-medium text-white shadow-md sm:text-sm"
      >
        {labels.layerCaptions[layerMode]}
      </p>

      {/* Tells visitors the scene can be turned. It fades away once they try it. */}
      <p
        className={`pointer-events-none absolute left-3 top-[6.5rem] flex items-center gap-2 rounded-full bg-white/90 px-3 py-1.5 text-xs font-semibold text-brand-800 shadow-md ring-1 ring-brand-900/10 transition-opacity duration-700 sm:text-sm ${
          hasInteracted ? "opacity-0" : "opacity-100"
        }`}
      >
        <span aria-hidden="true" className="text-base">
          ✥
        </span>
        {labels.dragHint}
      </p>

      {actions && <div className="absolute bottom-3 left-3 right-16 sm:right-auto">{actions}</div>}

      <div className="absolute bottom-3 right-3 flex flex-col gap-2">
        <button type="button" aria-label={labels.zoomIn} title={labels.zoomIn} onClick={() => zoomRef.current(ZOOM_STEP)} className={buttonClassName}>
          +
        </button>
        <button type="button" aria-label={labels.zoomOut} title={labels.zoomOut} onClick={() => zoomRef.current(1 / ZOOM_STEP)} className={buttonClassName}>
          −
        </button>
        <button type="button" aria-label={labels.reset} title={labels.reset} onClick={() => resetRef.current()} className={buttonClassName}>
          ⟲
        </button>
      </div>
    </div>
  );
}
