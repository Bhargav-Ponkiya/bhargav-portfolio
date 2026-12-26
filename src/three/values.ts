import * as THREE from "three";
import { mergeVertices } from "three/examples/jsm/utils/BufferGeometryUtils.js";
import { BLACK, box, cylinder, ease, GREY, label, LIME, lights, paint, RED, solid, WHITE } from "./kit";
import type { Scene3D } from "./stage";

interface Model {
  group: THREE.Group;
  /** `t` starts at 0 each time the model comes on stage. */
  update(t: number): void;
}

const { clamp, lerp, smoothstep } = THREE.MathUtils;

/** A tick made of two bars. */
function tick(material: THREE.Material, size: number) {
  const group = new THREE.Group();
  const short = box(0.45 * size, 0.17 * size, 0.14, material, 0.05);
  const long = box(0.95 * size, 0.17 * size, 0.14, material, 0.05);
  short.position.set(-0.3 * size, -0.12 * size, 0);
  short.rotation.z = -Math.PI / 4;
  long.position.set(0.17 * size, 0.05 * size, 0);
  long.rotation.z = Math.PI / 4;
  group.add(short, long);
  return group;
}

/** Own it to the end: a ball visits every stage, and the ring closes. */
function ownership(): Model {
  const group = new THREE.Group();
  const names = ["Design", "Code", "Release", "Docs", "Care"];
  const radius = 1.75;
  const ring = solid(new THREE.TorusGeometry(radius, 0.09, 24, 160), paint(GREY));
  ring.rotation.x = Math.PI / 2;
  const ball = solid(new THREE.SphereGeometry(0.27, 48, 32), paint(LIME, 0.25));
  group.add(ring, ball);
  const stops = names.map((name, i) => {
    const angle = (i / names.length) * Math.PI * 2;
    const material = paint(BLACK);
    const base = cylinder(0.5, 0.2, material);
    base.position.set(Math.sin(angle) * radius, 0, Math.cos(angle) * radius);
    const text = label(name, 0.32, "#101211");
    const plate = box(text.userData.width + 0.24, 0.42, 0.08, paint(WHITE), 0.08);
    text.position.z = 0.045;
    plate.add(text);
    plate.position.copy(base.position).setY(0.72);
    group.add(base, plate);
    return { angle, material, plate };
  });
  const dark = new THREE.Color(BLACK);
  const lime = new THREE.Color(LIME);
  return {
    group,
    update(t) {
      const angle = (t * 0.85) % (Math.PI * 2 + 1.2);
      const a = Math.min(angle, Math.PI * 2);
      ball.position.set(Math.sin(a) * radius, 0.37, Math.cos(a) * radius);
      const turn = -t * 0.12;
      group.rotation.set(0.12, turn, 0);
      for (const s of stops) {
        s.material.color.lerpColors(dark, lime, smoothstep(a - s.angle, -0.15, 0.15));
        s.plate.rotation.y = -turn;
      }
    },
  };
}

/** Obsession: a rough stone is worked until it is a perfect sphere. */
function obsession(): Model {
  const group = new THREE.Group();
  const facets = new THREE.IcosahedronGeometry(1.7, 22);
  facets.deleteAttribute("uv");
  facets.deleteAttribute("normal");
  const geometry = mergeVertices(facets);
  geometry.computeVertexNormals();
  const position = geometry.attributes.position as THREE.BufferAttribute;
  const start = position.clone();
  const rough = new Float32Array(position.count);
  const v = new THREE.Vector3();
  for (let i = 0; i < position.count; i++) {
    v.fromBufferAttribute(start, i);
    rough[i] =
      0.13 * Math.sin(v.x * 3.1 + v.y * 2.3) * Math.cos(v.z * 2.9 - v.y) +
      0.07 * Math.sin(v.x * 7.3 - v.z * 6.1 + v.y * 5.2) +
      0.03 * Math.sin(v.y * 15 + v.x * 13) * Math.sin(v.z * 14);
  }
  const material = new THREE.MeshStandardMaterial({ color: BLACK });
  const stone = solid(geometry, material);
  group.add(stone);
  const dark = new THREE.Color("#3a403d");
  const lime = new THREE.Color(LIME);
  let shown = -1;
  return {
    group,
    update(t) {
      const cycle = t % 9;
      const k = smoothstep(cycle, 0.5, 3.4) * (1 - smoothstep(cycle, 8.2, 9));
      stone.rotation.set(0.2, t * 0.5, 0);
      if (Math.abs(k - shown) < 0.002) return;
      shown = k;
      for (let i = 0; i < position.count; i++) {
        const s = 1 + rough[i] * (1 - k);
        position.setXYZ(i, start.getX(i) * s, start.getY(i) * s, start.getZ(i) * s);
      }
      position.needsUpdate = true;
      geometry.computeVertexNormals();
      material.color.lerpColors(dark, lime, k ** 3);
      material.roughness = lerp(0.95, 0.12, k);
    },
  };
}

