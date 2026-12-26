/* The name of the state, strung from marigold beads. The beads are the points in img/jharkhand.svg and img/jharkhand-hi.svg.
   The stylesheet shows those drawings from the first moment; this file takes over so the beads swing when a hand passes through them. */
const REACH = 9, PAD = 5;   // both in beads: how far a hand is felt, and the room left around the word for beads that swing out

export function createTitle({ title, still }) {
  const word = title.querySelector('h1'), canvas = document.createElement('canvas'), g = canvas.getContext('2d'), kept = {};
  let W = 0, H = 0, cell = 1, dpr = 1, P = null, tones = [], raf = 0, front = Infinity, hand = null, shown = true, asked = '';
  canvas.className = 'strung'; canvas.setAttribute('aria-hidden', 'true');

  async function read(name) {
    const t = await (await fetch(`img/${name}.svg`)).text(), d = new DOMParser().parseFromString(t, 'image/svg+xml'), [, , w, h] = d.documentElement.getAttribute('viewBox').split(' ').map(Number);
    const beads = [...d.querySelectorAll('path')].map(p => [p.getAttribute('stroke'), [...p.getAttribute('d').matchAll(/M(\S+) (\S+?)h/g)].map(m => [+m[1], +m[2]])]);
    return { w, h, beads };
  }
  function size() {
    if (!P) return;
    dpr = Math.min(devicePixelRatio || 1, 2); cell = word.offsetWidth / W;
    Object.assign(canvas.style, { left: `${word.offsetLeft - PAD * cell}px`, top: `${word.offsetTop - PAD * cell}px`, width: `${(W + PAD * 2) * cell}px`, height: `${(H + PAD * 2) * cell}px` });
    canvas.width = Math.round((W + PAD * 2) * cell * dpr); canvas.height = Math.round((H + PAD * 2) * cell * dpr); draw();
  }
  function draw() {
    const k = cell * dpr; g.setTransform(1, 0, 0, 1, 0, 0); g.clearRect(0, 0, canvas.width, canvas.height); g.setTransform(k, 0, 0, k, PAD * k, PAD * k);
    for (const [colour, from, to] of tones) { g.fillStyle = colour; g.beginPath(); for (let i = from; i < to; i++) { const q = i * 6; g.moveTo(P[q + 2] + .51, P[q + 3]); g.arc(P[q + 2], P[q + 3], .51, 0, 6.2832); } g.fill(); }
  }
  /* each bead: home x, home y, x, y, and its speed in both directions */
  function step() {
    let busy = front < W + 4; if (busy) front += W / 62;
    for (let q = 0; q < P.length; q += 6) {
      let vx = P[q + 4], vy = P[q + 5];
      if (busy && Math.abs(P[q] - front) < W / 124) vy -= .34 + .1 * Math.sin(q);   // the string is plucked once, from left to right
      if (hand) { const dx = P[q + 2] - hand.x, dy = P[q + 3] - hand.y, r = Math.hypot(dx, dy); if (r < REACH) { const f = (1 - r / REACH) ** 2, a = Math.min(1, Math.hypot(hand.vx, hand.vy) / 3); vx += hand.vx * f * .16 + dx / (r + .4) * f * a * .34; vy += hand.vy * f * .16 + dy / (r + .4) * f * a * .34; } }
      vx = (vx + (P[q] - P[q + 2]) * .07) * .87; vy = (vy + (P[q + 1] - P[q + 3]) * .07) * .87;
      P[q + 2] += vx; P[q + 3] += vy; P[q + 4] = vx; P[q + 5] = vy;
      if (Math.abs(vx) + Math.abs(vy) > .002 || Math.abs(P[q] - P[q + 2]) + Math.abs(P[q + 1] - P[q + 3]) > .01) busy = true;
    }
    hand = null; return busy;
  }
  function rest() { for (let q = 0; q < P.length; q += 6) { P[q + 2] = P[q]; P[q + 3] = P[q + 1]; P[q + 4] = P[q + 5] = 0; } }
  let last = 0, owed = 0;
  function frame(t) {
    raf = 0; owed += Math.min(50, t - last || 16.7); last = t; let busy = true;
    for (; owed >= 16.6; owed -= 16.6) busy = step();   // the same swing on every screen, however often it redraws
    if (!busy || !shown || still()) rest(); draw();
    if (busy && shown && !still()) raf = requestAnimationFrame(frame); else { last = 0; owed = 0; front = Infinity; }
  }
  const wake = () => { if (!raf && P && shown && !still()) { last = performance.now(); raf = requestAnimationFrame(frame); } };

  /* put up the word in the page's language, and pluck it */
  async function set(name) {
    asked = name; const d = (kept[name] ||= await read(name)); if (asked !== name) return;
    W = d.w; H = d.h; tones = []; let n = 0; P = new Float32Array(d.beads.reduce((s, b) => s + b[1].length, 0) * 6);
    for (const [colour, pts] of d.beads) { tones.push([colour, n, n + pts.length]); for (const [x, y] of pts) P.set([x, y, x, y, 0, 0], n++ * 6); }
    title.append(canvas); size(); title.classList.add('on'); front = -6; wake();
  }
  let old = null;
  title.parentNode.addEventListener('pointermove', e => {
    if (!P || still()) return; const b = canvas.getBoundingClientRect(), x = (e.clientX - b.left) / cell - PAD, y = (e.clientY - b.top) / cell - PAD;
    if (old && e.timeStamp - old.t < 120 && x > -REACH && x < W + REACH && y > -REACH && y < H + REACH) { const c = v => Math.max(-4, Math.min(4, v)); hand = { x, y, vx: c(x - old.x) + (hand?.vx || 0) * .5, vy: c(y - old.y) + (hand?.vy || 0) * .5 }; wake(); }
    old = { x, y, t: e.timeStamp };
  }, { passive: true });
  new ResizeObserver(size).observe(word);
  new IntersectionObserver(([e]) => { shown = e.isIntersecting; }).observe(title);
  return { set };
}
