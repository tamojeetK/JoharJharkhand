/* The menu is a garland: wavy gold beads on one thread. Each bead is drawn to fit its own words, so it works in both
   languages and at any size. Without JavaScript they are plain rounded labels on the same thread. */
const NS = 'http://www.w3.org/2000/svg';

/* a rounded outline with an even wave running round it. phase slides the wave along by whole waves */
function outline(w, h, { wave, deep, square }, phase) {
  const N = 360, a = w / 2 - deep, b = h / 2 - deep, p = [], len = [0];
  for (let i = 0; i <= N; i++) { const t = i / N * Math.PI * 2, c = Math.cos(t), s = Math.sin(t), k = 2 / square; p.push([Math.sign(c) * Math.abs(c) ** k * a, Math.sign(s) * Math.abs(s) ** k * b]); if (i) len.push(len[i - 1] + Math.hypot(p[i][0] - p[i - 1][0], p[i][1] - p[i - 1][1])); }
  const all = len[N], n = Math.round(all / wave); let d = '';
  for (let i = 0; i < N; i++) {
    const q = p[(i + N - 1) % N], r = p[i + 1], l = Math.hypot(r[0] - q[0], r[1] - q[1]) || 1, o = deep * Math.cos((len[i] / all * n + phase) * Math.PI * 2);
    d += `${i ? 'L' : 'M'}${(p[i][0] + (r[1] - q[1]) / l * o + w / 2).toFixed(1)} ${(p[i][1] - (r[0] - q[0]) / l * o + h / 2).toFixed(1)}`;
  }
  return d + 'z';
}
export function thread(beads, gsap, still) {
  const see = new ResizeObserver(e => e.forEach(x => x.target.redraw?.()));
  beads.forEach(el => {
    const big = el.classList.contains('logo'), look = big ? { wave: 19, deep: 3.6, square: 2.5 } : el.classList.contains('med') ? { wave: 24, deep: 5, square: 2 } : { wave: 15, deep: 2.6, square: 3 }, at = { phase: 0 };
    const svg = document.createElementNS(NS, 'svg'), path = document.createElementNS(NS, 'path'); svg.setAttribute('aria-hidden', 'true'); svg.append(path);
    el.redraw = () => { const w = el.offsetWidth, h = el.offsetHeight; if (!w) return; if (!svg.isConnected) el.prepend(svg); svg.setAttribute('viewBox', `0 0 ${w} ${h}`); path.setAttribute('d', outline(w, h, look, at.phase)); };
    el.classList.add('cut'); el.redraw(); see.observe(el);
    if (!still) for (const n of ['pointerenter', 'focus']) el.addEventListener(n, () => gsap.fromTo(at, { phase: 0 }, { phase: 2, duration: 0.9, ease: 'power2.out', overwrite: true, onUpdate: el.redraw }));
  });
}
