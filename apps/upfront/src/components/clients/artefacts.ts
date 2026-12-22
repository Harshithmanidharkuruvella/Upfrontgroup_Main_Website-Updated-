import * as THREE from "three";
import { SimplexNoise } from "three/examples/jsm/math/SimplexNoise.js";

/** One object per client story. `animate` gets seconds, and how present the object is (0-1). */
export type Artefact = { object: THREE.Group; animate: (seconds: number, presence: number) => void };

const INK = "#0a2430";
const TEAL = "#2f7a91";
const SKY = "#8fcbdc";
const ICE = "#e9f5f9";

const random = (seed: number) => {
  const value = Math.sin(seed * 127.1 + 311.7) * 43758.5453;
  return value - Math.floor(value);
};
const smoothstep = THREE.MathUtils.smoothstep;

function mesh(geometry: THREE.BufferGeometry, material: THREE.Material, parent: THREE.Object3D) {
  const item = new THREE.Mesh(geometry, material);
  item.castShadow = true;
  item.receiveShadow = true;
  parent.add(item);
  return item;
}

/** Revolves a profile whose corners are rounded. Points are [radius, height, corner radius]. */
function turned(points: [number, number, number?][], segments = 96) {
  const path = new THREE.Path();
  points.forEach(([x, y, corner = 0], i) => {
    const here = new THREE.Vector2(x, y);
    if (i === 0) {
      path.moveTo(x, y);
      return;
    }
    if (!corner || i === points.length - 1) {
      path.lineTo(x, y);
      return;
    }
    const before = new THREE.Vector2(points[i - 1][0], points[i - 1][1]);
    const after = new THREE.Vector2(points[i + 1][0], points[i + 1][1]);
    const start = here.clone().add(before.sub(here).setLength(corner));
    const end = here.clone().add(after.sub(here).setLength(corner));
    path.lineTo(start.x, start.y);
    path.quadraticCurveTo(x, y, end.x, end.y);
  });
  const profile = path.curves.flatMap((curve) => curve.getPoints(curve instanceof THREE.LineCurve ? 1 : 8));
  return new THREE.LatheGeometry(
    profile.filter((point, i) => i === 0 || point.distanceTo(profile[i - 1]) > 1e-4),
    segments,
  );
}

/** Folded cortex: winding grooves along the zero lines of a warped noise field. */
function brainGeometry() {
  const noise = new SimplexNoise({ random: (() => { let i = 1; return () => random(i++); })() });
  const geometry = new THREE.SphereGeometry(1, 300, 200);
  const position = geometry.getAttribute("position");
  const colors = new Float32Array(position.count * 3);
  const deep = new THREE.Color("#0d3f52");
  const high = new THREE.Color("#d9f0f7");
  const point = new THREE.Vector3();
  const color = new THREE.Color();
  for (let i = 0; i < position.count; i++) {
    point.fromBufferAttribute(position, i);
    const side = point.x < 0 ? 17 : 0;
    const wx = noise.noise3d(point.x * 1.5 + side, point.y * 1.5, point.z * 1.5) * 0.55;
    const wy = noise.noise3d(point.x * 1.5, point.y * 1.5 + 9 + side, point.z * 1.5) * 0.55;
    const field = Math.abs(noise.noise3d((point.x + wx) * 2.9 + side, (point.y + wy) * 2.9, (point.z + wx) * 2.9));
    const ridge = smoothstep(field, 0.0, 0.3);
    const fissure = Math.exp(-Math.pow(point.x / 0.075, 2)) * smoothstep(point.y, -0.45, 0.1);
    const radius = (0.9 + 0.1 * ridge) * (1 - 0.24 * fissure);
    // Wider at the back, flatter underneath.
    const x = point.x * 0.72 * (1 - 0.13 * point.z);
    const y = point.y * (point.y < 0 ? 0.5 : 0.68);
    position.setXYZ(i, x * radius, y * radius, point.z * 0.9 * radius);
    color.lerpColors(deep, high, ridge * (1 - fissure * 0.8)).toArray(colors, i * 3);
  }
  geometry.setAttribute("color", new THREE.BufferAttribute(colors, 3));
  geometry.computeVertexNormals();
  return geometry;
}

