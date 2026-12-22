import { useEffect, useRef } from "react";
import * as THREE from "three";
import { castsShadows } from "@/lib/studio";
import { mountScene } from "@/lib/mount-scene";
import { whenFonts } from "@/lib/when-fonts";

export type KeyCap = {
  /** Text, or an SVG path on a 24 unit grid. */
  legend: string;
  path?: boolean;
  color: string;
  ink: string;
};

type KeyFieldProps = {
  keys: KeyCap[];
  /** "stage": a word big enough to fill the screen. "row": one key above each column. */
  layout: "stage" | "row";
  /** Keys held down by the page, for example by hovering the matching text. */
  held?: number | null;
  /** Letters that press the keys from a real keyboard. */
  typed?: string;
  still: boolean;
  onFail?: () => void;
  className?: string;
};

const SIDE = 72;

/** Points around a rounded square, counter-clockwise from above. */
function outline(half: number, radius: number) {
  const points: [number, number][] = [];
  for (let i = 0; i < SIDE; i++) {
    const corner = Math.floor((i / SIDE) * 4);
    const angle = ((i % (SIDE / 4)) / (SIDE / 4 - 1)) * (Math.PI / 2) + corner * (Math.PI / 2);
    const cx = corner === 0 || corner === 3 ? half - radius : radius - half;
    const cz = corner < 2 ? half - radius : radius - half;
    points.push([cx + Math.cos(angle) * radius, cz + Math.sin(angle) * radius]);
  }
  return points;
}

/** Skins a stack of rounded squares given as [height, half width, corner radius]. */
function loft(rings: [number, number, number][], span: number) {
  const position: number[] = [];
  const uv: number[] = [];
  const index: number[] = [];
  rings.forEach(([y, half, radius], r) => {
    outline(half, Math.min(radius, half)).forEach(([x, z], i) => {
      position.push(x, y, z);
      uv.push(x / span + 0.5, 0.5 - z / span);
      if (!r) return;
      const a = (r - 1) * SIDE + i;
      const b = (r - 1) * SIDE + ((i + 1) % SIDE);
      index.push(a, a + SIDE, b, b, a + SIDE, b + SIDE);
    });
  });
  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute("position", new THREE.Float32BufferAttribute(position, 3));
  geometry.setAttribute("uv", new THREE.Float32BufferAttribute(uv, 2));
  geometry.setIndex(index);
  geometry.computeVertexNormals();
  return geometry;
}

const TOP = 0.35;
/** The dished top of a keycap, from its rim to the middle. */
const dish = (lift = 0): [number, number, number][] =>
  Array.from({ length: 12 }, (_, i) => {
    const at = 1 - i / 11;
    return [0.6 - 0.045 * (1 - at * at) + lift, Math.max(TOP * at, 0.001), 0.13 * at + 0.0005];
  });

function capGeometry() {
  const wall: [number, number, number][] = [
    [0, 0.485, 0.09], [0.02, 0.5, 0.1], [0.06, 0.498, 0.1], [0.3, 0.44, 0.11], [0.52, 0.392, 0.13],
    [0.565, 0.382, 0.14], [0.59, 0.368, 0.14],
  ];
  return loft([...wall, ...dish()], TOP * 2);
}

function drawLegend(canvas: HTMLCanvasElement, cap: KeyCap) {
  const context = canvas.getContext("2d")!;
  const size = canvas.width;
  context.setTransform(1, 0, 0, 1, 0, 0);
  context.clearRect(0, 0, size, size);
  // Taller than wide, because the keys are seen at an angle.
  context.setTransform(0.94, 0, 0, 1.22, size * 0.03, size * -0.11);
  if (cap.path) {
    context.save();
    context.translate(size * 0.24, size * 0.24);
    context.scale((size * 0.52) / 24, (size * 0.52) / 24);
    context.strokeStyle = cap.ink;
    context.lineWidth = 2;
    context.lineJoin = context.lineCap = "round";
    context.stroke(new Path2D(cap.legend));
    context.restore();
    return;
  }
  context.fillStyle = cap.ink;
  context.textAlign = "center";
  context.textBaseline = "alphabetic";
  const single = cap.legend.length === 1;
  context.font = `700 ${size * (single ? 0.7 : cap.legend.length > 4 ? 0.29 : 0.38)}px Outfit, sans-serif`;
  const box = context.measureText(cap.legend);
  context.fillText(cap.legend, size / 2, size / 2 + (box.actualBoundingBoxAscent - box.actualBoundingBoxDescent) / 2);
}

