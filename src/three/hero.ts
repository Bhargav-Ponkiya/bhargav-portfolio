import * as THREE from "three";
import portrait from "@/assets/portrait-cutout.webp";
import { BLACK, ease, lights, LIME, WHITE } from "./kit";
import { layer, THICK } from "./layers";
import type { Scene3D } from "./stage";

const YAW = -0.45;

/** The layers of a product open up under the person who builds them. */
export function create(): Scene3D {
  const scene = new THREE.Scene();
  lights(scene);
  const stack = new THREE.Group();
  scene.add(stack);

  const layers = [
    layer("screen", "Frontend", WHITE),
    layer("backend", "Backend", BLACK),
    layer("ai", "AI and voice", LIME),
    layer("data", "Database", WHITE),
    layer("cloud", "Cloud", BLACK),
  ];
  stack.add(...layers.map((l) => l.group));

  const texture = new THREE.Texture();
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = 8;
  const image = new Image();
  image.src = portrait.src;
  const ready = image.decode().then(() => {
    texture.image = image;
    texture.needsUpdate = true;
  });
  const width = 3.15;
  const height = (width * portrait.height) / portrait.width;
  const person = new THREE.Mesh(
    new THREE.PlaneGeometry(width, height),
    new THREE.MeshBasicMaterial({ map: texture, transparent: true, alphaTest: 0.02, toneMapped: false }),
  );
  layers[0].group.add(person);

  let open = 0;
  return {
    scene,
    ready,
    view: {
      width: 6.2,
      height: 7.4,
      target: new THREE.Vector3(-0.22, 0.38, 0.8),
      from: new THREE.Vector3(0, 0.42, 1),
    },
    update(t, dt, pointer) {
      open = ease(open, t > 0.35 ? 1 : 0, dt, 2.6);
      const gap = THICK + 0.03 + open * 0.26;
      layers.forEach((l, i) => {
        const wave = open * 0.035 * Math.sin(t * 1.1 - i * 0.7);
        l.group.position.y = (2 - i) * gap - 0.35 + wave;
        // Lower layers slide out like drawers, so their parts can be seen.
        l.group.position.z = i * open * 0.42;
        l.parts.scale.y = i ? Math.max(0.001, open) : 1;
        l.group.rotation.y = open * 0.05 * Math.sin(t * 0.5 - i * 0.8);
        l.update(t);
      });
      const yaw = YAW + pointer.x * 0.38 + open * 0.09 * Math.sin(t * 0.4);
      stack.rotation.set(pointer.y * 0.1, yaw, 0);
      // The portrait keeps facing the visitor, with a slight turn for depth.
      person.position.set(-0.12, height / 2 + THICK / 2 - 0.12, 0.15);
      person.rotation.y = -yaw * 0.8 - layers[0].group.rotation.y;
    },
  };
}
