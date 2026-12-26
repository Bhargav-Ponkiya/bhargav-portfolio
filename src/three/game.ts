import * as THREE from "three";
import { BLACK, box, cylinder, ease, GREY, label, LIME, lights, paint, RED, solid, WHITE } from "./kit";
import type { Scene3D } from "./stage";

/** What the page shows next to the game. Sent as a "game" event on the canvas. */
export interface GameStatus {
  parts: number;
  total: number;
  /** Seconds of the last launch, if the visitor played it. */
  seconds?: number;
}

const { clamp, lerp } = THREE.MathUtils;
const RADIUS = 0.42;
const REACH = 1.05;
const STEP = 0.62;

interface Part {
  group: THREE.Group;
  sign: THREE.Group;
  home: THREE.Vector3;
  from: THREE.Vector3;
  state: "ground" | "flying" | "mounted";
  /** Time in the current state. */
  age: number;
  fall: number;
}

/** Five rocket stages, bottom to top. */
function rocketParts() {
  const stage = (color: string, stripe: string) => {
    const group = new THREE.Group();
    group.add(cylinder(0.56, STEP - 0.03, paint(color)));
    const ring = cylinder(0.575, 0.09, paint(stripe));
    ring.position.y = -0.12;
    group.add(ring);
    return group;
  };
  const cloud = stage(BLACK, LIME);
  for (let i = 0; i < 4; i++) {
    const fin = box(0.5, 0.62, 0.1, paint(LIME), 0.05);
    const a = (i / 4) * Math.PI * 2 + 0.5;
    fin.position.set(Math.cos(a) * 0.72, -0.06, Math.sin(a) * 0.72);
    fin.rotation.y = -a;
    cloud.add(fin);
  }
  const frontend = new THREE.Group();
  const profile = [
    [0.56, -0.3],
    [0.55, -0.05],
    [0.47, 0.3],
    [0.31, 0.62],
    [0.12, 0.84],
    [0, 0.88],
  ].map(([x, y]) => new THREE.Vector2(x, y));
  const nose = solid(new THREE.LatheGeometry(new THREE.SplineCurve(profile).getPoints(40), 48), paint(WHITE));
  const frame = cylinder(0.22, 0.08, paint(BLACK));
  const glass = cylinder(0.15, 0.1, paint(LIME, 0.15));
  for (const part of [frame, glass]) {
    part.rotation.x = Math.PI / 2 - 0.18;
    part.position.set(0, 0.1, 0.52);
  }
  frontend.add(nose, frame, glass);
  return [
    { name: "Cloud", group: cloud },
    { name: "Database", group: stage(WHITE, BLACK) },
    { name: "Backend", group: stage(BLACK, GREY) },
    { name: "AI and voice", group: stage(LIME, BLACK) },
    { name: "Frontend", group: frontend },
  ];
}

function makeBug() {
  const group = new THREE.Group();
  const shell = solid(new THREE.SphereGeometry(0.36, 32, 20, 0, Math.PI * 2, 0, Math.PI / 2), paint(RED));
  shell.scale.set(1, 0.95, 1.2);
  shell.position.y = 0.1;
  const seam = box(0.05, 0.03, 0.8, paint(BLACK), 0.01);
  seam.position.y = 0.44;
  seam.scale.z = 0.55;
  const head = solid(new THREE.SphereGeometry(0.19, 24, 16), paint(BLACK));
  head.position.set(0, 0.17, 0.44);
  group.add(shell, seam, head);
  for (const x of [-0.08, 0.08]) {
    const eye = solid(new THREE.SphereGeometry(0.05, 12, 8), paint(WHITE));
    eye.position.set(x, 0.24, 0.59);
    group.add(eye);
  }
  const legs = Array.from({ length: 6 }, (_, i) => {
    const leg = box(0.34, 0.05, 0.06, paint(BLACK), 0.02);
    leg.position.set(i % 2 ? 0.4 : -0.4, 0.08, (Math.floor(i / 2) - 1) * 0.26);
    group.add(leg);
    return leg;
  });
  return { group, legs, goal: new THREE.Vector3(), speed: 0.7 + Math.random() * 0.3 };
}

/**
 * From idea to launch: roll the ball over the five parts, avoid the bugs, and
 * the finished rocket takes off. It plays by itself until a visitor takes over.
 */
