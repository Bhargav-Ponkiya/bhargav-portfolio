import * as THREE from "three";
import { ease, lights, LIME, WHITE } from "./kit";
import { layer, THICK } from "./layers";
import type { Scene3D } from "./stage";

/** The tech stack, one layer pulled out at a time. Same order as the list. */
export function create(): Scene3D {
  const scene = new THREE.Scene();
  lights(scene, 6);
  const stack = new THREE.Group();
  scene.add(stack);
  const layers = [
    layer("frontend", "Frontend", WHITE, WHITE),
    layer("backend", "Backend", WHITE, WHITE),
    layer("ai", "AI and voice", WHITE, WHITE),
    layer("queue", "Background work", WHITE, WHITE),
    layer("data", "Data", WHITE, WHITE),
    layer("cloud", "Cloud", WHITE, WHITE),
    layer("tests", "Testing", WHITE, WHITE),
  ];
  stack.add(...layers.map((l) => l.group));

  const lime = new THREE.Color(LIME);
  const white = new THREE.Color("#e4e7e2");
  const out = layers.map(() => 0);
  let active = 0;

  return {
    scene,
    view: {
      width: 6.5,
      height: 7.2,
      target: new THREE.Vector3(0.1, 0, 0),
      from: new THREE.Vector3(0, 0.5, 1),
    },
    select(index) {
      active = index;
    },
    update(t, dt, pointer) {
      layers.forEach((l, i) => {
        out[i] = ease(out[i], i === active ? 1 : 0, dt, 5);
      });
      // Room opens above the active layer, so its parts can rise.
      let y = 0;
      const heights = layers.map((l, i) => {
        y -= i ? THICK + 0.07 + out[i] * 0.62 + out[i - 1] * 0.3 : 0;
        return y;
      });
      const middle = heights[heights.length - 1] / 2;
      layers.forEach((l, i) => {
        l.group.position.set(out[i] * 0.45, heights[i] - middle, out[i] * 0.4);
        l.slab.color.lerpColors(white, lime, out[i]);
        l.parts.visible = out[i] > 0.02;
        l.parts.scale.y = Math.max(0.001, out[i]);
        if (l.parts.visible) l.update(t);
      });
      stack.rotation.set(pointer.y * 0.08, -0.62 + pointer.x * 0.3 + 0.06 * Math.sin(t * 0.5), 0);
    },
  };
}
