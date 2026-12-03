/**
 * THE INDEX. Explore view: WebGL renderer (Three.js).
 *
 * Draws the image of every visible node and the hairlines between them, in
 * CSS-pixel space under the HTML layer (which holds the labels and the real
 * buttons). The page drives it: `draw()` is called only while something
 * moves, so nothing renders at rest, off screen or in a hidden tab.
 *
 * Fidelity follows the menu preview: textures are uploaded without
 * colour-space conversion and written out unchanged, cropped exactly like
 * CSS object-fit: cover with the image's own focus. No grading, no darkening.
 *
 * Loaded only through a dynamic import, in the browser.
 */
import {
  BufferAttribute,
  BufferGeometry,
  LineBasicMaterial,
  LineSegments,
  LinearFilter,
  LinearMipmapLinearFilter,
  Mesh,
  NoColorSpace,
  OrthographicCamera,
  PlaneGeometry,
  Scene,
  ShaderMaterial,
  Texture,
  TextureLoader,
  Vector2,
  WebGLRenderer,
} from "three";

export interface StageNode {
  id: string;
  url?: string;
  focus: [number, number];
  /** Screen rect, CSS px, top-left origin. */
  x: number;
  y: number;
  w: number;
  h: number;
  opacity: number;
  z: number;
}

export interface StageEdge {
  x1: number;
  y1: number;
  x2: number;
  y2: number;
  opacity: number;
}

export interface ArchiveStage {
  draw(nodes: StageNode[], edges: StageEdge[]): void;
  /** True once the node's texture is on the GPU (the HTML image can step aside). */
  hasTexture(url: string): boolean;
  dispose(): void;
}

const VERTEX = /* glsl */ `
varying vec2 vUv;
void main() {
  vUv = uv;
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
}
`;

const FRAGMENT = /* glsl */ `
uniform sampler2D uMap;
uniform vec2 uPlane;
uniform vec2 uImg;
uniform vec2 uFocus;
uniform float uOpacity;
varying vec2 vUv;
void main() {
  float rp = uPlane.x / uPlane.y;
  float ri = uImg.x / uImg.y;
  vec2 s = rp > ri ? vec2(1.0, ri / rp) : vec2(rp / ri, 1.0);
  vec2 f = vec2(uFocus.x, 1.0 - uFocus.y);
  vec2 uv = (vUv - 0.5) * s + 0.5 + (f - 0.5) * (1.0 - s);
  vec4 c = texture2D(uMap, uv);
  gl_FragColor = vec4(c.rgb, uOpacity);
}
`;

const MAX_TEXTURES = 40;

