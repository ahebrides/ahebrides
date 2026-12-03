import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { ARCHIVE_ENTITIES, ARCHIVE_TYPE_LABEL, getEntity, type ArchiveEntity, type ArchiveImage } from "@/data/creativeIndex";
import { layoutArchive, type LayoutNode } from "./archiveLayout";
import type { ArchiveStage, StageEdge, StageNode } from "./archiveStage";

/**
 * THE INDEX. Explore view.
 *
 * Every node is a real <button> (labels, focus, selection) laid out by
 * layoutArchive(). Images and hairlines are drawn by a Three.js stage on
 * devices with a fine pointer and WebGL; everywhere else, and if the context
 * is lost, the same buttons show their own <img> and an SVG draws the lines.
 * Animation runs only while something moves; reduced motion snaps.
 */

type Box = { x: number; y: number; w: number; h: number; opacity: number };

const parseFocus = (focus?: string): [number, number] => {
  const m = focus?.match(/(-?[\d.]+)%\s+(-?[\d.]+)%/);
  return m ? [Number(m[1]) / 100, Number(m[2]) / 100] : [0.5, 0.5];
};

const pickUrl = (img: ArchiveImage, cssWidth: number) => {
  const need = cssWidth * Math.min(window.devicePixelRatio || 1, 2);
  return img.srcSmall && (img.smallWidth ?? 0) >= need ? img.srcSmall : img.src;
};

function webglAvailable() {
  try {
    const c = document.createElement("canvas");
    return !!(c.getContext("webgl2") || c.getContext("webgl"));
  } catch {
    return false;
  }
}

const ROLE_ORDER: Record<LayoutNode["role"], number> = { selected: 0, neighbour: 1, ring: 2, studio: 3 };