/** A clinical scanner reading a brain, one slice of light at a time. */
export function scanner(): Artefact {
  const object = new THREE.Group();
  const shell = new THREE.MeshPhysicalMaterial({ color: ICE, roughness: 0.28, clearcoat: 1, clearcoatRoughness: 0.08 });
  const dark = new THREE.MeshPhysicalMaterial({ color: INK, metalness: 0.7, roughness: 0.3, clearcoat: 1 });
  const metal = new THREE.MeshStandardMaterial({ color: SKY, metalness: 1, roughness: 0.22 });
  const glow = new THREE.MeshBasicMaterial({ color: new THREE.Color("#a7ecff").multiplyScalar(2.2) });

  const gantry = new THREE.Group();
  gantry.position.y = 0.16;
  object.add(gantry);
  // The profile runs around the ring's section: bore, front face with a recess, rim, back.
  const ring = mesh(
    turned([
      [1.08, 0, 0], [1.08, 0.46, 0.14], [1.3, 0.52, 0.03], [1.3, 0.4, 0.03], [1.54, 0.4, 0.03], [1.54, 0.52, 0.03],
      [1.96, 0.46, 0.2], [1.96, -0.46, 0.2], [1.08, -0.46, 0.14], [1.08, 0, 0],
    ], 160),
    shell,
    gantry,
  );
  ring.rotation.x = Math.PI / 2;
  const track = mesh(new THREE.RingGeometry(1.3, 1.54, 160), dark, gantry);
  track.position.z = 0.405;
  const halo = mesh(new THREE.TorusGeometry(1.085, 0.014, 12, 160), glow, gantry);
  halo.position.z = 0.34;
  halo.castShadow = false;

  const detectors = new THREE.Group();
  gantry.add(detectors);
  const block = new THREE.BoxGeometry(0.15, 0.055, 0.07);
  for (let i = 0; i < 72; i++) {
    const angle = (i / 72) * Math.PI * 2;
    const item = mesh(block, i % 18 < 5 ? glow : metal, detectors);
    item.position.set(Math.cos(angle) * 1.42, Math.sin(angle) * 1.42, 0.44);
    item.rotation.z = angle;
    item.castShadow = false;
  }

  const base = mesh(turned([[0, -0.16], [1.1, -0.16, 0.06], [1.02, 0.16, 0.1], [0, 0.16]]), shell, object);
  base.scale.set(1, 1, 0.62);
  base.position.y = -1.86;

  const scan = { value: 0 };
  const cortex = new THREE.MeshPhysicalMaterial({ vertexColors: true, roughness: 0.34, clearcoat: 0.7, clearcoatRoughness: 0.25 });
  cortex.onBeforeCompile = (shader) => {
    shader.uniforms.uScan = scan;
    shader.vertexShader = shader.vertexShader
      .replace("#include <common>", "#include <common>\nvarying float vDepth;")
      .replace("#include <begin_vertex>", "#include <begin_vertex>\nvDepth = position.z;");
    shader.fragmentShader = shader.fragmentShader
      .replace("#include <common>", "#include <common>\nvarying float vDepth;\nuniform float uScan;")
      .replace(
        "#include <emissivemap_fragment>",
        `#include <emissivemap_fragment>
        float away = vDepth - uScan;
        totalEmissiveRadiance += vec3(0.35, 0.9, 1.0) * (exp(-away * away * 900.0) * 2.4 + exp(-max(away, 0.0) * 5.0) * step(0.0, away) * 0.16);`,
      );
  };
  const brain = mesh(brainGeometry(), cortex, gantry);
  const stem = mesh(new THREE.CapsuleGeometry(0.13, 0.36, 8, 24), cortex, brain);
  stem.geometry.setAttribute(
    "color",
    new THREE.BufferAttribute(new Float32Array(stem.geometry.getAttribute("position").count * 3).fill(0.42), 3),
  );
  stem.position.set(0, -0.46, -0.24);
  stem.rotation.x = 0.35;

  return {
    object,
    animate: (seconds, presence) => {
      detectors.rotation.z = seconds * 0.7;
      brain.position.z = 0.2 + presence * 0.32 + Math.sin(seconds * 0.5) * 0.1;
      brain.rotation.y = -0.35 + Math.sin(seconds * 0.32) * 0.45;
      scan.value = Math.sin(seconds * 0.9) * 0.95;
    },
  };
}

