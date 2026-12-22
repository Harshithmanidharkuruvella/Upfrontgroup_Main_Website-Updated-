import { useEffect, useRef, type RefObject } from "react";
import * as THREE from "three";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";
import { pixelBudget } from "@/lib/pixel-budget";
import { studio } from "@/lib/studio";
import { SLAB_COUNT, type Formation } from "@/components/services/formations";

const FOV = 28;
const REACH = 3.55;
const STAGGER = 0.38;
const smooth = (x: number) => x * x * x * (x * (x * 6 - 15) + 10);

type SlabFieldProps = {
  formations: Formation[];
  /** Which formation to show; fractions are part way to the next one. */
  time: RefObject<number>;
  /** Horizontal place of the shape on wide screens, 0 left to 1 right. */
  anchor?: number;
  /** Vertical place of the shape on upright screens, 0 top to 1 bottom. */
  rise?: number;
  still: boolean;
  className?: string;
};

export function SlabField({ formations, time, anchor = 0.5, rise = 0.5, still, className }: SlabFieldProps) {
  const hostRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const host = hostRef.current;
    if (!host) return;
    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: "high-performance" });
    } catch {
      return; // No WebGL: the words carry the section on their own.
    }
    renderer.toneMapping = THREE.NeutralToneMapping;
    renderer.toneMappingExposure = 0.95;
    renderer.domElement.style.cssText = "display:block;width:100%;height:100%";
    host.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const environment = studio(renderer);
    scene.environment = environment.texture;
    const camera = new THREE.PerspectiveCamera(FOV, 1, 0.1, 80);
    const key = new THREE.DirectionalLight("#e6f6fb", 1.6);
    key.position.set(4, 7, 6);
    const lamp = new THREE.PointLight("#a7d9e8", 90, 18);
    scene.add(key, lamp);

    const geometry = new RoundedBoxGeometry(1, 1, 0.1, 4, 0.035);
    const material = new THREE.MeshPhysicalMaterial({
      metalness: 0.82,
      roughness: 0.24,
      clearcoat: 1,
      clearcoatRoughness: 0.12,
      envMapIntensity: 1.15,
    });
    const slabs = new THREE.InstancedMesh(geometry, material, SLAB_COUNT);
    slabs.frustumCulled = false;
    const group = new THREE.Group();
    group.add(slabs);
    scene.add(group);

    const matrix = new THREE.Matrix4();
    const position = new THREE.Vector3();
    const rotation = new THREE.Quaternion();
    const scale = new THREE.Vector3();
    const color = new THREE.Color();
    const from = new THREE.Quaternion();
    const to = new THREE.Quaternion();

    let shown = time.current;
    let spin = 0;
    let clock = 0;
    const pointer = { x: 0, y: 0, easedX: 0, easedY: 0 };

    const draw = (delta: number) => {
      clock += delta;
      shown = still ? Math.round(time.current) : THREE.MathUtils.damp(shown, time.current, 5, delta);
      const last = formations.length - 1;
      const at = THREE.MathUtils.clamp(shown, 0, last);
      const index = Math.min(Math.floor(at), Math.max(last - 1, 0));
      const a = formations[index];
      const b = formations[Math.min(index + 1, last)];
      const progress = at - index;

      for (let i = 0; i < SLAB_COUNT; i++) {
        const delay = (((i * 17) % SLAB_COUNT) / SLAB_COUNT) * STAGGER;
        const step = smooth(THREE.MathUtils.clamp((progress - delay) / (1 - STAGGER), 0, 1));
        const one = a.poses[i];
        const two = b.poses[i];
        position.lerpVectors(one.position, two.position, step);
        // Swing outward on the way, so slabs pass around each other.
        position.multiplyScalar(1 + Math.sin(step * Math.PI) * 0.32);
        position.y += Math.sin(clock * 0.9 + i * 0.7) * 0.025;
        rotation.slerpQuaternions(one.rotation, two.rotation, step);
        scale.lerpVectors(one.scale, two.scale, step);
        slabs.setMatrixAt(i, matrix.compose(position, rotation, scale));
        slabs.setColorAt(i, color.lerpColors(one.color, two.color, step));
      }
      slabs.instanceMatrix.needsUpdate = true;
      if (slabs.instanceColor) slabs.instanceColor.needsUpdate = true;

      const blend = smooth(progress);
      spin += delta * THREE.MathUtils.lerp(a.spin, b.spin, blend);
      pointer.easedX = THREE.MathUtils.damp(pointer.easedX, pointer.x, 3, delta);
      pointer.easedY = THREE.MathUtils.damp(pointer.easedY, pointer.y, 3, delta);
      from.setFromEuler(a.tilt);
      to.setFromEuler(b.tilt);
      group.quaternion.slerpQuaternions(from, to, blend);
      // The turbine turns on its own axis; everything else turns like a display stand.
      if (a.axis === "z") slabs.rotation.set(0, 0, spin);
      else slabs.rotation.set(0, Math.sin(clock * 0.3) * 0.28, 0);
      group.rotateY(pointer.easedX * 0.22);
      group.rotateX(pointer.easedY * 0.14);
      lamp.position.set(pointer.easedX * 5, -pointer.easedY * 4, 4.5);
      renderer.render(scene, camera);
    };

    const budget = pixelBudget(1.75, () => resize());
      const resize = () => {
      const width = Math.max(host.clientWidth, 1);
      const height = Math.max(host.clientHeight, 1);
      const wide = width >= 1024;
      renderer.setPixelRatio(budget.ratio);
      renderer.setSize(width, height, false);
      camera.aspect = width / height;
      const room = wide && anchor !== 0.5 ? Math.min(anchor, 1 - anchor) * 2 : 1;
      const fit = Math.min(1, camera.aspect * room);
      camera.position.z = REACH / Math.tan(THREE.MathUtils.degToRad(FOV / 2)) / fit;
      if (wide) camera.setViewOffset(width, height, (0.5 - anchor) * width, 0, width, height);
      else if (height > width) camera.setViewOffset(width, height, 0, (0.5 - rise) * height, width, height);
      else camera.clearViewOffset();
      camera.updateProjectionMatrix();
    };

    let frame = 0;
    let previous = 0;
    let visible = false;
    const loop = (now: number) => {
      frame = 0;
      budget.tick(now);
      const delta = Math.min((now - previous) / 1000, 0.1);
      previous = now;
      draw(still ? 0 : delta);
      if (visible) frame = requestAnimationFrame(loop);
    };
    const start = () => {
      if (frame) return;
      previous = performance.now();
      frame = requestAnimationFrame(loop);
    };

    const sizes = new ResizeObserver(() => {
      resize();
      start();
    });
    sizes.observe(host);
    const visibility = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (visible) start();
    });
    visibility.observe(host);
    const follow = (event: PointerEvent) => {
      if (event.pointerType !== "mouse" || still) return;
      pointer.x = (event.clientX / window.innerWidth) * 2 - 1;
      pointer.y = (event.clientY / window.innerHeight) * 2 - 1;
    };
    window.addEventListener("pointermove", follow, { passive: true });

    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("pointermove", follow);
      sizes.disconnect();
      visibility.disconnect();
      geometry.dispose();
      material.dispose();
      slabs.dispose();
      environment.dispose();
      renderer.dispose();
      renderer.forceContextLoss();
      renderer.domElement.remove();
    };
  }, [formations, time, anchor, rise, still]);

  return <div ref={hostRef} aria-hidden className={className} />;
}
