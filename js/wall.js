/* The painted wall. Scroll lays fresh mud, draws the black lines, fills the petals with earth colours,
   then gives way to the untouched photograph. The line and colour layers were lifted from that same photo,
   so every stroke lands where the painter put it. Coordinates are in the photo's own 1920 x 1280 pixels. */
const picture = async url => { const i = new Image(); i.src = url; await i.decode(); return i; };
const sheet = () => { const c = document.createElement('canvas'); return [c, c.getContext('2d')]; };
const clamp = t => Math.min(1, Math.max(0, t));

/* When each stage starts and ends, as a share of the scroll. */
export const STAGES = [[0.05, 0.28], [0.28, 0.57], [0.57, 0.77], [0.79, 0.95]];

/* a brush tip with uneven bristles */
function tip(rough) {
  const [c, x] = sheet(); c.width = c.height = 96;
  let s = 7; const rnd = () => (s = s * 16807 % 2147483647) / 2147483647;
  for (let i = 0; i < (rough ? 420 : 160); i++) {
    const a = rnd() * 6.283, r = Math.sqrt(rnd()) * 40, q = rough ? 2 + rnd() * 7 : 5 + rnd() * 6;
    x.globalAlpha = rough ? 0.5 : 0.9; x.beginPath(); x.arc(48 + Math.cos(a) * r, 48 + Math.sin(a) * r, q, 0, 7); x.fill();
  }
  if (!rough) { x.globalAlpha = 1; x.beginPath(); x.arc(48, 48, 36, 0, 7); x.fill(); }
  return c;
}

/* turn a path into brush dabs */
function dabs(path, w, out) {
  const gap = w * 0.17; let left = 0;
  for (let i = 1; i < path.length; i++) {
    const [a, b] = path[i - 1], [c, d] = path[i], l = Math.hypot(c - a, d - b);
    for (; left <= l; left += gap) out.push(a + (c - a) * left / (l || 1), b + (d - b) * left / (l || 1), w);
    left -= l;
  }
}

