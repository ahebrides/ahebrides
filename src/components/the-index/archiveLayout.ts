/**
 * THE INDEX. Explore view: a deterministic spatial layout.
 *
 * Overview: the studio at the centre, the projects (and upcoming work) on an
 * ellipse around it in portfolio order. Selecting an entity brings it to the
 * centre with its direct connections on an even orbit around it; everything
 * else steps back. Same input, same picture: no simulation.
 *
 * World units are CSS pixels at zoom 1.
 */
import { ARCHIVE_RING, connectionsOf, getEntity } from "@/data/creativeIndex";

export interface LayoutNode {
  id: string;
  x: number;
  y: number;
  w: number;
  h: number;
  /** 0..1 */
  opacity: number;
  /** Parallax depth, 0 (back) .. 1 (front). */
  depth: number;
  role: "studio" | "ring" | "selected" | "neighbour";
}

export interface LayoutEdge {
  from: string;
  to: string;
  label?: string;
  opacity: number;
}

export interface Layout {
  nodes: LayoutNode[];
  edges: LayoutEdge[];
  /** World-space box the camera should frame. */
  frame: { x: number; y: number; w: number; h: number };
}

const RX = 440;
const RY = 255;
const STUDIO = { w: 128, h: 128 };
const RING = { w: 168, h: 112 };
const SELECTED = { w: 216, h: 144 };
const NEIGHBOUR = { w: 138, h: 92 };

export const ringPosition = (id: string) => {
  const i = ARCHIVE_RING.indexOf(id);
  if (i < 0) return null;
  const a = -Math.PI / 2 + (i * 2 * Math.PI) / ARCHIVE_RING.length;
  return { x: Math.cos(a) * RX, y: Math.sin(a) * RY };
};



function frameOf(nodes: LayoutNode[], pad = 40) {
  const minX = Math.min(...nodes.map((n) => n.x - n.w / 2)) - pad;
  const maxX = Math.max(...nodes.map((n) => n.x + n.w / 2)) + pad;
  const minY = Math.min(...nodes.map((n) => n.y - n.h / 2)) - pad;
  const maxY = Math.max(...nodes.map((n) => n.y + n.h / 2 + 36)) + pad; // room for labels
  return { x: minX, y: minY, w: maxX - minX, h: maxY - minY };
}

/**
 * @param selected entity id, or null / "ahebrides" for the overview
 */
export function layoutArchive(selected: string | null): Layout {
  const overview = !selected || selected === "ahebrides" || !getEntity(selected);
  const studio: LayoutNode = { id: "ahebrides", x: 0, y: 0, ...STUDIO, opacity: 1, depth: 0.5, role: "studio" };
  const ring: LayoutNode[] = ARCHIVE_RING.map((id) => ({ id, ...ringPosition(id)!, ...RING, opacity: 1, depth: 0.6, role: "ring" as const }));

  if (overview) {
    return {
      nodes: [studio, ...ring],
      edges: ring.map((n) => ({ from: "ahebrides", to: n.id, opacity: 0.55 })),
      frame: frameOf([studio, ...ring]),
    };
  }

  // Focus: the selection moves to the centre; its connections (projects
  // included) take evenly spaced places on an orbit around it, starting at
  // the top. The rest of the map steps back out of view.
  const id = selected!;
  const connections = connectionsOf(id).filter((c) => c.entity.id !== "ahebrides");
  const n = connections.length;
  const rx = n > 8 ? 410 : n > 5 ? 350 : 290;
  const ry = n > 8 ? 305 : n > 5 ? 250 : 190;
  const placed: LayoutNode[] = connections.map((c, i) => {
    const a = -Math.PI / 2 + (i * 2 * Math.PI) / Math.max(n, 1);
    return {
      id: c.entity.id,
      x: Math.round(Math.cos(a) * rx),
      y: Math.round(Math.sin(a) * ry),
      ...NEIGHBOUR,
      opacity: 1,
      depth: 0.7,
      role: "neighbour" as const,
    };
  });
  const center: LayoutNode = { id, x: 0, y: 0, ...SELECTED, opacity: 1, depth: 1, role: "selected" };
  const edges: LayoutEdge[] = connections.map((c) => ({ from: id, to: c.entity.id, label: c.label, opacity: 0.9 }));
  const nodes = [...placed, center];
  return { nodes, edges, frame: frameOf(nodes, 48) };
}