/** Not watching the clock: it turns its back, and "done" is what counts. */
function urgency(): Model {
  const group = new THREE.Group();
  const clock = new THREE.Group();
  const body = cylinder(1.75, 0.4, paint(BLACK));
  body.rotation.x = Math.PI / 2;
  const face = cylinder(1.52, 0.06, paint(WHITE));
  face.rotation.x = Math.PI / 2;
  face.position.z = 0.2;
  const back = cylinder(1.52, 0.06, paint(LIME));
  back.rotation.x = Math.PI / 2;
  back.position.z = -0.2;
  clock.add(body, face, back);
  for (let i = 0; i < 12; i++) {
    const mark = box(0.08, i % 3 ? 0.18 : 0.34, 0.05, paint(BLACK), 0.02);
    const a = (i / 12) * Math.PI * 2;
    mark.position.set(Math.sin(a) * 1.28, Math.cos(a) * 1.28, 0.25);
    mark.rotation.z = -a;
    clock.add(mark);
  }
  const hand = (length: number, width: number, color: string, z: number) => {
    const pivot = new THREE.Group();
    const bar = box(width, length, 0.06, paint(color), 0.03);
    bar.position.y = length / 2 - 0.12;
    pivot.position.z = z;
    pivot.add(bar);
    clock.add(pivot);
    return pivot;
  };
  const hours = hand(0.85, 0.13, BLACK, 0.28);
  const minutes = hand(1.25, 0.09, RED, 0.34);
  const done = tick(paint(BLACK), 1.5);
  done.position.z = -0.27;
  done.rotation.y = Math.PI;
  clock.add(done);
  group.add(clock);
  return {
    group,
    update(t) {
      minutes.rotation.z = -t * 3.2;
      hours.rotation.z = -t * 0.27 - 1;
      const cycle = t % 9;
      const flip = smoothstep(cycle, 2.4, 3.6) + smoothstep(cycle, 7.6, 8.8);
      clock.rotation.set(-0.08, flip * Math.PI + 0.32 * Math.sin(t * 0.7), 0);
    },
  };
}

/** Bad news first: the red card comes to the front before the others. */
function honesty(): Model {
  const group = new THREE.Group();
  const cards = Array.from({ length: 5 }, (_, i) => {
    const bad = i === 3;
    const card = box(2.5, 1.6, 0.1, paint(bad ? RED : WHITE), 0.05);
    const ink = paint(bad ? WHITE : GREY);
    if (bad) {
      const stroke = box(0.2, 0.62, 0.05, ink, 0.05);
      const dot = box(0.2, 0.2, 0.05, ink, 0.05);
      stroke.position.set(0, 0.17, 0.07);
      dot.position.set(0, -0.38, 0.07);
      card.add(stroke, dot);
    } else {
      [1.7, 1.9, 1.2].forEach((w, k) => {
        const line = box(w, 0.13, 0.04, ink, 0.02);
        line.position.set(w / 2 - 1, 0.42 - k * 0.38, 0.06);
        card.add(line);
      });
    }
    group.add(card);
    return card;
  });
  return {
    group,
    update(t) {
      const cycle = t % 7;
      const k = smoothstep(cycle, 0.7, 2.2) * (1 - smoothstep(cycle, 5.8, 6.8));
      const arc = Math.sin(k * Math.PI);
      group.rotation.set(0.1, -0.5 + 0.12 * Math.sin(t * 0.6), 0);
      cards.forEach((card, i) => {
        const spot = i * 0.42;
        card.position.set((i - 2) * 0.16, spot - 0.95 + 0.03 * Math.sin(t * 1.3 + i), -i * 0.5 + 1);
        card.rotation.set(0, 0, 0);
        if (i !== 3) return;
        card.position.y = lerp(card.position.y, -0.75, k) + arc * 1.5;
        card.position.z = lerp(card.position.z, 1.9, k);
        card.position.x = lerp(card.position.x, 0.15, k) + arc * 0.3;
        card.rotation.x = -arc * 0.6;
      });
    },
  };
}

