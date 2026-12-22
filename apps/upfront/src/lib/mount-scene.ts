import * as THREE from "three";
import { pixelBudget } from "@/lib/pixel-budget";
import { castsShadows, studio } from "@/lib/studio";

export type SceneParts = {
  scene: THREE.Scene;
  camera: THREE.PerspectiveCamera;
  canvas: HTMLCanvasElement;
};
export type SceneActs = {
  draw: (delta: number, seconds: number) => void;
  resize: (width: number, height: number) => void;
  dispose?: () => void;
};

/**
 * Puts a studio-lit scene in `host` and runs it only while it is on screen.
 * Returns null without WebGL, so the page can show something else.
 */
export function mountScene(host: HTMLElement, still: boolean, build: (parts: SceneParts) => SceneActs) {
  let renderer: THREE.WebGLRenderer;
  try {
    renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: "high-performance" });
  } catch {
    return null;
  }
  renderer.toneMapping = THREE.NeutralToneMapping;
  renderer.toneMappingExposure = 0.95;
  renderer.shadowMap.enabled = castsShadows();
  renderer.shadowMap.type = THREE.PCFShadowMap;
  // Out of the flow, so the canvas follows its host's size and never sets it.
  renderer.domElement.style.cssText = "position:absolute;inset:0;width:100%;height:100%";
  if (getComputedStyle(host).position === "static") host.style.position = "relative";
  host.appendChild(renderer.domElement);

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(26, 1, 0.1, 80);
  const environment = studio(renderer);
  scene.environment = environment.texture;
  scene.environmentIntensity = 0.8;
  const acts = build({ scene, camera, canvas: renderer.domElement });

  const budget = pixelBudget(1.75, () => resize());
  const resize = () => {
    const width = Math.max(host.clientWidth, 1);
    const height = Math.max(host.clientHeight, 1);
    camera.aspect = width / height;
    acts.resize(width, height);
    camera.updateProjectionMatrix();
    renderer.setPixelRatio(budget.ratio);
    renderer.setSize(width, height, false);
  };
  let frame = 0;
  let previous = 0;
  let seconds = 0;
  let visible = false;
  const loop = (now: number) => {
    frame = 0;
    budget.tick(now);
    const delta = Math.min((now - previous) / 1000, 0.05);
    previous = now;
    if (!still) seconds += delta;
    acts.draw(delta, seconds);
    renderer.render(scene, camera);
    if (visible) frame = requestAnimationFrame(loop);
  };
  const start = () => {
    if (frame) return;
    previous = performance.now();
    frame = requestAnimationFrame(loop);
  };
  resize();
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

  return () => {
    cancelAnimationFrame(frame);
    sizes.disconnect();
    visibility.disconnect();
    acts.dispose?.();
    scene.traverse((item) => {
      if (!(item instanceof THREE.Mesh)) return;
      item.geometry.dispose();
      const material = item.material as THREE.MeshStandardMaterial;
      material.map?.dispose();
      material.dispose();
    });
    environment.dispose();
    renderer.dispose();
    renderer.forceContextLoss();
    renderer.domElement.remove();
  };
}
