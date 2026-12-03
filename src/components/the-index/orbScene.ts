/**
 * THE INDEX. orbital object (Three.js).
 *
 * One thin ring per chapter, nested like contour lines and tilted into
 * perspective. Rings already passed are brighter than rings ahead; the
 * current ring is drawn in the studio's muted cyan, with a small marker
 * travelling round it as the visitor reads through that chapter. A central
 * axis rises with overall page progress.
 *
 * Rendering is on demand only: one frame per state change, plus a short
 * eased transition when the chapter changes. Nothing renders while the
 * canvas or the document is hidden. Everything is disposed on teardown.
 *
 * This module is only ever loaded in the browser, through a dynamic import.
 */
import {
  BufferGeometry,
  Color,
  Float32BufferAttribute,
  Group,
  Line,
  LineBasicMaterial,
  LineLoop,
  Mesh,
  MeshBasicMaterial,
  PerspectiveCamera,
  Scene,
  SphereGeometry,
  WebGLRenderer,
} from "three";

export interface OrbState {
  count: number;
  /** Index of the current chapter, or -1 before the first. */
  active: number;
  /** 0..1 progress through the current chapter. */
  chapterProgress: number;
  /** 0..1 progress through the whole page. */
  pageProgress: number;
}

export interface OrbController {
  update(state: OrbState): void;
  dispose(): void;
}

const CYAN = new Color("hsl(185, 45%, 55%)");
const WHITE = new Color(1, 1, 1);
const SEGMENTS = 96;
const TILT = -1.02;

const ease = (t: number) => 1 - Math.pow(1 - t, 3);

export function createOrb(
  canvas: HTMLCanvasElement,
  size: number,
  initial: OrbState,
  reducedMotion: boolean
): OrbController {
  const renderer = new WebGLRenderer({ canvas, antialias: true, alpha: true, powerPreference: "low-power" });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
  renderer.setSize(size, size, false);
  renderer.setClearColor(0x000000, 0);

  const scene = new Scene();
  const camera = new PerspectiveCamera(30, 1, 0.1, 20);
  camera.position.set(0, 0, 4.2);

  const group = new Group();
  group.rotation.x = TILT;
  scene.add(group);

  const disposables: { dispose(): void }[] = [];
  let rings: { line: LineLoop; material: LineBasicMaterial; radius: number }[] = [];

  const buildRings = (count: number) => {
    rings.forEach(({ line, material }) => {
      group.remove(line);
      line.geometry.dispose();
      material.dispose();
    });
    rings = [];
    for (let i = 0; i < count; i++) {
      const radius = 0.32 + (0.68 * (i + 1)) / count;
      const points: number[] = [];
      for (let s = 0; s < SEGMENTS; s++) {
        const a = (s / SEGMENTS) * Math.PI * 2;
        // A faint wobble makes the rings read as contours rather than a target.
        const r = radius * (1 + 0.025 * Math.sin(a * 3 + i));
        points.push(Math.cos(a) * r, Math.sin(a) * r, 0);
      }
      const geometry = new BufferGeometry();
      geometry.setAttribute("position", new Float32BufferAttribute(points, 3));
      const material = new LineBasicMaterial({ color: WHITE.clone(), transparent: true, opacity: 0.2 });
      const line = new LineLoop(geometry, material);
      group.add(line);
      rings.push({ line, material, radius });
    }
  };

  // Axis: rises with page progress.
  const axisGeometry = new BufferGeometry();
  axisGeometry.setAttribute("position", new Float32BufferAttribute([0, 0, 0, 0, 0, 1], 3));
  const axisMaterial = new LineBasicMaterial({ color: WHITE.clone(), transparent: true, opacity: 0.45 });
  const axis = new Line(axisGeometry, axisMaterial);
  group.add(axis);
  disposables.push(axisGeometry, axisMaterial);

  // Marker on the active ring.
  const markerGeometry = new SphereGeometry(0.055, 16, 12);
  const markerMaterial = new MeshBasicMaterial({ color: CYAN });
  const marker = new Mesh(markerGeometry, markerMaterial);
  group.add(marker);
  disposables.push(markerGeometry, markerMaterial);

  let state = initial;
  buildRings(state.count);

  // Animated values.
  let spin = 0;
  let fromSpin = 0;
  let toSpin = 0;
  let tweenStart = 0;
  let frame = 0;
  let visible = true;
  let dirty = true;

  const apply = () => {
    rings.forEach(({ material }, i) => {
      if (i === state.active) {
        material.color.copy(CYAN);
        material.opacity = 1;
      } else {
        material.color.copy(WHITE);
        material.opacity = i < state.active ? 0.5 : 0.16;
      }
    });
    const ring = rings[Math.max(0, state.active)];
    marker.visible = state.active >= 0 && !!ring;
    if (ring) {
      const a = Math.PI / 2 - state.chapterProgress * Math.PI * 2;
      marker.position.set(Math.cos(a) * ring.radius, Math.sin(a) * ring.radius, 0);
    }
    axis.scale.set(1, 1, 0.08 + 0.92 * state.pageProgress);
    group.rotation.z = spin;
  };

  const render = () => {
    frame = 0;
    if (!visible || document.visibilityState === "hidden") {
      dirty = true;
      return;
    }
    let animating = false;
    if (tweenStart) {
      const t = Math.min(1, (performance.now() - tweenStart) / 700);
      spin = fromSpin + (toSpin - fromSpin) * ease(t);
      animating = t < 1;
      if (!animating) tweenStart = 0;
    }
    apply();
    renderer.render(scene, camera);
    dirty = false;
    if (animating) frame = requestAnimationFrame(render);
  };

  const schedule = () => {
    if (!frame) frame = requestAnimationFrame(render);
  };

  const io =
    typeof IntersectionObserver !== "undefined"
      ? new IntersectionObserver(([entry]) => {
          visible = entry.isIntersecting;
          if (visible && dirty) schedule();
        })
      : undefined;
  io?.observe(canvas);
  const onVisibility = () => {
    if (document.visibilityState === "visible" && dirty) schedule();
  };
  document.addEventListener("visibilitychange", onVisibility);

  const targetSpin = (active: number, count: number) => (active < 0 ? 0 : -(active / Math.max(1, count)) * Math.PI);
  spin = toSpin = targetSpin(state.active, state.count);
  schedule();

  return {
    update(next) {
      if (next.count !== state.count) buildRings(next.count);
      const target = targetSpin(next.active, next.count);
      if (target !== toSpin) {
        if (reducedMotion) {
          spin = toSpin = target;
        } else {
          fromSpin = spin;
          toSpin = target;
          tweenStart = performance.now();
        }
      }
      state = next;
      dirty = true;
      schedule();
    },
    dispose() {
      if (frame) cancelAnimationFrame(frame);
      io?.disconnect();
      document.removeEventListener("visibilitychange", onVisibility);
      buildRings(0);
      disposables.forEach((d) => d.dispose());
      renderer.dispose();
      renderer.forceContextLoss();
    },
  };
}
