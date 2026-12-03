import { useEffect, useRef, useState } from "react";
import type { OrbController, OrbState } from "./orbScene";

/**
 * Orb with progressive enhancement: an SVG drawing is rendered everywhere
 * (server, no WebGL, reduced capability). In browsers with WebGL, the
 * Three.js scene is loaded on demand and drawn on top; if anything fails,
 * the SVG simply stays.
 */

let webglSupport: boolean | undefined;
const hasWebGL = () => {
  if (webglSupport !== undefined) return webglSupport;
  try {
    const c = document.createElement("canvas");
    webglSupport = !!(c.getContext("webgl2") || c.getContext("webgl"));
  } catch {
    webglSupport = false;
  }
  return webglSupport;
};

/** Static SVG version of the same object. */
export const OrbFallback = ({ count, active, size }: { count: number; active: number; size: number }) => (
  <svg viewBox="-1.1 -1.1 2.2 2.2" width={size} height={size} aria-hidden="true" className="block">
    {Array.from({ length: count }, (_, i) => {
      const r = 0.32 + (0.68 * (i + 1)) / count;
      const isActive = i === active;
      return (
        <ellipse
          key={i}
          cx={0}
          cy={0}
          rx={r}
          ry={r * 0.52}
          fill="none"
          vectorEffect="non-scaling-stroke"
          strokeWidth={1}
          stroke={isActive ? "hsl(185 45% 55%)" : "white"}
          strokeOpacity={isActive ? 1 : i < active ? 0.5 : 0.16}
        />
      );
    })}
  </svg>
);

interface IndexOrbProps extends OrbState {
  size: number;
}

const IndexOrb = ({ size, ...state }: IndexOrbProps) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const controller = useRef<OrbController | null>(null);
  const stateRef = useRef(state);
  stateRef.current = state;
  const [ready, setReady] = useState(false);

  useEffect(() => {
    if (!hasWebGL()) return;
    let cancelled = false;
    const reduced = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches ?? false;
    import("./orbScene")
      .then(({ createOrb }) => {
        if (cancelled || !canvasRef.current) return;
        controller.current = createOrb(canvasRef.current, size, stateRef.current, reduced);
        setReady(true);
      })
      .catch(() => {
        /* keep the SVG fallback */
      });
    return () => {
      cancelled = true;
      controller.current?.dispose();
      controller.current = null;
    };
  }, [size]);

  const { count, active, chapterProgress, pageProgress } = state;
  useEffect(() => {
    controller.current?.update({ count, active, chapterProgress, pageProgress });
  }, [count, active, chapterProgress, pageProgress]);

  return (
    <span className="relative block shrink-0" style={{ width: size, height: size }} aria-hidden="true">
      {!ready && <OrbFallback count={count} active={active} size={size} />}
      <canvas
        ref={canvasRef}
        width={size}
        height={size}
        style={{ width: size, height: size }}
        className={`absolute inset-0 ${ready ? "" : "invisible"}`}
      />
    </span>
  );
};

export default IndexOrb;
