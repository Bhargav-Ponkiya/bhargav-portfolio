import * as THREE from "three";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";
import { lights, LIME } from "./kit";
import type { Scene3D } from "./stage";

const { damp, smoothstep } = THREE.MathUtils;
const GAP = 0.5;
const COLUMNS = 64;
const ROWS = 26;
const COUNT = COLUMNS * ROWS;

/**
 * The first screen: a calm sea of columns. Its crests turn lime, it rises
 * under the mouse, and a click or a tap sends a ring through it.
 */
export function create(): Scene3D {
  const scene = new THREE.Scene();
  lights(scene, 13);
  const material = new THREE.MeshStandardMaterial({ roughness: 0.32 });
  const columns = new THREE.InstancedMesh(new RoundedBoxGeometry(0.44, 4, 0.44, 1, 0.09), material, COUNT);
  columns.castShadow = columns.receiveShadow = true;
  columns.frustumCulled = false;
  scene.add(columns);

  const low = new THREE.Color("#2a2f2d");
  const lime = new THREE.Color(LIME);
  const color = new THREE.Color();
  const matrix = new THREE.Matrix4();
  const mouse = { x: 0, z: 0, toX: 0, toZ: 0, power: 0, on: false };
  const ring = { x: 0, z: 0, age: 99 };
  let clock = 0;

  const draw = () => {
    // The sea rises from flat when the page opens.
    const rise = smoothstep(clock, 0, 2.2);
    for (let i = 0; i < COUNT; i++) {
      const x = ((i % COLUMNS) - (COLUMNS - 1) / 2) * GAP;
      const z = (Math.floor(i / COLUMNS) - (ROWS - 1) / 2) * GAP;
      let h =
        0.55 * Math.sin(x * 0.42 + clock * 0.55 + 0.6 * Math.sin(z * 0.3)) +
        0.4 * Math.sin(z * 0.62 - clock * 0.45 + x * 0.17) +
        0.18 * Math.sin((x + z) * 0.9 + clock * 0.8);
      const mx = x - mouse.x;
      const mz = z - mouse.z;
      h += 1.15 * mouse.power * Math.exp(-(mx * mx + mz * mz) / 3.2);
      if (ring.age < 4) {
        const d = Math.hypot(x - ring.x, z - ring.z) - ring.age * 6;
        h += 0.9 * Math.exp(-d * d * 1.4) * (1 - ring.age / 4);
      }
      h *= rise;
      matrix.makeTranslation(x, h - 2, z);
      columns.setMatrixAt(i, matrix);
      columns.setColorAt(i, color.lerpColors(low, lime, smoothstep(h, 0.45, 1.15)));
    }
    columns.instanceMatrix.needsUpdate = true;
    columns.instanceColor!.needsUpdate = true;
  };

  return {
    scene,
    view: {
      width: 6.5,
      height: 4.2,
      target: new THREE.Vector3(0, 0, 0.4),
      from: new THREE.Vector3(0.42, 0.42, 1),
    },
    finish() {
      clock = 6;
      draw();
    },
    attach(camera, canvas) {
      const controller = new AbortController();
      const on = { signal: controller.signal, passive: true };
      const v = new THREE.Vector3();
      const aim = (e: MouseEvent) => {
        const r = canvas.getBoundingClientRect();
        if (e.clientY < r.top || e.clientY > r.bottom) return false;
        v.set(((e.clientX - r.left) / r.width) * 2 - 1, 1 - ((e.clientY - r.top) / r.height) * 2, 0.5);
        v.unproject(camera).sub(camera.position);
        if (v.y >= 0) return false;
        v.multiplyScalar(-camera.position.y / v.y).add(camera.position);
        return true;
      };
      window.addEventListener("pointermove", (e) => {
        if (e.pointerType !== "mouse") return;
        const was = mouse.on;
        mouse.on = aim(e);
        if (!mouse.on) return;
        mouse.toX = v.x;
        mouse.toZ = v.z;
        if (!was && mouse.power < 0.05) [mouse.x, mouse.z] = [v.x, v.z];
      }, on);
      document.addEventListener("pointerleave", () => (mouse.on = false), on);
      window.addEventListener("click", (e) => {
        if (aim(e)) Object.assign(ring, { x: v.x, z: v.z, age: 0 });
      }, on);
      return () => controller.abort();
    },
    update(_t, dt) {
      clock += dt;
      ring.age += dt;
      mouse.x = damp(mouse.x, mouse.toX, 6, dt);
      mouse.z = damp(mouse.z, mouse.toZ, 6, dt);
      mouse.power = damp(mouse.power, mouse.on ? 1 : 0, 3, dt);
      draw();
    },
  };
}
