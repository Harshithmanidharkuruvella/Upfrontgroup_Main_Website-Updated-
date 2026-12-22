import { Color, Euler, Matrix4, Quaternion, Vector3 } from "three";

/** Forty-eight slabs, and the shapes they can take. */
export const SLAB_COUNT = 48;

export type Pose = { position: Vector3; rotation: Quaternion; scale: Vector3; color: Color };
export type Formation = { poses: Pose[]; tilt: Euler; spin: number; axis: "y" | "z" };

const INK = "#0b2c3b";
const DEEP = "#1b5468";
const TEAL = "#3f8aa0";
const SKY = "#8fcbdc";
const ICE = "#eaf7fb";
const RAMP = [INK, DEEP, TEAL, SKY, ICE].map((hex) => new Color(hex));

/** Colour at 0-1 along the brand ramp, dark to light. */
function ramp(at: number) {
  const scaled = Math.min(Math.max(at, 0), 1) * (RAMP.length - 1);
  const index = Math.min(Math.floor(scaled), RAMP.length - 2);
  return RAMP[index].clone().lerp(RAMP[index + 1], scaled - index);
}

/** Repeatable 0-1 noise, so every visit gets the same composition. */
const random = (seed: number) => {
  const value = Math.sin(seed * 127.1 + 311.7) * 43758.5453;
  return value - Math.floor(value);
};

const turn = (x: number, y: number, z: number, order: "XYZ" | "ZYX" | "ZXY" = "XYZ") =>
  new Quaternion().setFromEuler(new Euler(x, y, z, order));

const make = (tilt: [number, number, number], spin: number, pose: (i: number) => Pose, axis: "y" | "z" = "y"): Formation => ({
  poses: Array.from({ length: SLAB_COUNT }, (_, i) => pose(i)),
  tilt: new Euler(...tilt),
  spin,
  axis,
});

/** A turbine of blades: all the disciplines turning as one. */
export const turbine = make([-0.62, 0.5, 0], 0.16, (i) => {
  const angle = (i / SLAB_COUNT) * Math.PI * 2;
  return {
    position: new Vector3(Math.cos(angle) * 2.65, Math.sin(angle) * 2.65, 0),
    rotation: turn(0, 0, angle - Math.PI / 2).multiply(turn(0, 1.12, 0)),
    scale: new Vector3(1.05, 2.1, 0.55),
    color: ramp(0.62 + 0.36 * Math.sin(angle * 2 - 0.6)),
  };
}, "z");

/** The same blades thrown wide, so the camera falls through the middle. */
export const tunnel = make([0, 0, 0], 0.5, (i) => {
  const angle = (i / SLAB_COUNT) * Math.PI * 2;
  const radius = 6.6 + (i % 4) * 0.9;
  return {
    position: new Vector3(Math.cos(angle) * radius, Math.sin(angle) * radius, (i % 6) * 1.5),
    rotation: turn(0, 0, angle - Math.PI / 2).multiply(turn(0.9, 0.2, 0)),
    scale: new Vector3(1.5, 2.6, 0.55),
    color: ramp(0.25 + random(i) * 0.6),
  };
}, "z");

const loose = make([0.2, -0.4, 0], 0.05, (i) => {
  const angle = random(i) * Math.PI * 2;
  const height = (random(i + 50) - 0.5) * 7;
  const radius = 2.4 + random(i + 90) * 3;
  return {
    position: new Vector3(Math.cos(angle) * radius, height, Math.sin(angle) * radius),
    rotation: turn(random(i + 1) * 6, random(i + 2) * 6, random(i + 3) * 6),
    scale: new Vector3(0.42, 0.42, 0.6),
    color: ramp(random(i + 7)),
  };
});