function roundedRect(width: number, height: number, radius: number) {
  const shape = new THREE.Shape();
  const x = -width / 2;
  const y = -height / 2;
  shape.moveTo(x + radius, y);
  shape.lineTo(x + width - radius, y).absarc(x + width - radius, y + radius, radius, -Math.PI / 2, 0, false);
  shape.lineTo(x + width, y + height - radius).absarc(x + width - radius, y + height - radius, radius, 0, Math.PI / 2, false);
  shape.lineTo(x + radius, y + height).absarc(x + radius, y + height - radius, radius, Math.PI / 2, Math.PI, false);
  shape.lineTo(x, y + radius).absarc(x + radius, y + radius, radius, Math.PI, Math.PI * 1.5, false);
  return shape;
}

const plate = (width: number, height: number, radius: number, depth: number, bevel: number) =>
  new THREE.ExtrudeGeometry(roundedRect(width - bevel * 2, height - bevel * 2, radius), {
    depth,
    bevelEnabled: true,
    bevelSize: bevel,
    bevelThickness: bevel,
    bevelSegments: 4,
    curveSegments: 20,
  }).center();

/** Fine engine-turned lines, like the ones printed on banknotes. */
function guilloche(ink: string) {
  const canvas = document.createElement("canvas");
  canvas.width = 2048;
  canvas.height = 1292;
  const context = canvas.getContext("2d")!;
  context.strokeStyle = ink;
  context.lineWidth = 2;
  for (let line = 0; line < 46; line++) {
    context.globalAlpha = 0.1 + 0.5 * Math.pow(Math.sin((line / 46) * Math.PI), 2);
    context.beginPath();
    for (let x = 0; x <= 2048; x += 8) {
      const at = x / 2048;
      const swell = Math.sin(at * Math.PI * 1.6 + line * 0.055) * 330 + Math.sin(at * Math.PI * 3.4 - line * 0.09) * 110;
      const y = 690 + swell * (0.35 + line / 60) + (line - 23) * 9;
      if (x) context.lineTo(x, y);
      else context.moveTo(x, y);
    }
    context.stroke();
  }
  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = 8;
  return texture;
}

