import * as THREE from "three";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";

export const LIME = "#cdf265";
export const RED = "#e5392b";
export const WHITE = "#e9ece6";
export const GREY = "#aab1ac";
export const BLACK = "#1d2120";

export const paint = (color: string, roughness = 0.42) =>
  new THREE.MeshStandardMaterial({ color, roughness });

export function solid(geometry: THREE.BufferGeometry, material: THREE.Material) {
  const mesh = new THREE.Mesh(geometry, material);
  mesh.castShadow = mesh.receiveShadow = true;
  return mesh;
}

export const box = (w: number, h: number, d: number, material: THREE.Material, radius = 0.04) =>
  solid(new RoundedBoxGeometry(w, h, d, 3, Math.min(radius, w / 2, h / 2, d / 2)), material);

export const cylinder = (r: number, h: number, material: THREE.Material) =>
  solid(new THREE.CylinderGeometry(r, r, h, 48), material);

/** Moves `from` towards `to` at a speed that doesn't depend on the frame rate. */
export const ease = (from: number, to: number, dt: number, speed = 6) =>
  THREE.MathUtils.damp(from, to, speed, dt);

export function lights(scene: THREE.Scene, reach = 5, detail = 1024) {
  const sun = new THREE.DirectionalLight("#ffffff", 2.1);
  sun.position.set(2.5, 9, 5);
  sun.castShadow = true;
  sun.shadow.mapSize.set(detail, detail);
  sun.shadow.radius = 7;
  sun.shadow.bias = -0.0004;
  sun.shadow.normalBias = 0.03;
  Object.assign(sun.shadow.camera, { left: -reach, right: reach, top: reach, bottom: -reach, far: 30 });
  scene.add(sun, new THREE.HemisphereLight("#ffffff", "#8d9690", 0.9));
}

/** Text as a flat mesh, in the page's own font. */
export function label(text: string, height: number, color: string) {
  const canvas = document.createElement("canvas");
  const context = canvas.getContext("2d")!;
  const font = `700 96px ${getComputedStyle(document.body).fontFamily}`;
  context.font = font;
  canvas.width = Math.ceil(context.measureText(text).width) + 8;
  canvas.height = 128;
  context.font = font;
  context.fillStyle = color;
  context.textBaseline = "middle";
  context.fillText(text, 4, 68);
  const map = new THREE.CanvasTexture(canvas);
  map.colorSpace = THREE.SRGBColorSpace;
  map.anisotropy = 8;
  const width = (height * canvas.width) / canvas.height;
  const mesh = new THREE.Mesh(
    new THREE.PlaneGeometry(width, height),
    new THREE.MeshBasicMaterial({ map, transparent: true, toneMapped: false }),
  );
  mesh.userData.width = width;
  return mesh;
}