/** AI writes, I check: every block passes the gate, and a bad one is thrown out. */
function checking(): Model {
  const group = new THREE.Group();
  const belt = box(5, 0.16, 1.1, paint(BLACK), 0.08);
  belt.position.y = -0.9;
  const gate = new THREE.Group();
  const frame = paint(WHITE);
  for (const z of [-0.78, 0.78]) {
    const post = box(0.34, 2.1, 0.26, frame, 0.08);
    post.position.set(0, 0.05, z);
    gate.add(post);
  }
  const beam = box(0.34, 0.34, 1.82, frame, 0.08);
  beam.position.y = 1.1;
  const lampPaint = paint(LIME);
  const lamp = solid(new THREE.SphereGeometry(0.17, 32, 24), lampPaint);
  lamp.position.y = 1.4;
  gate.add(beam, lamp);
  group.add(belt, gate);
  const COUNT = 6;
  const blocks = Array.from({ length: COUNT }, () => box(0.6, 0.6, 0.6, paint(GREY), 0.09));
  group.add(...blocks);
  const grey = new THREE.Color(GREY);
  const lime = new THREE.Color(LIME);
  const red = new THREE.Color(RED);
  return {
    group,
    update(t) {
      group.rotation.set(0.22, -0.62 + 0.07 * Math.sin(t * 0.5), 0);
      let alarm = 0;
      blocks.forEach((b, i) => {
        const run = i / COUNT + t * 0.085;
        const u = run % 1;
        const bad = (Math.floor(run) * COUNT - i + 60) % 4 === 1;
        const x = u * 5 - 2.5;
        const after = smoothstep(x, -0.1, 0.25);
        const thrown = bad ? clamp((x - 0.35) / 1.3, 0, 1) : 0;
        (b.material as THREE.MeshStandardMaterial).color.lerpColors(grey, bad ? red : lime, after);
        b.position.set(x, -0.52 + Math.sin(thrown * Math.PI) * 0.7 - thrown * thrown * 1.3, thrown * 2.1);
        b.rotation.set(thrown * 4, 0, thrown * 2);
        const end = bad ? 1 - smoothstep(thrown, 0.75, 1) : 1 - smoothstep(u, 0.93, 1);
        b.scale.setScalar(Math.max(0.001, Math.min(smoothstep(u, 0, 0.07), end)));
        if (bad && x > -0.1 && x < 1.2) alarm = 1;
      });
      lampPaint.color.lerpColors(lime, red, alarm);
    },
  };
}

/** One small model per value. The next one grows in as the last one leaves. */
export function create(): Scene3D {
  const scene = new THREE.Scene();
  lights(scene, 4);
  const models = [ownership(), obsession(), urgency(), honesty(), checking()].map((m) => ({
    ...m,
    holder: new THREE.Group(),
    size: 0,
    since: 0,
  }));
  for (const m of models) {
    m.holder.add(m.group);
    scene.add(m.holder);
  }
  const floor = new THREE.Mesh(new THREE.PlaneGeometry(12, 12), new THREE.ShadowMaterial({ opacity: 0.1 }));
  floor.rotation.x = -Math.PI / 2;
  floor.position.y = -2;
  floor.receiveShadow = true;
  scene.add(floor);

  let active = 0;
  return {
    scene,
    view: {
      width: 5.5,
      height: 5,
      target: new THREE.Vector3(0, -0.15, 0),
      from: new THREE.Vector3(0, 0.38, 1),
    },
    select(index) {
      if (index === active) return;
      active = index;
      models[index].since = 0;
    },
    update(_t, dt, pointer) {
      models.forEach((m, i) => {
        m.size = ease(m.size, i === active ? 1 : 0, dt, i === active ? 5 : 9);
        m.holder.visible = m.size > 0.01;
        if (!m.holder.visible) return;
        m.since += dt;
        m.holder.scale.setScalar(m.size);
        m.holder.rotation.set(pointer.y * 0.12, pointer.x * 0.35 + (1 - m.size) * 1.2, 0);
        m.update(m.since);
      });
    },
  };
}
