import { useEffect, useRef } from "react";
import * as THREE from "three";
import { mountScene } from "@/lib/mount-scene";
import { whenFonts } from "@/lib/when-fonts";

export type LetterText = { name: string; company: string; message: string };

type LetterProps = {
  text: LetterText;
  /** How much of the form is filled in, 0 to 1. */
  progress: number;
  sent: boolean;
  still: boolean;
  className?: string;
};

const W = 3.5;
const H = 2.25;
const INK = "#0a1f2e";
const FAINT = "#b4ced8";

/** Breaks text into lines that fit, ending in an ellipsis when there is more. */
function wrap(context: CanvasRenderingContext2D, text: string, width: number, limit: number) {
  const lines: string[] = [];
  let line = "";
  for (const word of text.trim().split(/\s+/)) {
    const next = line ? `${line} ${word}` : word;
    if (context.measureText(next).width <= width || !line) line = next;
    else {
      lines.push(line);
      line = word;
    }
  }
  if (line) lines.push(line);
  if (lines.length > limit) lines.splice(limit - 1, Infinity, `${lines[limit - 1].replace(/\W*\w*$/, "")}…`);
  return lines;
}

function write(canvas: HTMLCanvasElement, { name, company, message }: LetterText) {
  const context = canvas.getContext("2d")!;
  const { width, height } = canvas;
  context.fillStyle = "#fbfdfe";
  context.fillRect(0, 0, width, height);
  const left = 96;
  const room = width - left * 2;
  context.textBaseline = "alphabetic";
  context.fillStyle = INK;
  context.font = "700 82px Outfit, sans-serif";
  context.fillText("Dear UpFront,", left, 150);

  context.font = "400 47px Inter, sans-serif";
  const lines = message.trim() ? wrap(context, message, room, 4) : [];
  for (let i = 0; i < 4; i++) {
    const y = 246 + i * 68;
    if (lines[i]) {
      context.fillStyle = INK;
      context.fillText(lines[i], left, y, room);
    } else if (!lines.length) {
      context.fillStyle = FAINT;
      context.beginPath();
      context.roundRect(left, y - 24, room * [1, 0.94, 0.98, 0.55][i], 12, 6);
      context.fill();
    }
  }
  context.fillStyle = name || company ? INK : FAINT;
  context.font = "700 58px Outfit, sans-serif";
  const sign = [name, company].filter(Boolean).join(", ");
  if (sign) context.fillText(sign, left, 566, room);
  else {
    context.beginPath();
    context.roundRect(left, 532, 320, 16, 8);
    context.fill();
  }
}

const slab = (points: [number, number][], depth: number) => {
  const shape = new THREE.Shape(points.map(([x, y]) => new THREE.Vector2(x, y)));
  return new THREE.ExtrudeGeometry(shape, { depth, bevelEnabled: true, bevelSize: 0.018, bevelThickness: 0.012, bevelSegments: 3 });
};
const step = (from: number, to: number, at: number) => THREE.MathUtils.smootherstep(at, from, to);