/** Technology: a system in three layers, lifted apart. */
const layers = make([0.58, 0.72, 0], 0.07, (i) => {
  const layer = Math.floor(i / 16);
  const column = i % 4;
  const row = Math.floor((i % 16) / 4);
  const raised = random(i + 21) > 0.72 ? 0.16 : 0;
  return {
    position: new Vector3((column - 1.5) * 0.98, (layer - 1) * 1.35 + raised, (row - 1.5) * 0.98),
    rotation: turn(Math.PI / 2, 0, 0),
    scale: new Vector3(0.9, 0.9, raised ? 2.2 : 1),
    color: raised ? ramp(1) : ramp(0.12 + layer * 0.3),
  };
});

/** Marketing: a message leaving the centre in every direction. */
const burst = make([0.2, 0, 0.15], 0.14, (i) => {
  const y = 1 - ((i + 0.5) / SLAB_COUNT) * 2;
  const ring = Math.sqrt(1 - y * y);
  const angle = i * Math.PI * (3 - Math.sqrt(5));
  const direction = new Vector3(Math.cos(angle) * ring, y, Math.sin(angle) * ring);
  const reach = i % 3 === 0 ? 2.75 : 2.05;
  // Each slab stands on end, pointing away from the centre.
  return {
    position: direction.clone().multiplyScalar(reach),
    rotation: new Quaternion().setFromUnitVectors(new Vector3(0, 1, 0), direction),
    scale: new Vector3(0.34, i % 3 === 0 ? 1.5 : 1.05, 1.1),
    color: ramp(i % 3 === 0 ? 0.95 : 0.2 + random(i) * 0.45),
  };
});

/** Design: a swatch book fanned open. */
const swatches = make([-0.42, 0.42, 0.1], 0, (i) => {
  const at = i / (SLAB_COUNT - 1);
  const angle = (0.5 - at) * Math.PI * 1.5;
  return {
    position: new Vector3(-Math.sin(angle) * 1.6, Math.cos(angle) * 1.6 - 0.65, (at - 0.5) * 2.2),
    rotation: turn(0, 0, angle).multiply(turn(0, 0.22, 0)),
    scale: new Vector3(0.7, 2.35, 0.36),
    color: ramp(at),
  };
});

/** Strategy: a skyline that climbs. */
const skyline = make([0.42, -0.68, 0], 0, (i) => {
  const column = i % 8;
  const row = Math.floor(i / 8);
  const climb = (column / 7) * 0.68 + (1 - row / 5) * 0.32;
  const height = 0.22 + 3.7 * Math.pow(climb, 2) * (0.78 + random(i + 4) * 0.3);
  return {
    position: new Vector3((column - 3.5) * 0.6, height / 2 - 1.75, (row - 2.5) * 0.6),
    rotation: turn(0, 0, 0),
    scale: new Vector3(0.52, height, 5.2),
    color: ramp(0.05 + climb * 0.95),
  };
});

/** Team: two rings, linked. */
const links = make([0.35, 0.5, 0.32], 0.1, (i) => {
  const first = i < 24;
  const angle = ((i % 24) / 24) * Math.PI * 2;
  const radial = new Vector3(Math.cos(angle), Math.sin(angle), 0);
  const tangent = new Vector3(-Math.sin(angle), Math.cos(angle), 0);
  const axis = new Vector3(0, 0, 1);
  if (!first) for (const vector of [radial, tangent, axis]) vector.applyAxisAngle(new Vector3(1, 0, 0), Math.PI / 2);
  return {
    position: radial.clone().multiplyScalar(2).add(new Vector3(first ? -1.05 : 1.05, 0, 0)),
    rotation: new Quaternion().setFromRotationMatrix(new Matrix4().makeBasis(radial, axis.clone().negate(), tangent)),
    scale: new Vector3(0.7, 0.9, 3),
    color: first ? ramp(0.18 + 0.2 * Math.sin(angle)) : ramp(0.86 + 0.14 * Math.sin(angle)),
  };
});

/** Index 0 is before the first service; service n rests on index n. */
export const SERVICE_FORMATIONS = [loose, layers, burst, swatches, skyline, links];
export const HERO_FORMATIONS = [turbine, tunnel];
