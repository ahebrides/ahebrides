/**
 * EXPLORE THE STUDIO. cinematic preview stage (Three.js).
 *
 * One photographic plane, drawn with a small shader that blends two images
 * behind a soft diagonal mask: the incoming frame settles from a slight zoom
 * while the outgoing frame eases forward, like a cut dissolved on an editing
 * timeline. Only the transition is animated, never the grade.
 *
 * Fidelity: textures are uploaded without colour-space conversion and the
 * shader writes them out unchanged, so at rest every pixel matches the
 * original sRGB file exactly as the browser shows it in an <img>. The crop
 * reproduces CSS object-fit: cover with the image's own object-position, and
 * the stage picks the smallest rendition that covers the displayed size at
 * the device pixel ratio.
 *
 * - One renderer for the whole site, reused every time the menu opens.
 * - Renders on demand: only during a transition or while the tilt eases.
 * - Stops when the menu closes or the document is hidden.
 * - Textures use the small renditions, are cached (max 6) and disposed when
 *   evicted or when the stage is released.
 * - Context loss is reported so the DOM image fallback takes over.
 *
 * Loaded only through a dynamic import, in the browser.
 */
import {
  DataTexture,
  LinearFilter,
  Mesh,
  PerspectiveCamera,
  PlaneGeometry,
  RGBAFormat,
  NoColorSpace,
  Scene,
  ShaderMaterial,
  Texture,
  TextureLoader,
  Vector2,
  WebGLRenderer,
} from "three";

export interface StageCallbacks {
  onReady(): void;
  onFail(): void;
}

export interface PreviewStage {
  show(url: string, focus?: [number, number]): void;
  pointer(x: number, y: number): void;
  release(): void;
}

const VERTEX = /* glsl */ `
varying vec2 vUv;
void main() {
  vUv = uv;
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
}
`;

const FRAGMENT = /* glsl */ `
uniform sampler2D uFrom;
uniform sampler2D uTo;
uniform vec2 uFromSize;
uniform vec2 uToSize;
uniform vec2 uFromFocus;
uniform vec2 uToFocus;
uniform vec2 uPlane;
uniform vec2 uPointer;
uniform float uProgress;
varying vec2 vUv;

// CSS object-fit: cover with object-position (focus, 0..1, y from the top).
vec2 cover(vec2 uv, vec2 img, vec2 focus, float zoom) {
  float rp = uPlane.x / uPlane.y;
  float ri = img.x / img.y;
  vec2 s = rp > ri ? vec2(1.0, ri / rp) : vec2(rp / ri, 1.0);
  s /= zoom;
  vec2 f = vec2(focus.x, 1.0 - focus.y);
  return (uv - 0.5) * s + 0.5 + (f - 0.5) * (1.0 - s);
}

void main() {
  float p = uProgress;
  // Pointer drift is tiny and always kept inside the image (no edge, no warp).
  // At rest (pointer centred or away) zoom is exactly 1.0: the HTML crop.
  vec2 d = uPointer * 0.006;
  float z = 1.0 + length(uPointer) * 0.018;
  float zIn = z + 0.05 * (1.0 - p);
  float zOut = z + 0.04 * p;
  vec4 a = texture2D(uFrom, cover(vUv + d, uFromSize, uFromFocus, zOut));
  vec4 b = texture2D(uTo, cover(vUv + d, uToSize, uToFocus, zIn));
  // Diagonal edit: the new frame is revealed from the lower left.
  float edge = vUv.x * 0.62 + (1.0 - vUv.y) * 0.38;
  float t = p * 1.3 - 0.15;
  float mask = 1.0 - smoothstep(t - 0.15, t, edge);
  gl_FragColor = mix(a, b, p >= 1.0 ? 1.0 : mask);
}
`;

const DURATION = 480;
const MAX_TEXTURES = 6;
const ease = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);

let shared:
  | {
      renderer: WebGLRenderer;
      scene: Scene;
      camera: PerspectiveCamera;
      mesh: Mesh<PlaneGeometry, ShaderMaterial>;
      black: DataTexture;
    }
  | null = null;

const cache = new Map<string, Texture>();

function setupShared() {
  if (shared) return shared;
  const renderer = new WebGLRenderer({ antialias: false, alpha: false, powerPreference: "low-power" });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
  renderer.setClearColor(0x0a0a0a, 1);

  const scene = new Scene();
  const camera = new PerspectiveCamera(35, 1, 0.1, 10);
  camera.position.z = 2;

  const black = new DataTexture(new Uint8Array([10, 10, 10, 255]), 1, 1, RGBAFormat);
  black.needsUpdate = true;

  const material = new ShaderMaterial({
    vertexShader: VERTEX,
    fragmentShader: FRAGMENT,
    uniforms: {
      uFrom: { value: black },
      uTo: { value: black },
      uFromSize: { value: new Vector2(1, 1) },
      uToSize: { value: new Vector2(1, 1) },
      uFromFocus: { value: new Vector2(0.5, 0.5) },
      uToFocus: { value: new Vector2(0.5, 0.5) },
      uPlane: { value: new Vector2(1, 1) },
      uPointer: { value: new Vector2(0, 0) },
      uProgress: { value: 1 },
    },
  });
  const mesh = new Mesh(new PlaneGeometry(1, 1), material);
  scene.add(mesh);
  shared = { renderer, scene, camera, mesh, black };
  return shared;
}

const sizeOf = (tex: Texture) => {
  const img = tex.image as { width?: number; height?: number } | undefined;
  return new Vector2(img?.width || 1, img?.height || 1);
};