export function create(canvas: HTMLCanvasElement): Scene3D {
  const scene = new THREE.Scene();
  lights(scene, 11);
  const floorElement = canvas.closest("section")!.querySelector<HTMLElement>("[data-floor]")!;

  const ground = new THREE.Mesh(new THREE.PlaneGeometry(80, 80), new THREE.ShadowMaterial({ opacity: 0.2 }));
  ground.rotation.x = -Math.PI / 2;
  ground.receiveShadow = true;
  scene.add(ground);
  const dots = new THREE.InstancedMesh(
    new THREE.CircleGeometry(0.035, 10).rotateX(-Math.PI / 2),
    new THREE.MeshBasicMaterial({ color: "#8b928e", transparent: true, opacity: 0.55 }),
    900,
  );
  dots.position.y = 0.005;
  dots.frustumCulled = false;
  scene.add(dots);

  const pad = new THREE.Group();
  const base = cylinder(1.12, 0.12, paint(BLACK));
  base.position.y = 0.06;
  const ring = cylinder(0.92, 0.04, paint(LIME));
  ring.position.y = 0.13;
  const inner = cylinder(0.8, 0.05, paint(BLACK));
  inner.position.y = 0.135;
  const rocket = new THREE.Group();
  pad.add(base, ring, inner, rocket);
  scene.add(pad);

  const ball = new THREE.Group();
  const stripe = solid(new THREE.TorusGeometry(RADIUS * 0.97, 0.045, 12, 64), paint(BLACK));
  const stripe2 = stripe.clone();
  stripe2.rotation.y = Math.PI / 2;
  ball.add(solid(new THREE.SphereGeometry(RADIUS, 48, 32), paint(LIME, 0.25)), stripe, stripe2);
  scene.add(ball);

  const parts: Part[] = rocketParts().map(({ name, group }) => {
    const sign = new THREE.Group();
    const text = label(name, 0.34, "#101211");
    text.position.z = 0.045;
    sign.add(box(text.userData.width + 0.26, 0.44, 0.08, paint(WHITE), 0.08), text);
    scene.add(group, sign);
    return { group, sign, home: new THREE.Vector3(), from: new THREE.Vector3(), state: "ground", age: 0, fall: 0 };
  });

  const bugs = [makeBug(), makeBug()];
  for (const b of bugs) scene.add(b.group);

  const flame = solid(new THREE.ConeGeometry(0.4, 1.5, 32), paint(LIME, 0.6));
  (flame.material as THREE.MeshStandardMaterial).emissive.set(LIME);
  flame.castShadow = false;
  flame.rotation.x = Math.PI;
  flame.visible = false;
  rocket.add(flame);
  const smoke = Array.from({ length: 26 }, () => {
    const puff = solid(new THREE.SphereGeometry(0.3, 20, 14), paint(WHITE, 0.95));
    puff.visible = false;
    scene.add(puff);
    return { puff, age: 9, v: new THREE.Vector3() };
  });

  // The playing field, in world units. `layout` fits it to the page.
  const field = { left: -7, right: 7, back: -2, front: 2.5 };
  const velocity = new THREE.Vector3();
  const goal = new THREE.Vector3();
  const v = new THREE.Vector3();
  let placed = false;
  let control = 0; // seconds of visitor control left
  let holding = false; // the mouse is over the field
  let played = false; // this round was the visitor's
  let clock = 0;
  let safe = 3; // seconds without bug hits
  let flight = -1; // seconds since take-off
  let puffTimer = 0;
  const keys = new Set<string>();

  const report = (seconds?: number) => {
    const detail: GameStatus = {
      parts: parts.filter((p) => p.state !== "ground").length,
      total: parts.length,
      seconds,
    };
    canvas.dispatchEvent(new CustomEvent("game", { detail }));
  };

  const flat = (a: THREE.Vector3, b: THREE.Vector3) => Math.hypot(a.x - b.x, a.z - b.z);
  const inside = (p: THREE.Vector3, margin = 0.6, side = margin) => {
    p.x = clamp(p.x, field.left + side, field.right - side);
    p.z = clamp(p.z, field.back + margin, field.front - margin * 0.6);
    return p;
  };
  // A free spot: the best of many random ones.
  const spot = (out: THREE.Vector3, others: THREE.Vector3[]) => {
    let best = -1;
    for (let i = 0; i < 40; i++) {
      v.set(lerp(field.left, field.right, Math.random()), 0, lerp(field.back, field.front, Math.random()));
      inside(v, 0.95, 1.4);
      const room = Math.min(flat(v, pad.position) - 1.9, flat(v, ball.position) - 0.4, ...others.map((o) => flat(v, o)));
      if (room > best) {
        best = room;
        out.copy(v);
      }
      if (best > 2.6) break;
    }
    return out;
  };
  const scatter = () => {
    parts.forEach((p, i) => {
      spot(p.home, parts.slice(0, i).map((o) => o.home));
      p.state = "ground";
      p.age = -i * 0.13;
      p.fall = 0.7;
      scene.add(p.group);
    });
    clock = 0;
    played = false;
    flight = -1;
    rocket.position.set(0, 0.16, 0);
    rocket.rotation.set(0, 0, 0);
    flame.visible = false;
    report();
  };
  const puff = (spread: number, y: number) => {
    const s = smoke.find((o) => o.age > 1.6);
    if (!s) return;
    const a = Math.random() * Math.PI * 2;
    s.age = 0;
    s.puff.position.set(pad.position.x + Math.cos(a) * 0.3, y, pad.position.z + Math.sin(a) * 0.3);
    s.v.set(Math.cos(a) * spread, 0.3 + Math.random() * 0.5, Math.sin(a) * spread * 0.8);
  };

  return {
    scene,
    view: { width: 1, height: 1, target: new THREE.Vector3(), from: new THREE.Vector3(0, 0.62, 1) },

    layout(camera) {
      const box = canvas.getBoundingClientRect();
      const floor = floorElement.getBoundingClientRect();
      const small = box.width < 700;
      const scale = small ? 47 : clamp(box.width / 17, 58, 92); // pixels in a unit
      const slope = Math.tan(THREE.MathUtils.degToRad(camera.fov / 2));
      camera.position.set(0, 0.62, 1).setLength(box.height / scale / 2 / slope);
      camera.lookAt(0, 0, 0);
      // Move the picture so that the field's middle is the floor's middle.
      const shift = floor.top + floor.height / 2 - (box.top + box.height / 2);
      camera.setViewOffset(box.width, box.height, 0, -shift, box.width, box.height);
      camera.updateMatrixWorld();

      const at = (x: number, y: number) => {
        v.set(((x - box.left) / box.width) * 2 - 1, 1 - ((y - box.top) / box.height) * 2, 0.5).unproject(camera);
        v.sub(camera.position);
        return v.multiplyScalar(-camera.position.y / v.y).add(camera.position);
      };
      const width = Math.min(floor.width, 1500);
      const middle = floor.left + floor.width / 2;
      // Room for the signs at the back, and for the hint at the front.
      const front = floor.bottom - (small ? 72 : 50);
      field.left = at(middle - width / 2, front).x;
      field.right = -field.left;
      field.front = at(middle, front).z;
      field.back = at(middle, floor.top + (small ? 60 : 78)).z;
      pad.position.set(small ? 0 : field.right * 0.27, 0, lerp(field.back, field.front, small ? 0.42 : 0.16));

      bugs[1].group.visible = !small;

      let n = 0;
      const m = new THREE.Matrix4();
      for (let x = Math.ceil(field.left); x <= field.right; x++)
        for (let z = Math.ceil(field.back); z <= field.front && n < 900; z++) dots.setMatrixAt(n++, m.makeTranslation(x, 0, z));
      dots.count = n;
      dots.instanceMatrix.needsUpdate = true;

      if (!placed) {
        placed = true;
        ball.position.set(field.left * 0.55, RADIUS, field.front * 0.4);
        bugs.forEach((b, i) => {
          b.group.position.set(field.right * (i ? 0.85 : -0.1), 0, field.front * 0.5);
          b.goal.copy(b.group.position);
        });
        scatter();
      } else {
        inside(ball.position);
        for (const p of parts) inside(p.home, 0.95, 1.4);
        for (const b of bugs) inside(b.goal);
      }
    },

    finish() {
      parts.forEach((p, i) => {
        p.state = "mounted";
        p.sign.visible = false;
        rocket.add(p.group);
        p.group.position.set(0, STEP * (i + 0.5), 0);
      });
    },

    attach(camera) {
      const controller = new AbortController();
      const on = { signal: controller.signal, passive: true };
      const aim = (e: MouseEvent) => {
        const box = canvas.getBoundingClientRect();
        v.set(((e.clientX - box.left) / box.width) * 2 - 1, 1 - ((e.clientY - box.top) / box.height) * 2, 0.5);
        v.unproject(camera).sub(camera.position);
        goal.copy(v.multiplyScalar(-camera.position.y / v.y).add(camera.position)).setY(0);
        inside(goal);
        played = true;
      };
      floorElement.addEventListener("pointermove", (e) => {
        if (e.pointerType !== "mouse") return;
        aim(e);
        holding = true;
      }, on);
      floorElement.addEventListener("pointerleave", () => {
        if (holding) control = 1.2;
        holding = false;
      }, on);
      // On a phone a tap sends the ball, and a swipe still scrolls the page.
      floorElement.addEventListener("click", (e) => {
        aim(e);
        control = 5;
      }, on);
      floorElement.addEventListener("keydown", (e) => {
        if (!e.key.startsWith("Arrow")) return;
        e.preventDefault();
        keys.add(e.key);
        played = true;
      }, { signal: controller.signal });
      floorElement.addEventListener("keyup", (e) => keys.delete(e.key), on);
      floorElement.addEventListener("blur", () => keys.clear(), on);
      return () => controller.abort();
    },

    update(t, dt) {
      if (!dt) return;
      clock += dt;
      safe -= dt;
      control -= dt;

      // ── Ball
      const steering = holding || control > 0 || keys.size > 0;
      let speed = 9;
      if (keys.size) {
        goal.copy(ball.position);
        goal.x += (Number(keys.has("ArrowRight")) - Number(keys.has("ArrowLeft"))) * 2.2;
        goal.z += (Number(keys.has("ArrowDown")) - Number(keys.has("ArrowUp"))) * 2.2;
        control = 1.5;
      } else if (!steering) {
        speed = 3.4;
        const next = parts
          .filter((p) => p.state === "ground" && p.age > 0.8)
          .sort((a, b) => flat(a.home, ball.position) - flat(b.home, ball.position))[0];
        if (next) goal.copy(next.home);
        for (const b of bugs) {
          const d = flat(b.group.position, ball.position);
          if (b.group.visible && d < 2.2 && safe < 0.5) goal.addScaledVector(v.subVectors(ball.position, b.group.position).setY(0).normalize(), (2.2 - d) * 3.2);
        }
      }
      inside(goal);
      v.subVectors(goal, ball.position).setY(0);
      const wanted = Math.min(speed, v.length() * 4.5);
      if (v.lengthSq() > 0.0001) v.setLength(wanted);
      velocity.lerp(v, 1 - Math.exp(-dt * 6));
      // The launch pad is solid.
      const nearPad = flat(ball.position, pad.position);
      if (nearPad < 1.55) {
        v.subVectors(ball.position, pad.position).setY(0).normalize();
        ball.position.addScaledVector(v, 1.55 - nearPad);
        const inwards = velocity.dot(v);
        if (inwards < 0) velocity.addScaledVector(v, -inwards);
        // Round it by the front: there is no room behind.
        if (flat(goal, pad.position) > 0.8) {
          if (Math.abs(v.x) > 0.6) velocity.z += dt * 40;
          else velocity.x += Math.sign(goal.x - ball.position.x) * dt * 40;
        }
      }
      ball.position.addScaledVector(velocity, dt);
      inside(ball.position, RADIUS).setY(RADIUS);
      const moved = velocity.length() * dt;
      if (moved > 0.0001) ball.rotateOnWorldAxis(v.set(velocity.z, 0, -velocity.x).normalize(), moved / RADIUS);

      // ── Bugs
      for (const b of bugs) {
        if (!b.group.visible) continue;
        const p = b.group.position;
        if (flat(p, b.goal) < 0.3 || flat(p, pad.position) < 1.5) {
          b.goal.set(lerp(field.left, field.right, Math.random()), 0, lerp(field.back, field.front, Math.random()));
          inside(b.goal);
          if (flat(p, pad.position) < 1.5) p.addScaledVector(v.subVectors(p, pad.position).setY(0).normalize(), 0.06);
        }
        v.subVectors(b.goal, p).setY(0).normalize();
        p.addScaledVector(v, b.speed * dt);
        const turn = Math.atan2(v.x, v.z) - b.group.rotation.y;
        b.group.rotation.y += Math.atan2(Math.sin(turn), Math.cos(turn)) * Math.min(1, dt * 6);
        b.legs.forEach((leg, i) => (leg.rotation.y = 0.5 * Math.sin(t * 16 + (i % 3) * 2)));
        if (safe < 0 && flight < 0 && flat(p, ball.position) < 0.7) {
          safe = 8; // the next bug is far away
          velocity.copy(v.subVectors(ball.position, p).setY(0).normalize().multiplyScalar(6));
          // A bug costs one part: the last one goes back to the ground.
          const lost = parts.filter((o) => o.state === "mounted").pop();
          if (lost) {
            lost.group.getWorldPosition(lost.from);
            scene.add(lost.group);
            lost.state = "ground";
            lost.age = 0.3 * 0.75;
            lost.fall = lost.from.y;
            spot(lost.home, parts.filter((o) => o !== lost).map((o) => o.home));
            report();
          }
        }
      }
      ball.scale.setScalar(safe > 7 ? 1 + 0.14 * Math.sin(t * 40) * (safe - 7) : 1);

      // ── Parts
      let height = STEP / 2;
      parts.forEach((p, i) => {
        p.age += dt;
        const at = height;
        if (p.state !== "ground") height += STEP;
        if (p.state === "ground") {
          // Pops up, drops and bounces once.
          const k = clamp(p.age / 0.75, 0, 1);
          const drop = k < 0.6 ? 1 - (k / 0.6) ** 2 : 0.12 * (1 - ((k - 0.8) / 0.2) ** 2);
          p.group.position.set(p.home.x, 0.42 + Math.max(0, drop) * p.fall + 0.06 * Math.sin(t * 2 + i), p.home.z);
          p.group.rotation.set(0, t * 0.6 + i, 0);
          p.group.scale.setScalar(clamp(p.age / 0.3, 0.001, 1));
          if (p.age > 0.7 && flight < 0 && flat(p.home, ball.position) < REACH) {
            p.state = "flying";
            p.age = 0;
            p.from.copy(p.group.position);
            report();
          }
        } else if (p.state === "flying") {
          const k = Math.min(1, p.age / 0.75);
          const e = k * k * (3 - 2 * k);
          v.copy(pad.position).setY(0.16 + at);
          p.group.position.lerpVectors(p.from, v, e);
          p.group.position.y += Math.sin(k * Math.PI) * 2.4;
          p.group.rotation.set(0, (1 - e) * 9, 0);
          if (k === 1) {
            p.state = "mounted";
            p.age = 0;
            rocket.add(p.group);
            p.group.position.set(0, at, 0);
            puff(1.4, 0.3);
            puff(1.4, 0.3);
          }
        } else {
          p.group.position.set(0, ease(p.group.position.y, at, dt, 12), 0);
          p.group.rotation.set(0, 0, 0);
          p.group.scale.setScalar(1 + 0.16 * Math.exp(-p.age * 7) * Math.sin(p.age * 24));
        }
        p.sign.visible = p.state === "ground" && p.age > 0.3;
        p.sign.position.copy(p.group.position);
        p.sign.position.y += i === 4 ? 1.35 : 0.85;
        p.sign.rotation.x = -0.35;
      });

      // ── Launch
      if (flight < 0 && parts.every((p) => p.state === "mounted" && p.age > 0.5)) {
        flight = 0;
        report(played ? clock : undefined);
      }
      if (flight >= 0) {
        flight += dt;
        const up = Math.max(0, flight - 0.9);
        rocket.position.y = 0.16 + 4.2 * up * up;
        rocket.position.x = up ? 0 : 0.035 * Math.sin(t * 70);
        rocket.rotation.y = up * 0.8;
        flame.visible = up > 0.12;
        flame.position.y = -0.7;
        flame.scale.set(1, 0.8 + 0.3 * Math.sin(t * 50), 1);
        puffTimer += dt;
        if (flight > 0.2 && flight < 2 && puffTimer > 0.05) {
          puffTimer = 0;
          puff(2.4, 0.25);
        }
        if (flight > 3.6) scatter();
      }
      for (const s of smoke) {
        s.age += dt;
        s.puff.visible = s.age < 1.6;
        if (!s.puff.visible) continue;
        s.v.multiplyScalar(Math.exp(-dt * 1.7));
        s.puff.position.addScaledVector(s.v, dt);
        s.puff.scale.setScalar(Math.max(0.001, Math.sin((s.age / 1.6) * Math.PI) * 1.5));
      }
    },
  };
}
