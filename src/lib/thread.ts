export type Pt = { x: number; y: number };

// A polyline's path data, total length and the length along it at each point (so a node lights when the draw reaches it).
export function polyline(pts: Pt[]): { d: string; total: number; at: number[] } {
  const at = [0];
  for (let i = 1; i < pts.length; i++) at.push(at[i - 1] + Math.hypot(pts[i].x - pts[i - 1].x, pts[i].y - pts[i - 1].y));
  return { d: 'M' + pts.map((p) => `${p.x},${p.y}`).join('L'), total: at[at.length - 1], at };
}