export function createArchiveStage(container: HTMLElement, onFail: () => void): ArchiveStage {
  const renderer = new WebGLRenderer({ antialias: true, alpha: true, powerPreference: "low-power" });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
  renderer.setClearColor(0x000000, 0);
  const canvas = renderer.domElement;
  Object.assign(canvas.style, { position: "absolute", inset: "0", width: "100%", height: "100%", pointerEvents: "none" });
  container.prepend(canvas);

  const scene = new Scene();
  const camera = new OrthographicCamera(0, 1, 0, -1, -10, 10);
  const plane = new PlaneGeometry(1, 1);
  const meshes = new Map<string, Mesh<PlaneGeometry, ShaderMaterial>>();
  const textures = new Map<string, Texture>();
  const pending = new Set<string>();
  const loader = new TextureLoader();
  let lost = false;
  let disposed = false;
  let last: { nodes: StageNode[]; edges: StageEdge[] } = { nodes: [], edges: [] };

  const lineGeo = new BufferGeometry();
  const lines = new LineSegments(
    lineGeo,
    new LineBasicMaterial({ vertexColors: true, transparent: true, depthWrite: false })
  );
  lines.renderOrder = 0;
  scene.add(lines);

  const resize = () => {
    const w = Math.max(1, container.clientWidth);
    const h = Math.max(1, container.clientHeight);
    renderer.setSize(w, h, false);
    camera.left = 0;
    camera.right = w;
    camera.top = 0;
    camera.bottom = -h;
    camera.updateProjectionMatrix();
    if (!disposed) api.draw(last.nodes, last.edges);
  };

  const load = (url: string) => {
    if (textures.has(url) || pending.has(url)) return;
    pending.add(url);
    loader.load(
      url,
      (tex) => {
        pending.delete(url);
        if (disposed) return tex.dispose();
        tex.colorSpace = NoColorSpace;
        // Mipmaps keep downscaled images clean (WebGL 2 handles any size).
        tex.minFilter = LinearMipmapLinearFilter;
        tex.magFilter = LinearFilter;
        tex.generateMipmaps = true;
        textures.set(url, tex);
        // Evict the oldest textures no node currently uses.
        if (textures.size > MAX_TEXTURES) {
          const used = new Set(last.nodes.map((n) => n.url));
          for (const [key, t] of textures) {
            if (textures.size <= MAX_TEXTURES) break;
            if (used.has(key)) continue;
            t.dispose();
            textures.delete(key);
          }
        }
        api.draw(last.nodes, last.edges);
        container.dispatchEvent(new CustomEvent("archive-texture", { detail: url }));
      },
      undefined,
      () => pending.delete(url)
    );
  };

  const meshFor = (id: string) => {
    let m = meshes.get(id);
    if (!m) {
      m = new Mesh(
        plane,
        new ShaderMaterial({
          vertexShader: VERTEX,
          fragmentShader: FRAGMENT,
          transparent: true,
          depthWrite: false,
          uniforms: {
            uMap: { value: null },
            uPlane: { value: new Vector2(1, 1) },
            uImg: { value: new Vector2(1, 1) },
            uFocus: { value: new Vector2(0.5, 0.5) },
            uOpacity: { value: 1 },
          },
        })
      );
      meshes.set(id, m);
      scene.add(m);
    }
    return m;
  };

  const api: ArchiveStage = {
    draw(nodes, edges) {
      last = { nodes, edges };
      if (lost || disposed) return;
      const seen = new Set<string>();
      for (const n of nodes) {
        if (!n.url) continue;
        load(n.url);
        const tex = textures.get(n.url);
        const m = meshFor(n.id);
        seen.add(n.id);
        m.visible = !!tex && n.opacity > 0.01;
        if (!tex) continue;
        const img = tex.image as { width: number; height: number };
        const u = m.material.uniforms;
        u.uMap.value = tex;
        u.uPlane.value.set(n.w, n.h);
        u.uImg.value.set(img.width, img.height);
        u.uFocus.value.set(n.focus[0], n.focus[1]);
        u.uOpacity.value = n.opacity;
        // Snap to whole pixels so images stay crisp at rest.
        m.scale.set(Math.round(n.w), Math.round(n.h), 1);
        m.position.set(Math.round(n.x) + Math.round(n.w) / 2, -(Math.round(n.y) + Math.round(n.h) / 2), 0);
        m.renderOrder = 1 + Math.round(n.z * 100);
      }
      for (const [id, m] of meshes) if (!seen.has(id)) m.visible = false;

      const pos = new Float32Array(edges.length * 6);
      const col = new Float32Array(edges.length * 8);
      edges.forEach((e, i) => {
        pos.set([e.x1 + 0.5, -e.y1 - 0.5, 0, e.x2 + 0.5, -e.y2 - 0.5, 0], i * 6);
        // Muted cyan hairlines.
        col.set([0.55, 0.78, 0.8, e.opacity, 0.55, 0.78, 0.8, e.opacity], i * 8);
      });
      lineGeo.setAttribute("position", new BufferAttribute(pos, 3));
      lineGeo.setAttribute("color", new BufferAttribute(col, 4));
      lineGeo.computeBoundingSphere();
      renderer.render(scene, camera);
    },
    hasTexture: (url) => textures.has(url),
    dispose() {
      disposed = true;
      ro.disconnect();
      canvas.removeEventListener("webglcontextlost", onLost);
      meshes.forEach((m) => m.material.dispose());
      meshes.clear();
      textures.forEach((t) => t.dispose());
      textures.clear();
      plane.dispose();
      lineGeo.dispose();
      (lines.material as LineBasicMaterial).dispose();
      renderer.dispose();
      renderer.forceContextLoss();
      canvas.remove();
    },
  };

  const onLost = (e: Event) => {
    e.preventDefault();
    lost = true;
    onFail();
  };
  canvas.addEventListener("webglcontextlost", onLost);
  const ro = new ResizeObserver(resize);
  ro.observe(container);
  resize();
  return api;
}
