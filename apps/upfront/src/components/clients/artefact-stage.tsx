import { useEffect, useRef, type RefObject } from "react";
import * as THREE from "three";
import { cards, products, scanner } from "@/components/clients/artefacts";
import { pixelBudget } from "@/lib/pixel-budget";
import { castsShadows, studio } from "@/lib/studio";

const FOV = 26;
/** Half the height of the world, in units, that fits on screen. */
const HALF = 2.6;
const DISTANCE = HALF / Math.tan(THREE.MathUtils.degToRad(FOV / 2));

/** x and y are parts of the half screen (-1 to 1); size is a part of what fits; turn is in radians. */
type Pose = { x: number; y: number; z: number; size: number; turn: number; lean: number };
const pose = (x: number, y: number, size: number, turn = 0, lean = 0, z = 0): Pose => ({ x, y, z, size, turn, lean });

/** Stops: 0 all three together; then for each client, centre stage (odd) and beside the story (even). */
function route(client: number, wide: boolean, sideways: boolean): Pose[] {
  const turns = [-0.5, -0.12, -0.42];
  const line = sideways
    ? [pose(-0.4, -0.7, 0.42, 0.42, 0.08), pose(0, -0.7, 0.42, 0, 0.05), pose(0.4, -0.7, 0.42, -0.2, 0.08)]
    : wide
      ? [pose(-0.52, -0.5, 0.5, 0.42, 0.08), pose(0, -0.5, 0.5, 0, 0.05), pose(0.52, -0.5, 0.52, -0.2, 0.08)]
      : [
          pose(-0.04, -0.27, 0.58, 0.4, 0.08, -1.5),
          pose(-0.42, -0.74, 0.46, 0.1, 0.05),
          pose(0.52, -0.7, 0.48, -0.2, 0.08),
        ];
  // The middle story flips sides, so the eye keeps crossing the screen.
  const side = client === 1 ? -0.54 : 0.5;
  const stops: Pose[] = [line[client]];
  for (let story = 0; story < 3; story++) {
    if (story < client) {
      const wait = pose(1.9, -0.5, 0.8, 1.5, 0.3, -2);
      stops.push(wait, wait);
    } else if (story > client) {
      const gone = wide ? pose(client === 1 ? -1.9 : 1.6, 1.5, 0.8, -1.6, -0.4, -2) : pose(0, 2.6, 0.9);
      stops.push(gone, gone);
    } else {
      stops.push(
        wide || sideways
          ? pose(0, -0.4, 0.78, turns[client] * 0.55, 0.12)
          : pose(0, -0.16, 1, turns[client] * 0.55, 0.1),
        wide
          ? pose(side, -0.03, 0.86, turns[client] * (client === 1 ? -1.6 : 1), 0.12)
          : pose(0, 1.75, 1, turns[client], 0.1),
      );
    }
  }
  return stops;
}

const ease = (x: number) => x * x * (3 - 2 * x);

type ArtefactStageProps = {
  /** Where the scroll is, in stops. */
  time: RefObject<number>;
  /** Called every frame with the smoothed position, so type and light move with the objects. */
  onFrame: (shown: number) => void;
  still: boolean;
  className?: string;
};