/** Soft light that spills out from under a pressed key. */
function glowTexture() {
  const canvas = document.createElement("canvas");
  canvas.width = canvas.height = 128;
  const context = canvas.getContext("2d")!;
  const gradient = context.createRadialGradient(64, 64, 18, 64, 64, 64);
  gradient.addColorStop(0, "rgba(255,255,255,1)");
  gradient.addColorStop(0.45, "rgba(255,255,255,0.45)");
  gradient.addColorStop(1, "rgba(255,255,255,0)");
  context.fillStyle = gradient;
  context.fillRect(0, 0, 128, 128);
  return new THREE.CanvasTexture(canvas);
}

export function KeyField({ keys, layout, held = null, typed, still, onFail, className }: KeyFieldProps) {
  const hostRef = useRef<HTMLDivElement>(null);
  const heldRef = useRef(held);
  heldRef.current = held;

  useEffect(() => {
    const host = hostRef.current;
    if (!host) return;
    const down = new Map<number, number>();
    let hovered = -1;
    const stop: (() => void)[] = [];

    const unmount = mountScene(host, still, ({ scene, camera, canvas }) => {
      const key = new THREE.DirectionalLight("#f1fafd", 2.6);
      key.position.set(-4, 8, 3.5);
      key.castShadow = true;
      key.shadow.mapSize.set(2048, 1024);
      key.shadow.radius = 6;
      key.shadow.normalBias = 0.02;
      Object.assign(key.shadow.camera, { left: -8, right: 8, top: 5, bottom: -5, near: 1, far: 22 });
      const fill = new THREE.DirectionalLight("#cfeaf3", 0.9);
      fill.position.set(2, 2, 8);
      scene.add(key, fill);

      const floor = new THREE.Mesh(new THREE.PlaneGeometry(60, 30), new THREE.ShadowMaterial({ opacity: 0.34 }));
      floor.rotation.x = -Math.PI / 2;
      floor.receiveShadow = true;
      const cast = castsShadows();
      if (cast) scene.add(floor);

      const body = capGeometry();
      const face = loft(dish(0.002), TOP * 2);
      const spill = glowTexture();
      const caps = keys.map((cap, i) => {
        const holder = new THREE.Group();
        const moving = new THREE.Group();
        holder.add(moving);
        scene.add(holder);
        const shell = new THREE.Mesh(
          body,
          new THREE.MeshPhysicalMaterial({ color: cap.color, roughness: 0.36, clearcoat: 0.8, clearcoatRoughness: 0.22, metalness: 0.08 }),
        );
        shell.castShadow = shell.receiveShadow = true;
        shell.userData.index = i;
        const art = document.createElement("canvas");
        art.width = art.height = 512;
        drawLegend(art, cap);
        const map = new THREE.CanvasTexture(art);
        map.colorSpace = THREE.SRGBColorSpace;
        map.anisotropy = 8;
        const print = new THREE.Mesh(
          face,
          new THREE.MeshStandardMaterial({ map, transparent: true, roughness: 0.5, polygonOffset: true, polygonOffsetFactor: -2 }),
        );
        moving.add(shell, print);
        const glow = new THREE.Mesh(
          new THREE.PlaneGeometry(2.1, 2.1),
          new THREE.MeshBasicMaterial({ map: spill, color: "#8fe0f5", transparent: true, opacity: 0, depthWrite: false }),
        );
        glow.rotation.x = -Math.PI / 2;
        glow.position.y = 0.012;
        holder.add(glow);
        const shade = new THREE.Mesh(
          new THREE.PlaneGeometry(2.1, 2),
          new THREE.MeshBasicMaterial({ map: spill, color: "#00080e", transparent: true, opacity: 0, depthWrite: false }),
        );
        shade.rotation.x = -Math.PI / 2;
        shade.position.set(0.22, 0.006, -0.12);
        shade.renderOrder = -1;
        if (!cast) holder.add(shade);
        return { cap, holder, moving, shell, art, map, glow, shade, y: still ? 0 : 5 + i * 1.6, speed: 0 };
      });
      // The display font may arrive after the first drawing.
      const stopFonts = whenFonts(() => {
        caps.forEach(({ art, cap, map }) => {
          drawLegend(art, cap);
          map.needsUpdate = true;
        });
      });

      const ray = new THREE.Raycaster();
      const point = new THREE.Vector2();
      const find = (event: PointerEvent) => {
        const box = canvas.getBoundingClientRect();
        point.set(((event.clientX - box.left) / box.width) * 2 - 1, 1 - ((event.clientY - box.top) / box.height) * 2);
        ray.setFromCamera(point, camera);
        return (ray.intersectObjects(caps.map(({ shell }) => shell))[0]?.object.userData.index as number) ?? -1;
      };
      const lean = { x: 0, y: 0, easedX: 0, easedY: 0 };
      const listen = <K extends keyof WindowEventMap>(name: K, act: (event: WindowEventMap[K]) => void) => {
        window.addEventListener(name, act, { passive: true });
        stop.push(() => window.removeEventListener(name, act));
      };
      const press = (event: PointerEvent) => {
        const index = find(event);
        if (index >= 0) down.set(index, performance.now());
      };
      const hover = (event: PointerEvent) => {
        if (event.pointerType !== "mouse") return;
        hovered = find(event);
        canvas.style.cursor = hovered >= 0 ? "pointer" : "";
      };
      const leave = () => {
        hovered = -1;
      };
      canvas.addEventListener("pointerdown", press);
      canvas.addEventListener("pointermove", hover);
      canvas.addEventListener("pointerleave", leave);
      listen("pointermove", (event) => {
        if (event.pointerType !== "mouse" || still) return;
        lean.x = (event.clientX / window.innerWidth) * 2 - 1;
        lean.y = (event.clientY / window.innerHeight) * 2 - 1;
      });
      if (typed) {
        listen("keydown", (event) => {
          if (event.metaKey || event.ctrlKey || event.altKey) return;
          if ((event.target as Element | null)?.closest?.("input, textarea, select, [contenteditable]")) return;
          const index = typed.toLowerCase().indexOf(event.key.toLowerCase());
          if (event.key.length === 1 && index >= 0) down.set(index, performance.now());
        });
      }

      return {
        resize: (width, height) => {
          const narrow = layout === "stage" && Math.min(width / 4.71, height / 4.7) > Math.min(width / 6.5, height / 2.1);
          const count = caps.length;
          // Where that leaves the keys larger, as on a phone, the word steps down the screen.
          const pitchX = layout === "row" ? 1.62 : narrow ? 0.74 : 1.1;
          const pitchZ = narrow ? 0.86 : 0;
          caps.forEach(({ holder }, i) => {
            const at = i - (count - 1) / 2;
            holder.position.set(at * pitchX, 0, at * pitchZ);
          });
          const needX = layout === "row" ? count * pitchX : (count - 1) * pitchX + (narrow ? 1.75 : 2.1);
          const needY = narrow ? 4.7 : 2.1;
          // A long lens keeps a row of keys straight above its columns.
          camera.fov = layout === "row" ? 9 : 22;
          const across = needX / 2 / camera.aspect;
          const half = layout === "row" ? across : Math.max(needY / 2, across);
          const distance = half / Math.tan(THREE.MathUtils.degToRad(camera.fov / 2));
          camera.userData.distance = distance;
          camera.userData.pitch = narrow ? 1.02 : 0.92;
        },
        draw: (delta, seconds) => {
          const now = performance.now();
          lean.easedX = THREE.MathUtils.damp(lean.easedX, lean.x, 3, delta);
          lean.easedY = THREE.MathUtils.damp(lean.easedY, lean.y, 3, delta);
          const pitch = camera.userData.pitch - lean.easedY * 0.05;
          const turn = lean.easedX * 0.07;
          const distance = camera.userData.distance as number;
          camera.position.set(
            Math.sin(turn) * Math.cos(pitch) * distance,
            Math.sin(pitch) * distance,
            Math.cos(turn) * Math.cos(pitch) * distance,
          );
          camera.lookAt(0, 0.2, 0);
          caps.forEach((item, i) => {
            const since = now - (down.get(i) ?? -1e9);
            // After a while without input, the word quietly types itself.
            const idle = layout === "stage" && !still && seconds > 4 && (seconds - 4) % 7 > i * 0.24 && (seconds - 4) % 7 < i * 0.24 + 0.2;
            const pressed = since < 170 || heldRef.current === i || idle;
            const rest = pressed ? -0.27 : hovered === i ? 0.05 : 0;
            if (still) item.y = rest;
            else {
              item.speed += ((rest - item.y) * (pressed ? 900 : 420) - item.speed * (pressed ? 50 : 26)) * delta;
              item.y += item.speed * delta;
              if (item.y < -0.32) {
                item.y = -0.32;
                item.speed *= -0.25;
              }
            }
            item.moving.position.y = item.y + 0.3;
            const light = item.glow.material as THREE.MeshBasicMaterial;
            // The nearer the key, the firmer its shadow.
            (item.shade.material as THREE.MeshBasicMaterial).opacity =
              THREE.MathUtils.clamp(1 - item.y * 0.35, 0, 1) * (layout === "row" ? 0.42 : 0.8);
            light.opacity = THREE.MathUtils.damp(light.opacity, pressed ? 0.95 : 0, pressed ? 30 : 5, delta);
          });
        },
        dispose: () => {
          stopFonts();
          spill.dispose();
          canvas.removeEventListener("pointerdown", press);
          canvas.removeEventListener("pointermove", hover);
          canvas.removeEventListener("pointerleave", leave);
        },
      };
    });
    if (!unmount) onFail?.();
    return () => {
      stop.forEach((act) => act());
      unmount?.();
    };
  }, [keys, layout, typed, still, onFail]);

  return <div ref={hostRef} aria-hidden className={className} />;
}
