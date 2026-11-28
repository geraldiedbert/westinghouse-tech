// Tiny isometric helper: ground plane x (right-down), y (left-down), z up.
export const C = Math.cos(Math.PI / 6);
export const S = 0.5;

export type Pt = [number, number];

export function makeIso(scale: number, ox: number, oy: number) {
  const p = (x: number, y: number, z = 0): Pt => [ox + (x - y) * C * scale, oy + (x + y) * S * scale - z * scale];
  const poly = (pts: Pt[]) => pts.map(([a, b]) => `${a.toFixed(1)},${b.toFixed(1)}`).join(' ');
  const line = (a: Pt, b: Pt) => ({ x1: a[0].toFixed(1), y1: a[1].toFixed(1), x2: b[0].toFixed(1), y2: b[1].toFixed(1) });

  /** Visible faces of a box at (x,y,0) sized w (along x), d (along y), h. */
  const box = (x: number, y: number, w: number, d: number, h: number, z = 0) => ({
    top: poly([p(x, y, z + h), p(x + w, y, z + h), p(x + w, y + d, z + h), p(x, y + d, z + h)]),
    front: poly([p(x, y + d, z), p(x + w, y + d, z), p(x + w, y + d, z + h), p(x, y + d, z + h)]), // long face, faces lower-left
    side: poly([p(x + w, y, z), p(x + w, y + d, z), p(x + w, y + d, z + h), p(x + w, y, z + h)]), // short face, faces lower-right
  });

  return { p, poly, line, box };
}
