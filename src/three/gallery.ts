import * as THREE from "three";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";

/** A small object that stays in its place on the page. */
export interface Tile {
  scene: THREE.Scene;
  /** What must fit in the picture, and where the camera looks from. */
  view: { width: number; height: number; target: THREE.Vector3; from: THREE.Vector3 };
  /** `pointer` runs from -1 to 1 on both axes, already smoothed. */
  update(time: number, pointer: THREE.Vector2): void;
  /** A moment that shows the idea well, for visitors who turned motion off. */
  still: number;
}

interface Shown {
  tile: Tile;
  canvas: HTMLCanvasElement;
  context: CanvasRenderingContext2D;
  camera: THREE.PerspectiveCamera;
  time: number;
  visible: boolean;
}

/**
 * Browsers allow only a few WebGL canvases, so all tiles share one renderer.
 * It draws the tiles that are on screen, one after the other, and copies each
 * picture to the tile's own canvas.
 */
class Gallery {
  private renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
  private environment: THREE.Texture;
  private shown = new Map<HTMLCanvasElement, Shown>();
  private ratio = Math.min(devicePixelRatio, 2);
  private motion = !matchMedia("(prefers-reduced-motion: reduce)").matches;
  private target = new THREE.Vector2();
  private pointer = new THREE.Vector2();
  private frame = 0;
  private last = 0;
  private slow = 0;
  private turn = 0;
  private halved = false;
  private stop = new AbortController();

  private onSize = new ResizeObserver((entries) => {
    for (const e of entries) {
      const shown = this.shown.get(e.target as HTMLCanvasElement);
      if (shown) this.fit(shown);
    }
  });
  private onScreen = new IntersectionObserver((entries) => {
    // Entries come oldest first, so the last one per tile is true now.
    for (const e of entries) {
      const shown = this.shown.get(e.target as HTMLCanvasElement);
      if (shown) shown.visible = e.isIntersecting;
    }
    this.run();
  });

  constructor() {
    this.renderer.toneMapping = THREE.NeutralToneMapping;
    this.renderer.shadowMap.enabled = true;
    this.renderer.shadowMap.type = THREE.PCFShadowMap;
    this.renderer.setScissorTest(true);
    const pmrem = new THREE.PMREMGenerator(this.renderer);
    this.environment = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
    pmrem.dispose();
    const on = { signal: this.stop.signal, passive: true };
    document.addEventListener("visibilitychange", () => this.run(), on);
    addEventListener(
      "pointermove",
      (e) => {
        if (e.pointerType === "mouse")
          this.target.set((e.clientX / innerWidth) * 2 - 1, (e.clientY / innerHeight) * 2 - 1);
      },
      on,
    );
  }

  add(canvas: HTMLCanvasElement, tile: Tile) {
    tile.scene.environment = this.environment;
    tile.scene.environmentIntensity = 0.55;
    const camera = new THREE.PerspectiveCamera(24, 1, 0.1, 100);
    const shown = { tile, canvas, context: canvas.getContext("2d")!, camera, time: tile.still, visible: false };
    this.shown.set(canvas, shown);
    this.fit(shown);
    this.onSize.observe(canvas);
    this.onScreen.observe(canvas);
  }

  /** Returns true when no tile is left. */
  remove(canvas: HTMLCanvasElement) {
    const shown = this.shown.get(canvas);
    if (!shown) return false;
    this.onSize.unobserve(canvas);
    this.onScreen.unobserve(canvas);
    this.shown.delete(canvas);
    shown.tile.scene.traverse((o) => {
      if (o instanceof THREE.DirectionalLight) o.dispose();
      if (!(o instanceof THREE.Mesh)) return;
      o.geometry.dispose();
      for (const m of [o.material].flat()) {
        m.map?.dispose();
        m.dispose();
      }
    });
    if (this.shown.size) return false;
    cancelAnimationFrame(this.frame);
    this.stop.abort();
    this.onSize.disconnect();
    this.onScreen.disconnect();
    this.environment.dispose();
    this.renderer.dispose();
    return true;
  }

  private fit(shown: Shown) {
    const { canvas, camera, tile } = shown;
    const w = Math.round(canvas.clientWidth * this.ratio);
    const h = Math.round(canvas.clientHeight * this.ratio);
    if (!w || !h) return;
    canvas.width = w;
    canvas.height = h;
    const size = this.renderer.getSize(new THREE.Vector2());
    if (w > size.x || h > size.y) this.renderer.setSize(Math.max(w, size.x), Math.max(h, size.y), false);
    camera.aspect = w / h;
    const slope = Math.tan(THREE.MathUtils.degToRad(camera.fov / 2));
    const { view } = tile;
    const distance = Math.max(view.height / 2 / slope, view.width / 2 / (slope * camera.aspect));
    camera.position.copy(view.target).addScaledVector(view.from.clone().normalize(), distance);
    camera.lookAt(view.target);
    camera.updateProjectionMatrix();
    this.draw(shown);
  }

  private draw({ tile, canvas, context, camera, time }: Shown) {
    const { width: w, height: h } = canvas;
    const { renderer } = this;
    tile.update(time, this.pointer);
    renderer.setViewport(0, 0, w, h);
    renderer.setScissor(0, 0, w, h);
    renderer.render(tile.scene, camera);
    context.clearRect(0, 0, w, h);
    context.drawImage(renderer.domElement, 0, renderer.domElement.height - h, w, h, 0, 0, w, h);
  }

  private run() {
    cancelAnimationFrame(this.frame);
    this.last = 0;
    if (!this.motion || document.hidden) return;
    if ([...this.shown.values()].some((s) => s.visible)) this.frame = requestAnimationFrame(this.tick);
  }

  private tick = (now: number) => {
    this.frame = requestAnimationFrame(this.tick);
    const real = this.last ? (now - this.last) / 1000 : 0;
    this.last = now;
    const dt = Math.min(real, 0.05);
    this.pointer.lerp(this.target, 1 - Math.exp(-dt * 4));
    const visible = [...this.shown.values()].filter((s) => s.visible);
    this.turn++;
    visible.forEach((s, i) => {
      s.time += dt;
      if (!this.halved || (i + this.turn) % 2 === 0) this.draw(s);
    });

    // A weak device gets fewer pixels, then half the frames, instead of a stutter.
    this.slow = real > 0.03 ? this.slow + 1 : Math.max(0, this.slow - 1);
    if (this.slow < 30) return;
    this.slow = 0;
    if (this.ratio > 1) {
      this.ratio = 1;
      for (const s of this.shown.values()) this.fit(s);
    } else this.halved = true;
  };
}

let gallery: Gallery | undefined;

/** Shows a tile in a canvas. Returns how to remove it. Throws without WebGL. */
export function show(canvas: HTMLCanvasElement, create: () => Tile) {
  gallery ??= new Gallery();
  gallery.add(canvas, create());
  return () => {
    if (gallery?.remove(canvas)) gallery = undefined;
  };
}