/** Three metal bank cards and the coins they move. */
export function cards(): Artefact {
  const object = new THREE.Group();
  const body = plate(3.3, 2.08, 0.15, 0.022, 0.014);
  const chip = plate(0.44, 0.35, 0.06, 0.008, 0.008);
  const print = new THREE.PlaneGeometry(3.2, 2.0);
  const gold = new THREE.MeshStandardMaterial({ color: "#f3cfae", metalness: 1, roughness: 0.24 });
  const seam = new THREE.MeshStandardMaterial({ color: "#6d5341", metalness: 1, roughness: 0.5 });
  const wave = [0.09, 0.16, 0.23].map((radius) => new THREE.TorusGeometry(radius, 0.011, 8, 24, Math.PI / 2));

  const looks = [
    { color: ICE, ink: "#8dbccb", metalness: 0.85, roughness: 0.3 },
    { color: TEAL, ink: "#cfeaf3", metalness: 0.9, roughness: 0.28 },
    { color: "#0c1f29", ink: "#a7d9e8", metalness: 0.9, roughness: 0.3 },
  ];
  const stack = looks.map((look) => {
    const card = new THREE.Group();
    object.add(card);
    mesh(
      body,
      new THREE.MeshPhysicalMaterial({
        color: look.color, metalness: look.metalness, roughness: look.roughness, clearcoat: 1, clearcoatRoughness: 0.18,
      }),
      card,
    );
    const front = mesh(
      print,
      new THREE.MeshStandardMaterial({ map: guilloche(look.ink), transparent: true, metalness: 0.6, roughness: 0.35, depthWrite: false }),
      card,
    );
    front.castShadow = false;
    front.position.z = 0.027;
    const contact = mesh(chip, gold, card);
    contact.position.set(-1.12, 0.2, 0.032);
    [-0.07, 0.07].forEach((y) => {
      const line = mesh(new THREE.BoxGeometry(0.43, 0.009, 0.004), seam, card);
      line.position.set(-1.12, 0.2 + y, 0.045);
    });
    const split = mesh(new THREE.BoxGeometry(0.009, 0.34, 0.004), seam, card);
    split.position.set(-1.12, 0.2, 0.045);
    wave.forEach((geometry) => {
      const arc = mesh(geometry, gold, card);
      arc.position.set(-0.82, 0.2, 0.03);
      arc.rotation.z = -Math.PI / 4;
    });
    return card;
  });

  const coin = turned([[0, 0.035], [0.25, 0.035], [0.27, 0.05, 0.01], [0.33, 0.05, 0.02], [0.33, -0.05, 0.02], [0.27, -0.05, 0.01], [0.25, -0.035], [0, -0.035]], 72);
  const silver = new THREE.MeshStandardMaterial({ color: "#cfeaf3", metalness: 1, roughness: 0.2 });
  // Where each coin floats with the cards gathered, then fanned out. Every path stays clear of the cards.
  const coins = (
    [
      [[-1.78, 1.32, 0.36], [-1.84, 1.28, 0.5], 1],
      [[1.5, -0.95, 1.45], [1.6, -1.0, 1.45], 1.05],
      [[1.15, 1.04, -0.36], [1.6, 1.45, -0.5], 0.8],
      [[-1.52, -0.92, 0.07], [-1.95, -1.15, 0.1], 0.85],
      [[0.3, -1.73, 0.65], [0.36, -2.04, 0.9], 0.7],
    ] as [number[], number[], number][]
  ).map(([gathered, fanned, size], i) => {
    const item = mesh(coin, i % 2 ? gold : silver, object);
    item.scale.setScalar(size);
    return { item, gathered: new THREE.Vector3(...gathered), fanned: new THREE.Vector3(...fanned) };
  });

  return {
    object,
    animate: (seconds, presence) => {
      stack.forEach((card, i) => {
        const place = i - 1;
        const open = 0.35 + presence * 0.65;
        card.position.set(place * 0.2 * open, -place * 0.52 * open + Math.sin(seconds * 0.8 + i) * 0.03, place * 0.42);
        card.rotation.set(-0.42, 0.34 + Math.sin(seconds * 0.4) * 0.1, -0.16 - place * 0.1 * open);
      });
      coins.forEach(({ item, gathered, fanned }, i) => {
        item.position.lerpVectors(gathered, fanned, presence);
        item.position.y += Math.sin(seconds * 0.7 + i * 1.7) * 0.09;
        item.rotation.set(1.1 + Math.sin(seconds * 0.5 + i) * 0.5, 0, seconds * (0.25 + i * 0.05) + i);
      });
    },
  };
}

