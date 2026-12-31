import * as THREE from "three";
import type { Tile } from "./gallery";
import { lights, LIME, WHITE } from "./kit";
import { layer } from "./layers";

const kinds = ["frontend", "backend", "ai", "queue", "data", "cloud", "tests"];

/** One layer of the tech stack at work, in the order of the list on the page. */
export function create(index: number): Tile {
  const scene = new THREE.Scene();
  lights(scene, 3.5, 512);
  const { group, update } = layer(kinds[index], LIME, WHITE);
  scene.add(group);
  return {
    scene,
    still: 2,
    view: {
      width: 5.1,
      height: 4.1,
      target: new THREE.Vector3(0, -0.12, 0),
      from: new THREE.Vector3(0, 0.72, 1),
    },
    update(time, pointer) {
      group.rotation.set(pointer.y * 0.06, -0.62 + pointer.x * 0.2 + 0.06 * Math.sin(time * 0.5), 0);
      update(time);
    },
  };
}
