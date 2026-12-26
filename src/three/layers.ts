import * as THREE from "three";
import { BLACK, box, cylinder, GREY, label, LIME, paint, WHITE } from "./kit";

export const SIZE = 3.6;
export const THICK = 0.36;

export interface Layer {
  group: THREE.Group;
  slab: THREE.MeshStandardMaterial;
  /** The working parts on top. Scale y from 0 to 1 to raise them. */
  parts: THREE.Group;
  update(time: number): void;
}

type Parts = (group: THREE.Group, dark: boolean, accent: string) => (time: number) => void;

const at = <T extends THREE.Object3D>(object: T, x: number, y: number, z: number) => {
  object.position.set(x, y, z);
  return object;
};

// Each part is a small working model of what its layer does.
const builders: Record<string, Parts> = {
  // The screen he sits behind, with a small chart
  screen(group, _dark, accent) {
    const screen = new THREE.Group();
    screen.add(box(3.42, 1, 0.14, paint(BLACK), 0.07));
    const line = paint(GREY);
    [1.05, 0.8].forEach((w, i) => screen.add(at(box(w, 0.1, 0.04, line, 0.02), -1.4 + w / 2, 0.24 - i * 0.2, 0.08)));
    screen.add(at(box(0.62, 0.2, 0.05, paint(accent), 0.05), -1.09, -0.24, 0.08));
    const bars = Array.from({ length: 7 }, (_, i) =>
      at(box(0.15, 1, 0.05, paint(i === 5 ? accent : WHITE), 0.03), 0.02 + i * 0.23, 0, 0.08),
    );
    screen.add(...bars);
    group.add(at(screen, 0, 0.5, 1.2));
    return (t) =>
      bars.forEach((b, i) => {
        const h = 0.36 + 0.24 * Math.sin(t * 0.9 + i * 1.3) * Math.cos(t * 0.35 + i);
        b.scale.y = h;
        b.position.y = h / 2 - 0.33;
      });
  },

  // A web page lying on its back
  frontend(group, dark, accent) {
    const card = paint(dark ? WHITE : BLACK);
    group.add(at(box(3, 0.07, 0.3, card), 0, 0.035, -1.45));
    group.add(at(box(3, 0.07, 1.1, paint(GREY)), 0, 0.035, -0.55));
    const cards = [-1.03, 0, 1.03].map((x, i) =>
      at(box(0.92, 0.12, 0.95, i === 1 ? paint(accent) : card), x, 0.06, 1),
    );
    group.add(...cards);
    return (t) => cards.forEach((c, i) => (c.position.y = 0.09 + 0.05 * Math.sin(t * 1.6 - i * 0.9)));
  },

  // Services that send each other messages
  backend(group, dark, accent) {
    const spots = [
      [-1.2, -1],
      [0, -1.15],
      [1.2, -0.5],
      [-0.75, 1.05],
      [0.75, 1.1],
      [0, 0],
    ].map(([x, z]) => new THREE.Vector3(x, 0.17, z));
    const node = paint(dark ? WHITE : BLACK);
    const wire = paint(GREY);
    const pulses: THREE.Mesh[] = [];
    spots.forEach((p, i) => {
      group.add(at(box(0.44, 0.3, 0.44, i === 5 ? paint(accent) : node, 0.07), p.x, p.y, p.z));
      if (i === 5) return;
      const line = box(p.length(), 0.03, 0.045, wire, 0.01);
      line.position.set(p.x / 2, 0.06, p.z / 2);
      line.rotation.y = -Math.atan2(p.z, p.x);
      const pulse = new THREE.Mesh(new THREE.SphereGeometry(0.075, 16, 12), paint(accent));
      pulses.push(pulse);
      group.add(line, pulse);
    });
    return (t) =>
      pulses.forEach((pulse, i) => {
        const k = 0.5 + 0.5 * Math.sin(t * 1.4 + i * 1.9);
        pulse.position.set(spots[i].x * k, 0.1, spots[i].z * k);
      });
  },

  // A voice as sound bars
  ai(group) {
    const bar = paint(BLACK);
    const bars = Array.from({ length: 17 }, (_, i) =>
      at(box(0.1, 1, 0.1, bar, 0.05), (i - 8) * 0.19, 0, 1.2),
    );
    const back = bars.map((b) => at(b.clone(), b.position.x, 0, -1.2));
    group.add(...bars, ...back);
    return (t) =>
      bars.forEach((b, i) => {
        const envelope = Math.cos(((i - 8) / 8) * 1.35);
        const h = 0.07 + 0.33 * envelope * Math.abs(Math.sin(t * 2.3 + i * 0.75) * Math.cos(t * 1.1 - i * 0.4));
        for (const m of [b, back[i]]) {
          m.scale.y = h;
          m.position.y = h / 2;
        }
      });
  },

  // Jobs moving along a queue
  queue(group, dark, accent) {
    const job = paint(dark ? WHITE : BLACK);
    group.add(at(box(3.3, 0.05, 0.75, paint(GREY)), 0, 0.03, 1), at(box(3.3, 0.05, 0.75, paint(GREY)), 0, 0.03, -0.9));
    const jobs = Array.from({ length: 10 }, (_, i) => box(0.36, 0.28, 0.42, i % 5 === 2 ? paint(accent) : job, 0.05));
    group.add(...jobs);
    return (t) =>
      jobs.forEach((j, i) => {
        const front = i < 5;
        const u = (((i % 5) / 5 + t * 0.07) % 1) * 2 - 1;
        j.position.set((front ? u : -u) * 1.42, 0.2, front ? 1 : -0.9);
        j.scale.setScalar(Math.min(1, (1 - Math.abs(u)) * 9 + 0.001));
      });
  },

  // Stores that fill up
  data(group, dark, accent) {
    const store = paint(dark ? WHITE : BLACK);
    const stores: THREE.Mesh[] = [];
    for (let i = 0; i < 9; i++) {
      const c = at(cylinder(0.4, 1, i === 4 || i === 6 ? paint(accent) : store), ((i % 3) - 1) * 1.12, 0, (Math.floor(i / 3) - 1) * 1.12);
      stores.push(c);
    }
    group.add(...stores);
    return (t) =>
      stores.forEach((c, i) => {
        const h = 0.2 + 0.11 * Math.sin(t * 1.1 + i * 1.7);
        c.scale.y = h;
        c.position.y = h / 2;
      });
  },

  // Servers with status lights
  cloud(group, dark, accent) {
    const rack = paint(dark ? WHITE : BLACK);
    const lamps: THREE.MeshStandardMaterial[] = [];
    for (let i = 0; i < 6; i++) {
      const x = ((i % 3) - 1) * 1.12;
      const z = i < 3 ? -0.8 : 0.85;
      group.add(at(box(0.95, 0.34, 1.1, rack, 0.06), x, 0.17, z));
      for (let k = 0; k < 3; k++) {
        const lamp = paint(accent);
        lamp.emissive.set(accent);
        lamps.push(lamp);
        group.add(at(box(0.16, 0.08, 0.04, lamp, 0.02), x - 0.24 + k * 0.24, 0.2, z + 0.555));
      }
    }
    return (t) =>
      lamps.forEach((lamp, i) => (lamp.emissiveIntensity = Math.sin(t * 3 + i * 2.4) > -0.3 ? 0.55 : 0));
  },

  // Checks that turn green one by one
  tests(group) {
    const idle = new THREE.Color(GREY);
    const done = new THREE.Color(BLACK);
    const pegs = Array.from({ length: 25 }, (_, i) =>
      at(box(0.46, 0.14, 0.46, paint(GREY), 0.06), ((i % 5) - 2) * 0.62, 0.07, (Math.floor(i / 5) - 2) * 0.62),
    );
    group.add(...pegs);
    return (t) => {
      const count = (t * 6) % 34;
      pegs.forEach((p, i) => {
        const k = THREE.MathUtils.clamp(count - i, 0, 1);
        (p.material as THREE.MeshStandardMaterial).color.lerpColors(idle, done, k);
        p.position.y = 0.07 + 0.12 * Math.sin(k * Math.PI);
      });
    };
  },
};

export function layer(kind: keyof typeof builders, name: string, color: string, accent = LIME): Layer {
  const dark = color === BLACK;
  const group = new THREE.Group();
  const slab = paint(color);
  group.add(box(SIZE, THICK, SIZE, slab, 0.1));
  const text = label(name, 0.27, dark ? WHITE : "#101211");
  text.position.set(-SIZE / 2 + 0.2 + text.userData.width / 2, 0, SIZE / 2 + 0.004);
  const parts = new THREE.Group();
  parts.position.y = THICK / 2;
  group.add(text, parts);
  return { group, slab, parts, update: builders[kind](parts, dark, accent) };
}
