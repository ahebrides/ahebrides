import { useEffect, useRef, useState } from "react";
import SmartLink from "./SmartLink";
import type { NavNode } from "@/data/siteNavigation";
import type { PreviewStage } from "./previewStage";

/**
 * Preview column of EXPLORE THE STUDIO.
 *
 * The ordinary <img> is always rendered first and stays as the fallback.
 * When `enhance` is true (desktop, fine pointer, WebGL, no reduced-motion
 * preference) the Three.js stage is imported on demand and drawn on top.
 * Title, description, status and the visit link are always plain DOM.
 */

let webgl: boolean | undefined;
const hasWebGL = () => {
  if (webgl !== undefined) return webgl;
  try {
    const c = document.createElement("canvas");
    webgl = !!(c.getContext("webgl2") || c.getContext("webgl"));
  } catch {
    webgl = false;
  }
  return webgl;
};

interface Props {
  node: NavNode;
  enhance: boolean;
  onNavigate: () => void;
  /** Visual-only label for the preview's context, e.g. "Portfolio". */
  context?: string;
  compact?: boolean;
}

const CinematicPreview = ({ node, enhance, onNavigate, context, compact = false }: Props) => {
  const stageRef = useRef<PreviewStage | null>(null);
  const holder = useRef<HTMLDivElement>(null);
  const [webglReady, setWebglReady] = useState(false);
  const image = node.image;
  const url = image ? image.srcSmall ?? image.src : undefined;

  useEffect(() => {
    if (!enhance || !hasWebGL() || !holder.current) return;
    let cancelled = false;
    import("./previewStage")
      .then(({ acquireStage }) => {
        if (cancelled || !holder.current) return;
        stageRef.current = acquireStage(holder.current, {
          onReady: () => !cancelled && setWebglReady(true),
          onFail: () => !cancelled && setWebglReady(false),
        });
        if (url) stageRef.current.show(url);
      })
      .catch(() => setWebglReady(false));
    return () => {
      cancelled = true;
      stageRef.current?.release();
      stageRef.current = null;
      setWebglReady(false);
    };
    // The stage lives for as long as the menu is open.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [enhance]);

  useEffect(() => {
    if (url) stageRef.current?.show(url);
  }, [url]);

  const onPointerMove = (e: React.PointerEvent) => {
    if (!stageRef.current || e.pointerType !== "mouse") return;
    const r = e.currentTarget.getBoundingClientRect();
    stageRef.current.pointer(((e.clientX - r.left) / r.width) * 2 - 1, ((e.clientY - r.top) / r.height) * 2 - 1);
  };

  const visitLabel = node.href.startsWith("mailto:") ? "Write" : "Visit";
  return (
    <div className={`flex flex-col ${compact ? "" : "h-full"}`}>
      <div
        className={`relative overflow-hidden bg-secondary ${compact ? "aspect-[16/10]" : "flex-1 min-h-[240px]"}`}
        onPointerMove={onPointerMove}
        onPointerLeave={() => stageRef.current?.pointer(0, 0)}
      >
        {image && (
          <img
            key={image.src}
            src={url}
            alt=""
            aria-hidden="true"
            decoding="async"
            style={{ objectPosition: image.focus }}
            className="explore-image absolute inset-0 w-full h-full object-cover"
          />
        )}
        {!image && (
          /* No photograph (THE INDEX.): a quiet hairline index instead. */
          <div aria-hidden="true" className="explore-image absolute inset-0 flex items-center justify-around px-8">
            {[120, 200, 160, 240, 140, 220, 180].map((h, i) => (
              <span key={i} className="flex flex-col items-center gap-3">
                <span className="text-[10px] font-mono text-muted-foreground">{String(i + 1).padStart(2, "0")}</span>
                <span className="w-px bg-foreground/40" style={{ height: h }} />
              </span>
            ))}
          </div>
        )}
        <div
          ref={holder}
          aria-hidden="true"
          className={`absolute inset-0 transition-opacity duration-300 ${webglReady ? "opacity-100" : "opacity-0"}`}
        />
        <div aria-hidden="true" className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-background/70 to-transparent pointer-events-none" />
      </div>

      <div key={node.id} className={`explore-caption ${compact ? "pt-4" : "pt-6"}`} aria-live="polite">
        <p className="text-[11px] font-mono uppercase tracking-wider text-muted-foreground mb-2">
          {[context, node.number, node.note].filter(Boolean).join(" · ")}
        </p>
        <p className={`heading-display text-foreground leading-none mb-3 ${compact ? "text-2xl" : "text-3xl xl:text-4xl"}`}>
          <span className={node.asWritten ? "as-written" : undefined}>{node.label}</span>
        </p>
        {node.description && (
          <p className="text-foreground/70 font-light text-sm leading-relaxed mb-5 max-w-md">{node.description}</p>
        )}
        <div className="flex flex-wrap items-center gap-x-6 gap-y-3">
          <SmartLink
            href={node.href}
            onClick={onNavigate}
            className="inline-flex items-center gap-3 min-h-[44px] text-sm tracking-widest uppercase text-foreground border-b border-accent hover:text-accent transition-colors focus-visible:outline focus-visible:outline-1 focus-visible:outline-offset-4 focus-visible:outline-accent"
          >
            {visitLabel} <span className="sr-only">{node.label}</span>
            <span aria-hidden="true">→</span>
          </SmartLink>
          {node.action && (
            <SmartLink
              href={node.action.href}
              onClick={onNavigate}
              className="inline-flex items-center min-h-[44px] text-xs font-mono uppercase tracking-wider text-muted-foreground hover:text-foreground transition-colors"
            >
              {node.action.label} <span className="sr-only">: {node.label}</span> →
            </SmartLink>
          )}
        </div>
      </div>
    </div>
  );
};

export default CinematicPreview;