export function ArtefactStage({ time, onFrame, still, className }: ArtefactStageProps) {
  const hostRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const host = hostRef.current;
    if (!host) return;

    let renderer: THREE.WebGLRenderer | null = null;
    try {
      renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: "high-performance" });
    } catch {
      renderer = null; // No WebGL: type and light still tell the story.
    }

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(FOV, 1, 0.1, 60);
    camera.position.z = DISTANCE;
    const key = new THREE.DirectionalLight("#f1fafd", 2.4);
    key.position.set(3.5, 6, 6);
    key.castShadow = true;
    key.shadow.mapSize.set(1024, 1024);
    key.shadow.radius = 5;
    key.shadow.normalBias = 0.03;
    Object.assign(key.shadow.camera, { left: -5, right: 5, top: 4, bottom: -4, near: 1, far: 20 });
    const fill = new THREE.DirectionalLight("#dff2f8", 1.3);
    fill.position.set(-2, 1, 8);
    scene.add(key, fill);

    const artefacts = renderer ? [scanner(), cards(), products()] : [];
    const pivots = artefacts.map((artefact) => {
      const pivot = new THREE.Group();
      pivot.add(artefact.object);
      scene.add(pivot);
      return pivot;
    });
    const environment = renderer ? studio(renderer) : null;
    if (renderer && environment) {
      renderer.toneMapping = THREE.NeutralToneMapping;
      renderer.toneMappingExposure = 0.92;
      renderer.shadowMap.enabled = castsShadows();
      renderer.shadowMap.type = THREE.PCFShadowMap;
      renderer.domElement.style.cssText = "display:block;width:100%;height:100%";
      host.appendChild(renderer.domElement);
      scene.environment = environment.texture;
      scene.environmentIntensity = 0.75;
    }

    let routes: Pose[][] = [];
    let halfWidth = 1;
    let wide = true;
    let shown = time.current;
    let clock = 2;
    const pointer = { x: 0, y: 0, easedX: 0, easedY: 0 };

    const draw = (delta: number) => {
      clock += delta;
      shown = still ? Math.round(time.current) : THREE.MathUtils.damp(shown, time.current, 6, delta);
      if (Math.abs(shown - time.current) < 0.0005) shown = time.current;
      onFrame(shown);
      if (!renderer) return;

      pointer.easedX = THREE.MathUtils.damp(pointer.easedX, pointer.x, 3, delta);
      pointer.easedY = THREE.MathUtils.damp(pointer.easedY, pointer.y, 3, delta);
      // What fits: about four units across and four high.
      const fit = wide ? Math.min(1.12, halfWidth * 0.27) : Math.min(0.7, (halfWidth * 2 * 0.92) / 4.1);
      artefacts.forEach((artefact, i) => {
        const stops = routes[i];
        const at = THREE.MathUtils.clamp(shown, 0, stops.length - 1);
        const index = Math.min(Math.floor(at), stops.length - 2);
        const from = stops[index];
        const to = stops[index + 1];
        const blend = ease(at - index);
        const mix = (key: keyof Pose) => THREE.MathUtils.lerp(from[key], to[key], blend);
        const pivot = pivots[i];
        const x = mix("x");
        const y = mix("y");
        pivot.visible = Math.abs(x) < 1.8 && Math.abs(y) < 2.4;
        if (!pivot.visible) return;
        pivot.position.set(x * halfWidth, y * HALF, mix("z"));
        pivot.scale.setScalar(mix("size") * fit);
        pivot.rotation.set(mix("lean") + pointer.easedY * 0.1, mix("turn") + pointer.easedX * 0.22, 0);
        const presence = 1 - THREE.MathUtils.clamp(Math.abs(at - (i * 2 + 1.5)) - 0.5, 0, 1);
        artefact.animate(clock, ease(presence));
      });
      renderer.render(scene, camera);
    };

    const budget = pixelBudget(1.75, () => resize());
      const resize = () => {
      const width = Math.max(host.clientWidth, 1);
      const height = Math.max(host.clientHeight, 1);
      halfWidth = (HALF * width) / height;
      wide = width >= 1024;
      routes = [0, 1, 2].map((client) => route(client, wide, !wide && width > height));
      camera.aspect = width / height;
      camera.updateProjectionMatrix();
      renderer?.setPixelRatio(budget.ratio);
      renderer?.setSize(width, height, false);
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
    resize();
    // Compile everything up front, so nothing stutters the first time it appears.
    renderer?.compile(scene, camera);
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
      scene.traverse((item) => {
        if (!(item instanceof THREE.Mesh)) return;
        item.geometry.dispose();
        const material = item.material as THREE.MeshStandardMaterial;
        material.map?.dispose();
        material.dispose();
      });
      environment?.dispose();
      key.dispose();
      renderer?.dispose();
      renderer?.forceContextLoss();
      renderer?.domElement.remove();
    };
  }, [time, onFrame, still]);

  return <div ref={hostRef} aria-hidden className={className} />;
}
