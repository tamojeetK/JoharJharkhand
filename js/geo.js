/* Longitude and latitude to a position on the terrain picture (0 to 1 both ways),
   and the curved line each route follows between its stops. */
const Z = 2 ** 9 * 256, X0 = 95755, Y0 = 55888;
export const W = 1911, H = 1551;

export function place(lon, lat) {
  const r = lat * Math.PI / 180;
  return [((lon + 180) / 360 * Z - X0) / W, ((1 - Math.asinh(Math.tan(r)) / Math.PI) / 2 * Z - Y0) / H];
}

/* Returns { pts: [[x, y, u]…], stops: [u…] }. u runs 0 to 1 along the length. */
export function thread(stops, perLeg = 64) {
  const P = stops.map(([a, b]) => [a * W, b * H]);
  const pts = [[...P[0]]], at = [0];
  for (let k = 1; k < P.length; k++) {
    const [a, b] = P[k - 1], [c, d] = P[k], bend = k % 2 ? 0.16 : -0.16;
    const mx = (a + c) / 2 + (d - b) * bend, my = (b + d) / 2 - (c - a) * bend;
    for (let i = 1; i <= perLeg; i++) {
      const t = i / perLeg, s = 1 - t;
      pts.push([s * s * a + 2 * s * t * mx + t * t * c, s * s * b + 2 * s * t * my + t * t * d]);
    }
    at.push(pts.length - 1);
  }
  let len = 0;
  const acc = pts.map((p, i) => (len += i ? Math.hypot(p[0] - pts[i - 1][0], p[1] - pts[i - 1][1]) : 0));
  return { len: len / W, pts: pts.map((p, i) => [p[0] / W, p[1] / H, acc[i] / len]), stops: at.map(i => acc[i] / len) };
}