const ArchiveExplore = ({
  selected,
  onSelect,
  isMatch,
  relationLabel,
}: {
  selected: string | null;
  onSelect: (id: string | null) => void;
  /** Current search and filters; non-matching nodes recede. */
  isMatch: (e: ArchiveEntity) => boolean;
  /** Relationship of a node to the selection, shown on the node. */
  relationLabel: (id: string) => string | undefined;
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const svgRef = useRef<SVGSVGElement>(null);
  const nodeEls = useRef(new Map<string, HTMLElement>());
  const stage = useRef<ArchiveStage | null>(null);
  const [gl, setGl] = useState(false);

  const layout = useMemo(() => layoutArchive(selected), [selected]);

  const roles = useMemo(() => new Map(layout.nodes.map((n) => [n.id, n])), [layout]);
  const ordered = useMemo(
    () =>
      [...layout.nodes].sort((a, b) => ROLE_ORDER[a.role] - ROLE_ORDER[b.role]).map((n) => getEntity(n.id)!),
    [layout]
  );
  const [everShown, setEverShown] = useState<Set<string>>(() => new Set(layout.nodes.map((n) => n.id)));
  useEffect(() => {
    setEverShown((s) => {
      const missing = layout.nodes.filter((n) => !s.has(n.id));
      return missing.length ? new Set([...s, ...missing.map((n) => n.id)]) : s;
    });
  }, [layout]);

  // Animation state, outside React.
  const cur = useRef(new Map<string, Box>());
  const cam = useRef<{ x: number; y: number; zoom: number } | null>(null);
  const pointer = useRef({ x: 0, y: 0, tx: 0, ty: 0 });
  const frame = useRef(0);
  const reduced = useRef(false);
  const live = useRef({ layout, isMatch });
  live.current = { layout, isMatch };

  const step = useCallback(() => {
    frame.current = 0;
    const el = containerRef.current;
    if (!el) return;
    const W = el.clientWidth;
    const H = el.clientHeight;
    const { layout: L, isMatch: match } = live.current;
    const k = reduced.current ? 1 : 0.14;
    let moving = false;
    const ease = (a: number, b: number) => {
      const v = a + (b - a) * k;
      if (Math.abs(b - v) > 0.05) moving = true;
      return Math.abs(b - v) <= 0.05 ? b : v;
    };

    // Camera frames the layout's focus box.
    const f = L.frame;
    const zoom = Math.max(0.42, Math.min(1.3, Math.min(W / f.w, H / f.h)));
    const target = { x: f.x + f.w / 2, y: f.y + f.h / 2, zoom };
    const c = cam.current ?? target;
    cam.current = { x: ease(c.x, target.x), y: ease(c.y, target.y), zoom: c.zoom + (target.zoom - c.zoom) * k };
    if (Math.abs(cam.current.zoom - target.zoom) > 0.001) moving = true;
    else cam.current.zoom = target.zoom;
    const p = pointer.current;
    p.x += (p.tx - p.x) * 0.1;
    p.y += (p.ty - p.y) * 0.1;
    if (Math.abs(p.tx - p.x) + Math.abs(p.ty - p.y) > 0.002) moving = true;

    const targets = new Map(L.nodes.map((n) => [n.id, n]));
    const ids = new Set([...targets.keys(), ...cur.current.keys()]);
    const screen = new Map<string, Box & { z: number }>();
    for (const id of ids) {
      const t = targets.get(id);
      const prev = cur.current.get(id);
      const entity = getEntity(id)!;
      const goal: Box = t
        ? { x: t.x, y: t.y, w: t.w, h: t.h, opacity: t.opacity * (match(entity) ? 1 : 0.28) }
        : { ...(prev as Box), opacity: 0 };
      const from = prev ?? { ...goal, opacity: 0 };
      const b: Box = {
        x: ease(from.x, goal.x),
        y: ease(from.y, goal.y),
        w: ease(from.w, goal.w),
        h: ease(from.h, goal.h),
        opacity: from.opacity + (goal.opacity - from.opacity) * (reduced.current ? 1 : 0.18),
      };
      if (Math.abs(goal.opacity - b.opacity) > 0.005) moving = true;
      else b.opacity = goal.opacity;
      if (!t && b.opacity <= 0.005) {
        cur.current.delete(id);
      } else cur.current.set(id, b);
      const depth = t?.depth ?? 0.3;
      const z = cam.current.zoom;
      const sx = (b.x - b.w / 2 - cam.current.x) * z + W / 2 + p.x * depth * 10;
      const sy = (b.y - b.h / 2 - cam.current.y) * z + H / 2 + p.y * depth * 7;
      screen.set(id, { x: sx, y: sy, w: b.w * z, h: b.h * z, opacity: b.opacity, z: depth });

      const node = nodeEls.current.get(id);
      if (node) {
        node.style.transform = `translate3d(${Math.round(sx)}px, ${Math.round(sy)}px, 0)`;
        node.style.width = `${Math.round(b.w * z)}px`;
        node.style.height = `${Math.round(b.h * z)}px`;
        node.style.opacity = String(Math.max(b.opacity, 0));
        node.style.visibility = b.opacity <= 0.005 ? "hidden" : "visible";
        node.style.zIndex = String(Math.round(depth * 10));
      }
    }

    const centre = (id: string) => {
      const s = screen.get(id);
      return s ? { x: s.x + s.w / 2, y: s.y + s.h / 2, o: s.opacity } : null;
    };
    const edges: StageEdge[] = [];
    for (const e of L.edges) {
      const a = centre(e.from);
      const b = centre(e.to);
      if (a && b) edges.push({ x1: a.x, y1: a.y, x2: b.x, y2: b.y, opacity: e.opacity * Math.min(a.o, b.o) * 0.7 });
    }

    if (stage.current) {
      const nodes: StageNode[] = [];
      for (const [id, s] of screen) {
        const img = getEntity(id)?.image;
        if (!img) continue;
        nodes.push({ id, url: pickUrl(img, (targets.get(id)?.w ?? s.w) * 1.3), focus: parseFocus(img.focus), ...s });
      }
      stage.current.draw(nodes, edges);
    } else if (svgRef.current) {
      const svg = svgRef.current;
      svg.setAttribute("viewBox", `0 0 ${W} ${H}`);
      let html = "";
      for (const e of edges) {
        html += `<line x1="${e.x1.toFixed(1)}" y1="${e.y1.toFixed(1)}" x2="${e.x2.toFixed(1)}" y2="${e.y2.toFixed(1)}" stroke-opacity="${e.opacity.toFixed(3)}" />`;
      }
      svg.innerHTML = html;
    }

    if (moving) frame.current = requestAnimationFrame(step);
  }, []);

  const schedule = useCallback(() => {
    if (!frame.current) frame.current = requestAnimationFrame(step);
  }, [step]);

  useEffect(() => {
    schedule();
  }, [layout, isMatch, gl, schedule]);

  // Browser-only setup: motion preference, resize, WebGL stage.
  useEffect(() => {
    const el = containerRef.current!;
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    reduced.current = mq.matches;
    const onMotion = () => (reduced.current = mq.matches);
    mq.addEventListener?.("change", onMotion);
    const ro = new ResizeObserver(() => schedule());
    ro.observe(el);
    const onVisible = () => document.visibilityState === "visible" && schedule();
    document.addEventListener("visibilitychange", onVisible);

    let cancelled = false;
    if (window.matchMedia("(pointer: fine)").matches && webglAvailable()) {
      import("./archiveStage")
        .then(({ createArchiveStage }) => {
          if (cancelled) return;
          stage.current = createArchiveStage(el, () => {
            stage.current?.dispose();
            stage.current = null;
            setGl(false);
          });
          setGl(true);
        })
        .catch(() => setGl(false));
    }
    const onTexture = (e: Event) => {
      const url = (e as CustomEvent<string>).detail;
      el.querySelectorAll<HTMLImageElement>("img[data-gl]").forEach((img) => {
        if (img.dataset.gl === url) img.style.opacity = "0";
      });
    };
    el.addEventListener("archive-texture", onTexture);
    return () => {
      cancelled = true;
      mq.removeEventListener?.("change", onMotion);
      ro.disconnect();
      document.removeEventListener("visibilitychange", onVisible);
      el.removeEventListener("archive-texture", onTexture);
      if (frame.current) cancelAnimationFrame(frame.current);
      frame.current = 0;
      stage.current?.dispose();
      stage.current = null;
    };
  }, [schedule]);

  const onPointerMove = (e: React.PointerEvent) => {
    if (e.pointerType !== "mouse" || reduced.current) return;
    const r = e.currentTarget.getBoundingClientRect();
    pointer.current.tx = ((e.clientX - r.left) / r.width - 0.5) * 2;
    pointer.current.ty = ((e.clientY - r.top) / r.height - 0.5) * 2;
    schedule();
  };
  const onPointerLeave = () => {
    pointer.current.tx = 0;
    pointer.current.ty = 0;
    schedule();
  };

  const visible = new Set(layout.nodes.map((n) => n.id));

  return (
    <div
      ref={containerRef}
      onPointerMove={onPointerMove}
      onPointerLeave={onPointerLeave}
      data-gl={gl ? "" : undefined}
      className="archive-explore relative h-full w-full overflow-hidden"
    >
      {/* Hairline grid: the studio's structural lines, static. */}
      <div aria-hidden="true" className="archive-grid pointer-events-none absolute inset-0" />
      {!gl && (
        <svg ref={svgRef} aria-hidden="true" className="pointer-events-none absolute inset-0 h-full w-full stroke-accent" />
      )}
      <ul aria-label="Archive map" className="absolute inset-0">
        {[...ordered, ...ARCHIVE_ENTITIES.filter((e) => !visible.has(e.id) && everShown.has(e.id))].map((entity) => {
          const n = roles.get(entity.id);
          const active = !!n;
          const isSelected = n?.role === "selected" || (!selected && entity.id === "ahebrides");
          const relation = n?.role === "neighbour" ? relationLabel(entity.id) : undefined;
          const img = entity.image;
          return (
            <li
              key={entity.id}
              ref={(el) => {
                if (el) nodeEls.current.set(entity.id, el);
                else nodeEls.current.delete(entity.id);
              }}
              className="absolute left-0 top-0"
              style={{ visibility: "hidden", width: 0, height: 0 }}
            >
              <button
                type="button"
                tabIndex={active ? 0 : -1}
                aria-hidden={active ? undefined : true}
                aria-current={isSelected ? "true" : undefined}
                aria-label={[entity.title, ARCHIVE_TYPE_LABEL[entity.type], relation, entity.unreleased ? entity.status : undefined].filter(Boolean).join(", ")}
                onClick={() => onSelect(entity.id === "ahebrides" ? null : entity.id)}
                className={`archive-node group absolute inset-0 block text-left focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent ${
                  isSelected ? "is-selected" : ""
                }`}
              >
                <span className="archive-node-frame absolute inset-0 overflow-hidden">
                  {img ? (
                    <img
                      src={img.srcSmall ?? img.src}
                      alt=""
                      loading="lazy"
                      decoding="async"
                      draggable={false}
                      style={{ objectPosition: img.focus }}
                      className="absolute inset-0 h-full w-full object-cover"
                      ref={(el) => {
                        if (!el) return;
                        // Hand the image to WebGL once its texture is ready.
                        const url = (() => {
                          const w = (n?.w ?? 160) * 1.3;
                          return typeof window === "undefined" ? undefined : pickUrl(img, w);
                        })();
                        if (url) el.dataset.gl = url;
                        el.style.opacity = gl && url && stage.current?.hasTexture(url) ? "0" : "1";
                      }}
                    />
                  ) : (
                    <span className="archive-tile absolute inset-0 flex flex-col justify-between p-3">
                      <span className="text-[9px] font-mono uppercase tracking-[0.2em] text-accent">
                        {entity.type === "studio" ? "Studio" : relation ?? entity.status}
                      </span>
                      <span className="heading-display text-foreground text-[13px] leading-tight">{entity.title}</span>
                    </span>
                  )}
                </span>
                {img && (
                  <span className="archive-node-label pointer-events-none absolute left-0 top-full mt-2 w-max max-w-[15rem]">
                    {relation && <span className="block text-[9px] font-mono uppercase tracking-[0.18em] text-accent mb-0.5">{relation}</span>}
                    <span
                      className={`block font-medium tracking-tight leading-tight text-foreground ${isSelected ? "text-sm" : "text-xs"} ${
                        entity.asWritten ? "" : "uppercase"
                      }`}
                    >
                      {entity.title}
                    </span>
                    {(isSelected || entity.unreleased) && (
                      <span className="block text-[9px] font-mono uppercase tracking-[0.18em] text-muted-foreground mt-0.5">
                        {entity.unreleased ? entity.status : ARCHIVE_TYPE_LABEL[entity.type]}
                      </span>
                    )}
                  </span>
                )}
              </button>
            </li>
          );
        })}
      </ul>
    </div>
  );
};

export default ArchiveExplore;