/** A launch line-up: bottle, jar and tube on stone, with one living branch. */
export function products(): Artefact {
  const object = new THREE.Group();
  const stone = new THREE.MeshStandardMaterial({ color: "#c3dde5", roughness: 0.85 });
  const clay = new THREE.MeshPhysicalMaterial({ color: "#f3f8f9", roughness: 0.42, clearcoat: 0.35, clearcoatRoughness: 0.4 });
  const glass = new THREE.MeshPhysicalMaterial({ color: "#1b5468", roughness: 0.12, metalness: 0.25, clearcoat: 1, clearcoatRoughness: 0.04 });
  const cap = new THREE.MeshPhysicalMaterial({ color: "#0d2f3d", roughness: 0.3, metalness: 0.5, clearcoat: 1 });
  const copper = new THREE.MeshStandardMaterial({ color: "#e8bd98", metalness: 1, roughness: 0.25 });
  const leaf = new THREE.MeshPhysicalMaterial({ color: "#4f9384", roughness: 0.5, clearcoat: 0.4, side: THREE.DoubleSide });

  const plinth = (radius: number, height: number, x: number, z: number) => {
    const item = mesh(turned([[0, height], [radius, height, 0.035], [radius, 0, 0.035], [0, 0]], 128), stone, object);
    item.position.set(x, -1.75, z);
    return -1.75 + height;
  };
  const low = plinth(1.55, 0.26, 0, 0);
  const mid = plinth(0.62, 0.86, -0.72, -0.18);

  const bottle = new THREE.Group();
  object.add(bottle);
  bottle.position.set(0.22, low, 0.02);
  mesh(turned([[0, 0], [0.5, 0, 0.09], [0.5, 1.62, 0.2], [0.17, 1.72, 0.05], [0.17, 1.86], [0, 1.86]], 128), clay, bottle);
  const collar = mesh(turned([[0, 0], [0.2, 0, 0.02], [0.2, 0.17, 0.02], [0, 0.17]]), copper, bottle);
  collar.position.y = 1.8;
  const stopper = mesh(turned([[0, 0], [0.185, 0, 0.02], [0.165, 0.62, 0.08], [0, 0.62]]), cap, bottle);
  stopper.position.y = 1.97;
  const mark = mesh(new THREE.TorusGeometry(0.13, 0.012, 12, 64), copper, bottle);
  mark.position.set(0, 0.98, 0.5);

  const jar = new THREE.Group();
  object.add(jar);
  jar.position.set(-0.72, mid, -0.18);
  mesh(turned([[0, 0], [0.42, 0, 0.12], [0.42, 0.42, 0.04], [0, 0.42]], 128), glass, jar);
  const lid = mesh(turned([[0, 0], [0.435, 0, 0.02], [0.435, 0.2, 0.05], [0, 0.2]], 128), copper, jar);
  lid.position.y = 0.43;

  const vial = new THREE.Group();
  object.add(vial);
  vial.position.set(1.02, low, 0.42);
  mesh(turned([[0, 0], [0.24, 0, 0.05], [0.24, 0.78, 0.12], [0.1, 0.86, 0.02], [0.1, 0.92], [0, 0.92]], 96), glass, vial);
  const top = mesh(turned([[0, 0], [0.125, 0, 0.015], [0.115, 0.36, 0.05], [0, 0.36]]), copper, vial);
  top.position.y = 0.9;

  // Eucalyptus: round leaves in pairs along a bending stem.
  const branch = new THREE.Group();
  object.add(branch);
  branch.position.set(0.72, low, -0.6);
  const stem = new THREE.CatmullRomCurve3([
    new THREE.Vector3(0, 0, 0), new THREE.Vector3(0.1, 0.9, -0.05), new THREE.Vector3(0.42, 1.8, 0), new THREE.Vector3(0.98, 2.55, 0.15),
  ]);
  mesh(new THREE.TubeGeometry(stem, 40, 0.018, 8), leaf, branch);
  const blade = new THREE.SphereGeometry(1, 24, 12, 0, Math.PI * 2, 0, 0.75);
  blade.translate(0, -0.87, 0);
  blade.rotateX(Math.PI / 2);
  for (let i = 0; i < 13; i++) {
    const at = 0.24 + (i / 13) * 0.76;
    const side = i % 2 ? 1 : -1;
    const size = 0.5 - at * 0.24;
    const holder = new THREE.Group();
    holder.position.copy(stem.getPoint(at));
    holder.rotation.set(random(i) * 0.7 - 0.35, side * (0.1 + random(i + 9) * 0.6), side * 0.45 + random(i + 5) * 0.4 - 0.45);
    const item = mesh(blade, leaf, holder);
    item.scale.set(size, size * 0.8, size * 0.8);
    item.position.x = side * size * 0.72;
    branch.add(holder);
  }

  return {
    object,
    animate: (seconds, presence) => {
      branch.rotation.z = Math.sin(seconds * 0.7) * 0.025;
      object.children.forEach((child) => child !== branch && (child.rotation.y = 0));
      bottle.rotation.y = (1 - presence) * -1.2 + Math.sin(seconds * 0.4) * 0.3;
    },
  };
}