/** The visitor's own words appear on the letter; sending seals the envelope and lets it fly. */
export function Letter({ text, progress, sent, still, className }: LetterProps) {
  const hostRef = useRef<HTMLDivElement>(null);
  const live = useRef({ text, progress, sent, version: 0 });
  live.current.progress = progress;
  live.current.sent = sent;
  const { name, company, message } = text;
  useEffect(() => {
    live.current.text = { name, company, message };
    live.current.version++;
  }, [name, company, message]);

  useEffect(() => {
    const host = hostRef.current;
    if (!host) return;
    let removeListener = () => {};
    const unmount = mountScene(host, still, ({ scene, camera }) => {
      const key = new THREE.DirectionalLight("#f1fafd", 2.3);
      key.position.set(-3, 5, 7);
      key.castShadow = true;
      key.shadow.mapSize.set(1024, 1024);
      key.shadow.radius = 5;
      key.shadow.normalBias = 0.02;
      Object.assign(key.shadow.camera, { left: -4, right: 4, top: 4, bottom: -4, near: 1, far: 18 });
      scene.add(key);

      const outside = new THREE.MeshPhysicalMaterial({ color: "#2f7a91", roughness: 0.42, clearcoat: 0.6, clearcoatRoughness: 0.3, side: THREE.DoubleSide });
      const inside = new THREE.MeshPhysicalMaterial({ color: "#123c4d", roughness: 0.5 });
      const flapSkin = new THREE.MeshPhysicalMaterial({ color: "#3f8aa0", roughness: 0.4, clearcoat: 0.6, clearcoatRoughness: 0.3, side: THREE.DoubleSide });
      const copper = new THREE.MeshStandardMaterial({ color: "#eebf97", metalness: 1, roughness: 0.25 });
      const envelope = new THREE.Group();
      scene.add(envelope);
      const add = (geometry: THREE.BufferGeometry, material: THREE.Material, parent: THREE.Object3D = envelope) => {
        const item = new THREE.Mesh(geometry, material);
        item.castShadow = item.receiveShadow = true;
        parent.add(item);
        return item;
      };
      const x = W / 2;
      const y = H / 2;
      add(slab([[-x, -y], [x, -y], [x, y], [-x, y]], 0.02), inside);
      const sides = add(slab([[-x, y], [-x, -y], [0.1, -0.02], [0.1, 0.02]], 0.012), outside);
      sides.position.z = 0.13;
      const other = add(slab([[x, y], [-0.1, 0.02], [-0.1, -0.02], [x, -y]], 0.012), outside);
      other.position.z = 0.13;
      const front = add(slab([[-x, -y], [x, -y], [0.12, 0.16], [-0.12, 0.16]], 0.016), outside);
      front.position.z = 0.16;

      const art = document.createElement("canvas");
      art.width = 1280;
      art.height = 860;
      const map = new THREE.CanvasTexture(art);
      map.colorSpace = THREE.SRGBColorSpace;
      map.anisotropy = 8;
      const paper = add(
        new THREE.BoxGeometry(W * 0.92, W * 0.92 * (860 / 1280), 0.012),
        new THREE.MeshStandardMaterial({ map, roughness: 0.8 }),
      );
      paper.position.z = 0.08;

      const hinge = new THREE.Group();
      hinge.position.set(0, y, 0.19);
      envelope.add(hinge);
      add(slab([[-x, 0], [-0.14, -1.28], [0.14, -1.28], [x, 0]], 0.014), flapSkin, hinge);
      const seal = new THREE.Group();
      seal.position.set(0, -1.08, 0.04);
      hinge.add(seal);
      const disc = add(new THREE.CylinderGeometry(0.25, 0.27, 0.05, 64), copper, seal);
      disc.rotation.x = Math.PI / 2;
      const rim = add(new THREE.TorusGeometry(0.19, 0.014, 12, 64), copper, seal);
      rim.position.z = 0.028;

      let version = -1;
      const stopFonts = whenFonts(() => {
        version = -1;
      });
      const lean = { x: 0, y: 0, easedX: 0, easedY: 0 };
      const follow = (event: PointerEvent) => {
        if (event.pointerType !== "mouse" || still) return;
        lean.x = (event.clientX / window.innerWidth) * 2 - 1;
        lean.y = (event.clientY / window.innerHeight) * 2 - 1;
      };
      window.addEventListener("pointermove", follow, { passive: true });
      removeListener = () => window.removeEventListener("pointermove", follow);

      let out = 0;
      let trip = 0;
      let arrive = still ? 1 : 0;
      return {
        resize: () => {
          const half = Math.max(2.3, 2.3 / camera.aspect);
          camera.position.set(0, 0.42, half / Math.tan(THREE.MathUtils.degToRad(camera.fov / 2)));
          camera.lookAt(0, 0.42, 0);
        },
        draw: (delta, seconds) => {
          const now = live.current;
          if (now.version !== version) {
            version = now.version;
            write(art, now.text);
            map.needsUpdate = true;
          }
          if (now.sent) trip = still ? 5 : trip + delta;
          else if (trip) {
            trip = 0;
            arrive = still ? 1 : 0;
          }
          arrive = Math.min(1, arrive + delta / 1.6);
          out = still ? now.progress : THREE.MathUtils.damp(out, now.progress, 3, delta);
          lean.easedX = THREE.MathUtils.damp(lean.easedX, lean.x, 3, delta);
          lean.easedY = THREE.MathUtils.damp(lean.easedY, lean.y, 3, delta);

          // Sealing: letter in, flap down, seal on, away.
          const tuck = step(0, 0.7, trip);
          paper.position.y = (0.92 + out * 0.42) * step(0.35, 1, arrive) * (1 - tuck);
          hinge.rotation.x = -3.42 * (1 - step(0.6, 1.35, trip));
          hinge.position.z = 0.19 * step(0.6, 1.2, trip) - 0.01;
          seal.scale.setScalar(Math.max(0.001, step(1.25, 1.55, trip) * (1 + 0.35 * Math.sin(step(1.25, 1.9, trip) * Math.PI))));
          const flight = Math.pow(THREE.MathUtils.clamp((trip - 1.95) / 1.5, 0, 1), 2.4);
          const settle = 1 - Math.pow(1 - arrive, 4);
          envelope.position.set(flight * 2.8, (settle - 1) * 5 - 0.42 + Math.sin(seconds * 0.9) * 0.05 + flight * 2.4, flight * -5);
          envelope.rotation.set(
            -0.12 + lean.easedY * 0.12 - flight * 0.5,
            -0.24 + lean.easedX * 0.26 + Math.sin(seconds * 0.5) * 0.05 + flight * 1.1 + (1 - settle) * 1.2,
            0.05 - flight * 0.7,
          );
          envelope.scale.setScalar(Math.max(0.001, 1 - flight));
          envelope.visible = flight < 1;
        },
        dispose: stopFonts,
      };
    });
    return () => {
      removeListener();
      unmount?.();
    };
  }, [still]);

  return <div ref={hostRef} aria-hidden className={className} />;
}