export async function createWall({ canvas, small }) {
  const [plan, mud, lines, fills, photo] = await Promise.all([
    fetch('data/mural.json').then(r => r.json()), picture('img/mud-fresh.webp'), picture('img/mural-lines.webp'), picture('img/mural-fills.webp'),
    picture(small ? 'img/mural-tall.webp' : 'img/mural.webp'),
  ]);
  const area = small ? { x: 640, w: 960 } : { x: 0, w: 1920 };
  const main = canvas.getContext('2d'), [done, dx] = sheet(), [coat, cx] = sheet(), [work, kx] = sheet(), [mask, mx] = sheet();
  const soft = tip(true), firm = tip(false);
  let W = 0, HH = 0, k = 1, ox = 0, oy = 0, plans = [], stage = -1, drawn = 0, last = -1, veiled = true;

  const paint = [
    c => c.drawImage(mud, area.x, 0, area.w, 1280),
    c => c.drawImage(lines, 0, 0, 1920, 800),
    c => c.drawImage(fills, 0, 0, 1920, 800),
    c => c.drawImage(photo, area.x, 0, area.w, 1280),
  ];
  const frame = c => c.setTransform(k, 0, 0, k, -ox * k, -oy * k);
  const wipe = c => { c.setTransform(1, 0, 0, 1, 0, 0); c.globalCompositeOperation = 'source-over'; c.globalAlpha = 1; c.clearRect(0, 0, W, HH); };
  const within = (c, [x, y, w, h], f) => { c.save(); c.setTransform(1, 0, 0, 1, 0, 0); c.beginPath(); c.rect(x, y, w, h); c.clip(); f(); c.restore(); };
  const copy = (c, from, [x, y, w, h]) => c.drawImage(from, x, y, w, h, x, y, w, h);

  /* the whole-pixel box on the canvas that dabs i to j cover */
  function box(L, i, j) {
    let x0 = 1e9, y0 = 1e9, x1 = -1e9, y1 = -1e9;
    for (let n = i * 3; n < j * 3; n += 3) { const r = L[n + 2] * 0.58; x0 = Math.min(x0, L[n] - r); y0 = Math.min(y0, L[n + 1] - r); x1 = Math.max(x1, L[n] + r); y1 = Math.max(y1, L[n + 1] + r); }
    const px = (v, o, m) => Math.min(m, Math.max(0, (v - o) * k)), l = Math.floor(px(x0, ox, W)), t = Math.floor(px(y0, oy, HH));
    return [l, t, Math.ceil(px(x1, ox, W)) - l, Math.ceil(px(y1, oy, HH)) - t];
  }

  /* broad passes back and forth across the visible wall, each with the bow of an arm */
  function passes(view, n, upright) {
    const [x0, y0, x1, y1] = view, out = [], span = upright ? x1 - x0 : y1 - y0, w = span / n * 1.75;
    for (let i = 0; i < n; i++) {
      const c = (upright ? x0 : y0) + span * (i + 0.5) / n, p = [], flip = i % 2;
      for (let j = 0; j <= 14; j++) {
        const t = flip ? 1 - j / 14 : j / 14, bow = Math.sin(t * Math.PI) * w * 0.16;
        p.push(upright ? [c + bow, y1 + w * 0.2 - (y1 - y0 + w * 0.4) * t] : [x0 - w * 0.2 + (x1 - x0 + w * 0.4) * t, c - bow]);
      }
      dabs(p, w, out);
    }
    return out;
  }

  function build() {
    const view = [ox, oy, ox + W / k, oy + HH / k], S = plan.stems, P = [...plan.petals], line = [], fill = [];
    const seen = (x, y, m) => x > view[0] - m && x < view[2] + m && y > view[1] - m && y < view[3] + m;
    const near = (x, y, r) => { const hit = P.filter(p => Math.hypot(p.c[0] - x, p.c[1] - y) < r); hit.forEach(p => P.splice(P.indexOf(p), 1)); return hit; };
    const order = [];
    const stem = q => dabs(S[q], 34, line);
    const petals = (x, y, r) => near(x, y, r).forEach(p => { dabs([...p.loop, p.loop[0]], 62, line); order.push(p); });
    const band = []; for (let x = -40; x <= 1960; x += 40) band.push([x, 30 + Math.sin(x / 90) * 8]);
    dabs(band, 130, line);
    stem('trunk'); petals(1187, 255, 130); stem('left'); petals(501, 370, 40); stem('leafl'); petals(912, 256, 40); stem('f1'); petals(684, 258, 140);
    stem('arch'); petals(1442, 248, 40); stem('right'); petals(1694, 614, 40); stem('f3'); petals(1648, 255, 140); stem('leafr'); petals(1798, 424, 40);
    petals(1437, 620, 130); petals(1159, 592, 40); stem('post'); stem('tri'); petals(148, 255, 160);
    for (const q of [[[40, 80], [30, 150], [110, 225]], [[268, 80], [250, 150], [195, 215]], [[10, 330], [15, 400], [0, 440]], [[475, 115], [500, 115]], [[950, 146], [976, 146]], [[1422, 124], [1448, 124]], [[1900, 140], [1920, 140]]]) dabs(q, 74, line);
    dabs(band, 130, fill); order.forEach(p => dabs(p.zig, 50, fill));
    const keep = l => { const o = []; for (let i = 0; i < l.length; i += 3) if (seen(l[i], l[i + 1], l[i + 2] / 2)) o.push(l[i], l[i + 1], l[i + 2]); return o; };
    plans = [passes(view, small ? 6 : 5, false), keep(line), keep(fill), passes(view, small ? 4 : 7, true)];
  }

  function size() {
    const r = canvas.getBoundingClientRect(); if (!r.width) return;
    // never finer than the photo itself: beyond that there is no more detail, only more work
    const d = Math.min(devicePixelRatio || 1, 2, 1 / Math.max(r.width / area.w, r.height / 1280));
    W = Math.round(r.width * d); HH = Math.round(r.height * d);
    if (canvas.width === W && canvas.height === HH && stage >= 0) return;
    for (const c of [canvas, done, coat, work, mask]) { c.width = W; c.height = HH; }
    k = Math.max(W / area.w, HH / 1280);
    ox = area.x + (area.w - W / k) * (small ? 0.42 : 0.5); oy = (1280 - HH / k) * (small ? 0.3 : 0.03);
    build(); stage = -1; const p = last; last = -1; set(p < 0 ? 0 : p);
  }

  /* p runs 0 to 1 over the pinned section. Only the patch the brush has just crossed is redrawn. */
  function set(p) {
    if (!W || p === last) return;
    last = p;
    let s = STAGES.findIndex(([, b]) => p < b); if (s < 0) s = 3;
    const t = clamp((p - STAGES[s][0]) / (STAGES[s][1] - STAGES[s][0])), L = plans[s], want = Math.round(L.length / 3 * t);
    let patch = null;
    if (s !== stage) {   // finished stages are kept as one flat picture, the stage in hand as another
      if (stage >= 0 && s === stage + 1) dx.drawImage(coat, 0, 0);
      else { wipe(dx); frame(dx); for (let i = 0; i < s; i++) paint[i](dx); dx.setTransform(1, 0, 0, 1, 0, 0); }
      wipe(cx); frame(cx); paint[s](cx);
      wipe(mx); drawn = 0; stage = s; patch = [0, 0, W, HH];
    }
    const dab = i => { const w = L[i * 3 + 2]; mx.drawImage(s === 0 || s === 3 ? soft : firm, L[i * 3] - w * 0.58, L[i * 3 + 1] - w * 0.58, w * 1.16, w * 1.16); };
    if (want > drawn) {
      patch ??= box(L, drawn, want);
      frame(mx); for (let i = drawn; i < want; i++) dab(i);
    } else if (want < drawn) {   // scrolling back lifts the last dabs off and mends what lay under them
      const m = box(L, want, drawn), [x, y, w, h] = m, X0 = x / k + ox, Y0 = y / k + oy, X1 = X0 + w / k, Y1 = Y0 + h / k;
      patch ??= m;
      if (w > 0 && h > 0) within(mx, m, () => {
        mx.clearRect(x, y, w, h); frame(mx);
        for (let i = 0; i < want; i++) { const r = L[i * 3 + 2] * 0.58, a = L[i * 3], b = L[i * 3 + 1]; if (a + r > X0 && a - r < X1 && b + r > Y0 && b - r < Y1) dab(i); }
      });
    }
    drawn = want;
    const veil = t > 0.9 ? (t - 0.9) * 10 : 0;   // no gaps left at the end of a stage
    if (veil || veiled) patch = [0, 0, W, HH];
    veiled = veil > 0;
    if (!patch || patch[2] <= 0 || patch[3] <= 0) return;
    within(kx, patch, () => { kx.clearRect(...patch); copy(kx, coat, patch); kx.globalCompositeOperation = 'destination-in'; copy(kx, mask, patch); });
    main.clearRect(...patch); copy(main, done, patch); copy(main, work, patch);
    if (veil) { main.globalAlpha = veil; main.drawImage(coat, 0, 0); main.globalAlpha = 1; }
  }
  new ResizeObserver(size).observe(canvas);
  size();
  return { set };
}
