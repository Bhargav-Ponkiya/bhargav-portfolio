import * as THREE from "three";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";

export interface Scene3D {
  scene: THREE.Scene;
  /** What must fit in the canvas, and where the camera looks from. */
  view: { width: number; height: number; target: THREE.Vector3; from: THREE.Vector3 };
  /** `pointer` runs from -1 to 1 on both axes, already smoothed. */
  update(time: number, dt: number, pointer: THREE.Vector2): void;
  select?(index: number): void;
  /** Places the camera itself, instead of fitting `view`. */
  layout?(camera: THREE.PerspectiveCamera): void;
  /** Jumps to the finished state, for visitors who turned motion off. */
  finish?(): void;
  /** Listens for input. Returns how to stop. */
  attach?(camera: THREE.PerspectiveCamera): () => void;
}

export interface Stage {
  select(index: number): void;
  dispose(): void;
}

/** Runs a scene in a canvas. It only draws while the canvas is on screen. */
export function mount(
  canvas: HTMLCanvasElement,
  create: (canvas: HTMLCanvasElement) => Scene3D,
): Stage {
  const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true });
  renderer.toneMapping = THREE.NeutralToneMapping;
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFShadowMap;

  const { scene, view, update, select, layout, attach, finish } = create(canvas);
  const pmrem = new THREE.PMREMGenerator(renderer);
  scene.environment = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
  scene.environmentIntensity = 0.55;
  pmrem.dispose();

  const camera = new THREE.PerspectiveCamera(24, 1, 0.1, 100);
  const direction = view.from.clone().normalize();
  let ratio = Math.min(devicePixelRatio, 2);

  const resize = () => {
    const { clientWidth: w, clientHeight: h } = canvas;
    if (!w || !h) return;
    renderer.setPixelRatio(ratio);
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    const slope = Math.tan(THREE.MathUtils.degToRad(camera.fov / 2));
    const distance = Math.max(view.height / 2 / slope, view.width / 2 / (slope * camera.aspect));
    if (layout) layout(camera);
    else {
      camera.position.copy(view.target).addScaledVector(direction, distance);
      camera.lookAt(view.target);
    }
    camera.updateProjectionMatrix();
    renderer.render(scene, camera);
  };

  const target = new THREE.Vector2();
  const pointer = new THREE.Vector2();
  let time = 0;
  let last = 0;
  let frame = 0;
  let visible = false;
  let slow = 0;

  const tick = (now: number) => {
    frame = requestAnimationFrame(tick);
    const real = last ? (now - last) / 1000 : 0;
    last = now;
    const dt = Math.min(real, 0.05);
    time += dt;
    pointer.lerp(target, 1 - Math.exp(-dt * 5));
    update(time, dt, pointer);
    renderer.render(scene, camera);

    // A weak device gets fewer pixels, then no shadows, instead of a stutter.
    slow = real > 0.03 ? slow + 1 : Math.max(0, slow - 1);
    if (slow > 30) {
      slow = 0;
      if (ratio > 1) {
        ratio = 1;
        resize();
      } else if (renderer.shadowMap.enabled) {
        renderer.shadowMap.enabled = false;
        scene.traverse((o) => {
          if (o instanceof THREE.Mesh) for (const m of [o.material].flat()) m.needsUpdate = true;
        });
      }
    }
  };
  const run = () => {
    cancelAnimationFrame(frame);
    last = 0;
    if (visible && !still && !document.hidden) frame = requestAnimationFrame(tick);
  };
  // Without motion the scene jumps to its finished state.
  const settle = () => {
    if (finish) finish();
    else for (let i = 0; i < 80; i++) update((time += 0.05), 0.05, pointer);
    renderer.render(scene, camera);
  };

  const onMove = (e: PointerEvent) => {
    if (e.pointerType !== "mouse") return;
    const box = canvas.getBoundingClientRect();
    target.set(
      THREE.MathUtils.clamp((e.clientX - box.left - box.width / 2) / (innerWidth / 2), -1, 1),
      THREE.MathUtils.clamp((e.clientY - box.top - box.height / 2) / (innerHeight / 2), -1, 1),
    );
  };

  const observers = [
    new ResizeObserver(resize),
    // A busy page reports several changes at once. The last one is true now.
    new IntersectionObserver((entries) => {
      visible = entries[entries.length - 1].isIntersecting;
      run();
    }),
  ];
  const detach = still ? undefined : attach?.(camera);
  const dispose = () => {
    cancelAnimationFrame(frame);
    for (const o of observers) o.disconnect();
    document.removeEventListener("visibilitychange", run);
    window.removeEventListener("pointermove", onMove);
    detach?.();
    scene.traverse((o) => {
      if (!(o instanceof THREE.Mesh)) return;
      o.geometry.dispose();
      for (const m of [o.material].flat()) {
        m.map?.dispose();
        m.dispose();
      }
    });
    scene.environment?.dispose();
    renderer.dispose();
  };

  resize();
  update(0, 0, pointer);
  renderer.render(scene, camera);
  if (still) settle();
  for (const o of observers) o.observe(canvas);
  document.addEventListener("visibilitychange", run);
  window.addEventListener("pointermove", onMove, { passive: true });

  return {
    select(index) {
      select?.(index);
      if (still) settle();
    },
    dispose,
  };
}
