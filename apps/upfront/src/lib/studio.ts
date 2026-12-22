import * as THREE from "three";

/**
 * Shadows worked out by the graphics chip. iPhone Safari puts everything in shadow instead, and they cost
 * a phone a lot of work, so touch devices go without and draw soft ones where an object needs grounding.
 */
export const castsShadows = () => !matchMedia("(pointer: coarse)").matches;

/** A dark studio with softboxes: what the metal has to reflect. */
export function studio(renderer: THREE.WebGLRenderer) {
  const room = new THREE.Scene();
  const disposables: { dispose(): void }[] = [];
  const add = (geometry: THREE.BufferGeometry, color: string, power: number, side: THREE.Side = THREE.DoubleSide) => {
    const material = new THREE.MeshBasicMaterial({ color: new THREE.Color(color).multiplyScalar(power), side });
    const mesh = new THREE.Mesh(geometry, material);
    disposables.push(geometry, material);
    room.add(mesh);
    return mesh;
  };
  add(new THREE.SphereGeometry(20, 32, 16), "#0d3a4c", 1.3, THREE.BackSide);
  const softbox = (color: string, power: number, size: [number, number], at: [number, number, number]) => {
    const box = add(new THREE.PlaneGeometry(...size), color, power);
    box.position.set(...at);
    box.lookAt(0, 0, 0);
  };
  softbox("#f1fafd", 9, [9, 5], [2, 12, 4]);
  softbox("#a7d9e8", 7, [2.2, 14], [-12, 2, 3]);
  softbox("#f1fafd", 12, [1, 12], [11, 1, 6]);
  softbox("#3f8aa0", 5, [12, 4], [0, -9, 8]);
  // One warm strip keeps the blues from going flat.
  softbox("#ffc9a0", 6, [1.2, 8], [9, -2, -9]);

  const generator = new THREE.PMREMGenerator(renderer);
  const target = generator.fromScene(room, 0.025);
  generator.dispose();
  disposables.forEach((item) => item.dispose());
  return target;
}