function remember(url: string, tex: Texture, keep: Set<string>) {
  cache.delete(url);
  cache.set(url, tex);
  for (const [key, t] of cache) {
    if (cache.size <= MAX_TEXTURES) break;
    if (keep.has(key)) continue;
    t.dispose();
    cache.delete(key);
  }
}

export function acquireStage(container: HTMLElement, callbacks: StageCallbacks): PreviewStage {
  const s = setupShared();
  const { renderer, scene, camera, mesh, black } = s;
  const u = mesh.material.uniforms;
  const canvas = renderer.domElement;
  canvas.style.position = "absolute";
  canvas.style.inset = "0";
  canvas.style.width = "100%";
  canvas.style.height = "100%";
  container.appendChild(canvas);

  let released = false;
  let lost = false;
  let frame = 0;
  let start = 0;
  let current = "";
  let fromUrl = "";
  let target = new Vector2(0, 0);
  const tilt = new Vector2(0, 0);
  const loader = new TextureLoader();
  const focusFor = new Map<string, [number, number]>();

  // Start from black so the first image enters with the reveal.
  u.uFrom.value = black;
  u.uTo.value = black;
  u.uProgress.value = 1;

  const resize = () => {
    const w = Math.max(1, container.clientWidth);
    const h = Math.max(1, container.clientHeight);
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
    // Fill the view exactly at z = 0: the crop then matches the HTML image.
    const viewH = 2 * Math.tan((camera.fov * Math.PI) / 360) * camera.position.z;
    mesh.scale.set(viewH * camera.aspect, viewH, 1);
    u.uPlane.value.set(w, h);
    schedule();
  };

  const tick = (now: number) => {
    frame = 0;
    if (released || lost) return;
    if (document.visibilityState === "hidden") return;
    let active = false;
    if (start) {
      const t = Math.min(1, (now - start) / DURATION);
      u.uProgress.value = ease(t);
      if (t < 1) active = true;
      else start = 0;
    }
    tilt.lerp(target, 0.12);
    if (tilt.distanceTo(target) > 0.001) active = true;
    u.uPointer.value.copy(tilt);
    renderer.render(scene, camera);
    if (active) frame = requestAnimationFrame(tick);
  };

  function schedule() {
    if (!frame && !released) frame = requestAnimationFrame(tick);
  }

  const transitionTo = (url: string, tex: Texture) => {
    if (released || url !== current) return;
    // An interrupted transition completes instantly rather than queueing.
    const keepTo = u.uProgress.value >= 0.5;
    const outgoing = keepTo ? u.uTo.value : u.uFrom.value;
    u.uFromFocus.value.copy(keepTo ? u.uToFocus.value : u.uFromFocus.value);
    u.uFrom.value = outgoing;
    u.uFromSize.value.copy(sizeOf(outgoing));
    u.uTo.value = tex;
    u.uToSize.value.copy(sizeOf(tex));
    u.uToFocus.value.set(focusFor.get(url)?.[0] ?? 0.5, focusFor.get(url)?.[1] ?? 0.5);
    u.uProgress.value = 0;
    fromUrl = url;
    start = performance.now();
    schedule();
    callbacks.onReady();
  };

  const onLost = (e: Event) => {
    e.preventDefault();
    lost = true;
    callbacks.onFail();
  };
  const onRestored = () => {
    lost = false;
    cache.forEach((t) => t.dispose());
    cache.clear();
    u.uFrom.value = black;
    u.uTo.value = black;
    const url = current;
    current = "";
    if (url) api.show(url);
  };
  const onVisibility = () => document.visibilityState === "visible" && schedule();

  canvas.addEventListener("webglcontextlost", onLost);
  canvas.addEventListener("webglcontextrestored", onRestored);
  document.addEventListener("visibilitychange", onVisibility);
  const ro = new ResizeObserver(resize);
  ro.observe(container);
  resize();

  const api: PreviewStage = {
    show(url, focus) {
      if (released || url === current) return;
      current = url;
      if (focus) focusFor.set(url, focus);
      const cached = cache.get(url);
      if (cached) {
        remember(url, cached, new Set([url, fromUrl]));
        transitionTo(url, cached);
        return;
      }
      loader.load(
        url,
        (tex) => {
          // No colour-space conversion in or out: pixels pass through exactly.
          tex.colorSpace = NoColorSpace;
          tex.minFilter = LinearFilter;
          tex.magFilter = LinearFilter;
          tex.generateMipmaps = false;
          remember(url, tex, new Set([url, fromUrl]));
          transitionTo(url, tex);
        },
        undefined,
        () => {
          /* a failed image leaves the DOM fallback in place */
        }
      );
    },
    pointer(x, y) {
      target = new Vector2(x, y);
      schedule();
    },
    release() {
      released = true;
      if (frame) cancelAnimationFrame(frame);
      ro.disconnect();
      canvas.removeEventListener("webglcontextlost", onLost);
      canvas.removeEventListener("webglcontextrestored", onRestored);
      document.removeEventListener("visibilitychange", onVisibility);
      canvas.remove();
      // Free every texture; the renderer and its single program are kept for reuse.
      cache.forEach((t) => t.dispose());
      cache.clear();
      u.uFrom.value = black;
      u.uTo.value = black;
      renderer.renderLists.dispose();
    },
  };
  return api;
}

/** Full teardown, e.g. on page unload. */
export function disposeStage() {
  if (!shared) return;
  shared.mesh.geometry.dispose();
  shared.mesh.material.dispose();
  shared.black.dispose();
  shared.renderer.dispose();
  shared.renderer.forceContextLoss();
  shared = null;
}
