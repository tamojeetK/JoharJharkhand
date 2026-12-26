/* The painted rock shelter at Isko, redrawn by hand from the Archaeological Survey's photographs of it.
   The Survey says the painters drew the outline first and then filled it with pigment, so the page does the same:
   every figure gets its pale outline, then its earth colour. Point at a figure, or tap it, and it is painted again.
   The rock is a picture underneath; this canvas holds only the paint. */

const RED = '#7E2415', DARK = '#3B1C18', PALE = '#FFF1D8', GOLD = '#F2B544', GAP = 2.5, EDGE = 5.5;

/* ---- shapes. Points are 'x,y x,y'. b: a band with a pale edge on both sides. p: plain paint. w: a pale line.
        f: a filled shape with a pale edge. t: a thin wash. An s after the letter rounds the corners, a c closes the line. */
const ring = (x, y, rx, ry = rx, turn = 0) => Array.from({ length: 22 }, (_, i) => { const a = i / 22 * 6.2832, c = Math.cos(turn), s = Math.sin(turn), u = Math.cos(a) * rx, v = Math.sin(a) * ry; return `${(x + u * c - v * s).toFixed(1)},${(y + u * s + v * c).toFixed(1)}`; }).join(' ');
const zig = (x, y, step, amp, n) => Array.from({ length: n }, (_, i) => `${x + i * step},${y + (i % 2 ? amp : -amp)}`).join(' ');
const each = (n, f) => Array.from({ length: n }, (_, i) => f(i));

const MAZE = [['b', 26, RED, '48,150 190,128 380,95 480,76 652,44'], ['b', 26, RED, '48,150 56,400 70,565 76,668'], ['b', 26, RED, '76,668 420,674 640,642 884,606'], ['b', 26, RED, '782,6 852,350 884,606'],
  ['b', 26, RED, '178,138 226,350 240,400 262,560'], ['b', 26, RED, '385,98 424,330 452,560'], ['b', 26, RED, '487,80 530,330 570,520 596,640'], ['b', 26, RED, '652,44 698,340 744,520 752,612'],
  ['b', 24, RED, '56,404 240,392'], ['b', 24, RED, '340,352 428,346'], ['b', 20, RED, '326,322 340,352 334,386'], ['b', 24, RED, '418,192 494,180'], ['b', 24, RED, '528,330 698,316'], ['b', 24, RED, '742,408 860,396'], ['b', 24, RED, '452,528 610,508 744,486'], ['b', 20, RED, '676,166 760,112'],
  ['p', 10, RED, '288,640 372,580 470,640'], ['p', 9, RED, '372,582 374,650'], ['w', 7, PALE, '104,545 222,543']];
const KITE = [['t', .5, GOLD, '162,88 372,330 512,54'], ['t', .42, GOLD, '152,190 372,330 228,652'], ['t', .42, GOLD, '562,96 372,330 590,560'], ['t', .5, GOLD, '232,660 372,330 590,600'],
  ['b', 24, DARK, '162,88 320,68 512,54'], ['b', 24, DARK, '152,190 160,330 172,480 228,652'], ['b', 24, DARK, '562,96 566,300 562,430 592,562'], ['b', 24, DARK, '162,88 270,215 372,330 460,450 592,562'], ['b', 24, DARK, '512,54 440,190 372,330 300,480 228,652'], ['b', 24, DARK, '228,656 360,670 500,652 592,604'],
  ['bc', 13, RED, '242,122 432,100 356,212'], ['f', 0, DARK, '292,140 392,128 350,182'], ['bsc', 14, RED, '196,228 262,310 290,380 268,450 238,492 212,400 198,310'], ['fs', 0, DARK, '222,310 250,372 238,428 222,380'],
  ['bc', 13, RED, '534,170 470,330 442,400 500,466 542,500 544,330'], ['fs', 0, DARK, '514,330 530,388 512,430 492,388'], ['bc', 13, RED, '392,508 472,606 304,636'], ['fs', 0, DARK, '388,556 422,596 350,612']];
const ZIGS = each(4, r => ['b', 13, RED, zig(12, 44 + r * 78, 30, 20, 14)]);
const STARS = [['bc', 11, RED, '62,204 226,184 232,330 116,372'], ['ps', 8, RED, '224,216 196,224 184,262 198,312'], ['ps', 8, RED, '226,248 212,258 212,292'], ['ps', 8, RED, '84,244 118,252 136,300 128,346'], ['ps', 8, RED, '88,284 106,300 110,346'],
  ['f', 0, DARK, '258,128 322,148 336,74 362,80 370,142 420,122 396,182 400,240 442,302 398,284 378,334 354,272 292,264 322,220 318,180'], ['wsc', 6, PALE, ring(362, 206, 13, 27)],
  ['fs', 0, DARK, '444,134 502,132 540,190 562,258 552,302 500,270 446,210'],
  ['f', 0, DARK, '560,128 582,84 602,80 614,128 652,118 702,64 724,90 676,150 660,230 692,300 764,350 700,332 657,298 650,348 626,348 618,297 586,334 564,318 584,262 566,196'], ['wsc', 6, PALE, ring(614, 214, 19, 35)],
  ['fs', 0, DARK, '690,166 716,178 736,236 724,288 694,262 676,212'], ['f', 0, DARK, '750,72 806,112 808,170 834,232 800,242 776,292 752,250 742,170'], ['wsc', 6, PALE, ring(778, 186, 14, 27)]];
const DEER = [['tsc', .30, RED, '205,92 268,66 344,114 410,134 520,134 600,110 700,120 782,166 824,214 826,262 800,334 742,324 600,336 500,306 400,260 340,196 292,150 200,126'],
  ['ps', 8, RED, '146,106 200,84 236,70 246,18 262,24'], ['ps', 8, RED, '560,101 640,92 730,108 806,160 846,226'], ['p', 13, RED, '306,176 318,250 304,330'], ['p', 13, RED, '332,226 358,336'], ['p', 11, RED, '590,344 596,398'], ['p', 11, RED, '772,340 766,396'],
  ['wsc', 9, PALE, '162,112 205,92 246,82 252,34 268,66 330,108 352,84 388,72 380,96 344,114 410,134 520,134 600,110 700,120 782,166 824,214 826,262 800,334 742,324 600,336 500,306 400,260 340,196 292,150 200,126']];
const DEER2 = [['tsc', .30, DARK, '400,128 540,114 700,98 790,114 850,174 886,250 872,300 760,214 620,220 480,190'], ['ps', 9, RED, '338,48 346,118 392,112 520,100 600,68 700,72 806,108 884,180 914,250'], ['p', 8, RED, '372,56 380,108'], ['p', 8, RED, '424,60 398,112'],
  ['ws', 8, PALE, '346,64 358,114 376,122 412,78 392,124 420,130 540,114 700,98 790,114 850,174 888,250 872,304'], ['ws', 8, PALE, '374,126 320,138 262,166 226,206'], ['ps', 9, RED, '290,176 420,168 520,190 620,226 760,220']];
const HOLLOW = [['bsc', 20, DARK, ring(0, 0, 112, 96)], ['bsc', 13, RED, ring(0, 0, 164, 142)], ['ps', 11, DARK, '-138,-92 -160,-140 -140,-184 -104,-178 -88,-130'], ['ps', 11, DARK, '8,-150 8,-196 38,-212 66,-190 64,-140'], ['ws', 7, PALE, '-156,-96 -180,-144 -150,-204 -96,-196 -70,-136'], ['ws', 7, PALE, '-10,-152 -10,-204 38,-230 84,-198 82,-136'],
  ['bsc', 20, DARK, '-184,36 -260,-44 -370,-66 -436,-18 -384,52 -284,78'], ['wsc', 7, PALE, '-240,22 -302,-20 -370,-26 -388,2 -344,32 -270,46'], ['b', 18, DARK, '166,30 250,24 330,40'], ['b', 18, DARK, '160,84 250,78 330,92']];
const RINGS = [14, 32, 50, 69].map((r, i) => [i ? 'psc' : 'fs', 8, DARK, ring(0, 0, r)]);
const EGG = [['b', 12, RED, '272,130 238,330 262,560 318,700 340,850'], ['bs', 12, RED, '496,196 586,360 648,560 656,850'], ['bsc', 13, RED, ring(396, 490, 118, 66, -.14)], ['ws', 7, PALE, '388,452 362,474 372,512 414,524 452,500'], ['p', 10, RED, '452,446 460,506'], ['w', 8, PALE, '304,616 384,692 512,762'], ['p', 9, RED, '598,592 562,786'], ['p', 11, RED, '280,152 420,238 522,222'], ['p', 11, RED, '330,96 372,150 420,60 470,140 520,84'],
  ...each(8, i => ['p', 10, RED, `${344 + i * 42},866 ${338 + i * 43},968`])];
const PANEL = [['t', .55, PALE, '72,92 380,50 800,30 862,160 862,400 560,428 130,392'], ['bc', 14, RED, '72,92 380,50 800,30 862,160 862,400 560,428 130,392'], ['pc', 9, RED, '114,150 278,222 120,308'], ['pc', 8, RED, '136,182 232,222 138,276'], ['pc', 7, RED, '154,206 194,222 156,244'], ['psc', 12, RED, ring(240, 112, 32)], ['psc', 14, RED, ring(262, 334, 36)], ['psc', 11, RED, ring(690, 106, 30)], ['ps', 10, RED, '708,330 700,372 744,386 792,360 790,306 744,290 724,322 748,344'],
  ['psc', 9, RED, '364,84 392,220 372,396 342,220'], ['psc', 9, RED, '474,84 518,176 480,262 446,176'], ['p', 7, RED, '482,268 484,410'], ['p', 34, RED, '590,72 602,250 588,414'], ['psc', 9, RED, '706,214 780,164 836,200 828,250 772,256'], ['psc', 7, RED, '748,214 794,192 810,222 780,234']];
const NIGHT = [['b', 13, DARK, '280,72 440,30 960,-6'], ['b', 11, DARK, '446,40 472,180 522,290 566,314'], ['b', 11, DARK, '486,36 508,170 550,264 606,300'], ['b', 13, DARK, '526,30 548,204 704,188 692,14'], ['b', 11, DARK, '578,34 594,152 660,142 648,24'], ['b', 11, DARK, '616,40 622,110'], ['b', 11, DARK, '300,96 382,62 396,140 334,160 348,204 402,190 412,268 344,282'], ['b', 11, DARK, '322,122 356,108'], ['b', 13, DARK, '282,72 300,330 440,300'], ['b', 12, DARK, '738,12 760,184 930,166'], ['b', 11, DARK, '782,44 858,36 868,128 806,138'], ['b', 11, DARK, '902,24 930,166']].map(b => [...b, GOLD]);
const LATTICE = [['p', 9, DARK, '2,34 60,14 322,8 328,62 2,72'], ['p', 9, DARK, '354,84 358,250 374,560 110,612'], ['p', 7, DARK, zig(20, 42, 34, 20, 10)], ['p', 7, DARK, zig(20, 42, 34, -20, 10)], ['p', 7, DARK, '130,92 178,150 208,104 240,162 270,100 296,150 316,88'], ['p', 7, DARK, '150,86 178,122 208,82 240,136 266,82'],
  ...each(6, i => ['p', 7, DARK, `${232 - i * 6},${330 + i * 6} ${40 + i * 34},${430 + i * 20}`]), ...each(6, i => ['p', 7, DARK, `${300 + i * 9},${340 + i * 32} ${262 + i * 4},${368 + i * 32} ${238 - i * 2},${486 + i * 12}`]), ['p', 7, DARK, '150,560 190,510 236,552 280,498 322,544 366,494'], ['p', 7, DARK, '160,506 196,556 240,504 284,548 326,494 368,544'],
  ...each(8, i => ['ps', 7, DARK, `${686 - i},${176 + i * 24} ${760},${190 + i * 24} ${840 + i * 5},${184 + i * 25}`]), ...each(8, i => ['p', 7, DARK, `${676 - i * 2},${190 + i * 22} ${566 + i * 3},${262 + i * 22}`]), ...each(7, i => ['p', 7, DARK, `${640 + i * 14},${330 + i * 2} ${622 + i * 18},${420 + i * 3}`])];
const HOUSE = [['p', 13, RED, '388,0 394,404'], ['p', 13, RED, '516,0 542,200 526,420'], ['psc', 12, RED, ring(446, 236, 62, 150)], ['p', 11, RED, '432,176 502,262 424,330'], ['ps', 13, RED, '642,132 716,122 768,180 782,360'], ['ps', 11, RED, '806,122 828,190 804,246 856,284'], ['ps', 11, RED, '610,196 660,214 728,204'], ['p', 13, RED, '300,96 860,112'], ['p', 11, RED, '130,440 500,420 880,466']];
const WAVE = [['b', 22, RED, '0,24 52,134 92,42 132,134 172,42 216,142 264,22']];
const PODS = [...each(7, i => ['bsc', 11, RED, ring(34 + i * 56, 70 - i * 4, 15, 42, .1)]), ['b', 9, RED, '-10,18 390,-10'], ['b', 9, RED, '-4,132 400,104']];
const KNOT = [['bc', 18, RED, '28,62 196,12 330,34 350,232 44,246'], ['b', 14, RED, '40,72 190,136 340,224'], ['b', 14, RED, '322,44 190,136 54,236']];

/* where each figure sits: on the wide rock, then on the tall one (x, y, size, turn). They are painted in this order. */
const FIGURES = [
  [DEER, [70, 118, .66, -.03], [60, 100, .56, -.03]], [MAZE, [560, 356, .70, .02], [30, 520, .60, .02]], [KITE, [1560, 118, .92, .02], [545, 334, .68, .02]],
  [STARS, [1080, 100, .70, -.02], null], [HOLLOW, [1545, 868, .92, 0], [735, 1090, .72, 0]], [ZIGS, [84, 418, .92, .01], [575, 100, .84, .03]],
  [DEER2, [1890, 716, .60, .04], null], [PANEL, [1190, 372, .52, -.02], [12, 968, .43, -.03]], [RINGS, [300, 906, 1, 0], [120, 420, .92, 0]],
  [LATTICE, [640, 92, .48, .03], null], [NIGHT, [1955, 74, .56, .03], null], [EGG, [350, 706, .285, .06], null], [WAVE, [2150, 446, .85, -.04], [330, 402, .72, -.04]],
  [PODS, [2150, 310, .60, -.02], [640, 800, .68, 0]], [KNOT, [2160, 590, .50, .04], null], [HOUSE, [690, 874, .27, .02], null],
];

/* ---- a hand does not draw ruler lines: resample every stroke and let it drift a little */
let seed = 5; const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
function trace(pts, round, closed) {
  const P = pts.split(' ').map(p => p.split(',').map(Number)), n = P.length, raw = [], segs = closed ? n : n - 1, at = i => (closed ? P[(i + n) % n] : P[Math.min(n - 1, Math.max(0, i))]);
  for (let i = 0; i < segs; i++) {
    const a = at(i - 1), b = at(i), c = at(i + 1), d = at(i + 2), k = Math.max(2, Math.round(Math.hypot(c[0] - b[0], c[1] - b[1]) / 15));
    for (let j = 0; j < k; j++) { const t = j / k, u = t * t, v = u * t, h = q => (round ? .5 * (2 * b[q] + (c[q] - a[q]) * t + (2 * a[q] - 5 * b[q] + 4 * c[q] - d[q]) * u + (3 * b[q] - a[q] - 3 * c[q] + d[q]) * v) : b[q] + (c[q] - b[q]) * t); raw.push([h(0), h(1)]); }
  }
  if (!closed) raw.push(P[n - 1]);
  let dx = 0, dy = 0, len = 0; const path = new Path2D(), out = raw.map(([x, y]) => { dx = dx * .72 + (rnd() - .5) * 2.4; dy = dy * .72 + (rnd() - .5) * 2.4; return [x + dx, y + dy]; });
  out.forEach(([x, y], i) => { if (i) { path.lineTo(x, y); len += Math.hypot(x - out[i - 1][0], y - out[i - 1][1]); } else path.moveTo(x, y); });
  if (closed) { path.closePath(); len += Math.hypot(out[0][0] - out.at(-1)[0], out[0][1] - out.at(-1)[1]); }
  return { path, len, out };
}

const sheet = (w, h) => { const c = document.createElement('canvas'); c.width = Math.max(1, Math.ceil(w)); c.height = Math.max(1, Math.ceil(h)); const x = c.getContext('2d'); x.lineCap = x.lineJoin = 'round'; return x; };

/* sandstone shows through old paint: a tile that says how much of it has worn away */
function worn() {
  const n = 256, x = sheet(n, n), d = x.createImageData(n, n), g = (m) => { const v = Float32Array.from({ length: m * m }, rnd); return (i, j) => { const u = i / n * m, w = j / n * m, a = u | 0, b = w | 0, s = u - a, t = w - b, q = (p, r) => v[(p % m) + (r % m) * m]; return (q(a, b) * (1 - s) + q(a + 1, b) * s) * (1 - t) + (q(a, b + 1) * (1 - s) + q(a + 1, b + 1) * s) * t; }; };
  const f1 = g(128), f2 = g(64), f3 = g(12);
  for (let j = 0; j < n; j++) for (let i = 0; i < n; i++) { const v = f1(i, j) * .5 + f2(i, j) * .3 + f3(i, j) * .42; d.data[(j * n + i) * 4 + 3] = 255 * Math.min(.92, Math.max(.05, (v - .56) * 3.1)); }
  x.putImageData(d, 0, 0); return x.canvas;
}

export function createCave({ canvas, gsap, still }) {
  const ctx = canvas.getContext('2d'), tile = worn();
  const figs = FIGURES.map(([parts, wide, tall]) => {
    const p = parts.map(([kind, w, color, pts, edge = PALE]) => ({ k: kind[0], w, color, edge, ...trace(pts, kind.includes('s'), kind.includes('c') || 'ft'.includes(kind[0])) }));
    const all = p.flatMap(q => q.out.flatMap(([x, y]) => { const r = ('ft'.includes(q.k) ? 0 : q.w / 2) + 12; return [[x - r, y - r], [x + r, y + r]]; })), xs = all.map(a => a[0]), ys = all.map(a => a[1]);
    const x0 = Math.min(...xs), y0 = Math.min(...ys);
    return { p, wide, tall, x0, y0, w: Math.max(...xs) - x0, h: Math.max(...ys) - y0, a: 1, f: 1, busy: null };
  });
  let view = null, all = null, dirty = false;

  /* the two coats of every figure, at the size they will be seen */
  function build() {
    const r = canvas.getBoundingClientRect(); if (!r.width) return;
    const tall = getComputedStyle(canvas).getPropertyValue('--tall').trim() === '1', W = tall ? 1000 : 2400, H = tall ? 1300 : 1080, dpr = Math.min(2, devicePixelRatio || 1);
    canvas.width = Math.round(r.width * dpr); canvas.height = Math.round(r.height * dpr);
    const k = Math.max(canvas.width / W, canvas.height / H); view = { k, x: (canvas.width - W * k) / 2, y: (canvas.height - H * k) / 2, dpr, tall };
    figs.forEach(m => {
      m.at = tall ? m.tall : m.wide; if (!m.at) return;
      const s = m.s = k * m.at[2], coat = () => { const c = sheet(m.w * s, m.h * s); c.setTransform(s, 0, 0, s, -m.x0 * s, -m.y0 * s); return c; }, line = coat(), fill = coat(), e = Math.max(EDGE, 1.5 / (s / dpr)), g = GAP;
      m.reach = 2 * (e + g) + 5;
      const edged = m.p.filter(q => 'bf'.includes(q.k));
      const run = (c, q, extra) => { c.lineWidth = q.w + extra; if (q.k === 'f') c.fill(q.path); c.stroke(q.path); };
      edged.forEach(q => { line.strokeStyle = line.fillStyle = q.edge; run(line, q, 2 * (g + e)); });
      line.globalCompositeOperation = 'destination-out'; edged.forEach(q => run(line, q, 2 * g)); line.globalCompositeOperation = 'source-over';
      m.p.filter(q => q.k === 'w').forEach(q => { line.strokeStyle = q.color; run(line, q, 0); });
      m.p.forEach(q => { if (q.k === 'w') return; fill.fillStyle = fill.strokeStyle = q.color; if (q.k === 't') { fill.globalAlpha = q.w; fill.fill(q.path); fill.globalAlpha = 1; } else if (q.k === 'f') fill.fill(q.path); else run(fill, q, 0); });
      [line, fill].forEach((c, i) => { c.setTransform(1, 0, 0, 1, 0, 0); c.globalCompositeOperation = 'destination-out'; c.globalAlpha = i ? .62 : .8; const t = c.createPattern(tile, 'repeat'); t.setTransform(new DOMMatrix().scale(dpr * .62)); c.fillStyle = t; c.fillRect(0, 0, c.canvas.width, c.canvas.height); });
      m.line = line.canvas; m.fill = fill.canvas; m.mask = null;
    });
    draw();
  }

  /* one coat, as far as the brush has got */
  function coat(m, img, t, fill) {
    if (t <= 0) return; if (t >= 1) { ctx.drawImage(img, m.x0, m.y0, m.w, m.h); return; }
    const c = m.mask ||= sheet(m.line.width, m.line.height), n = m.p.length;
    c.setTransform(1, 0, 0, 1, 0, 0); c.globalCompositeOperation = 'source-over'; c.clearRect(0, 0, c.canvas.width, c.canvas.height); c.setTransform(m.s, 0, 0, m.s, -m.x0 * m.s, -m.y0 * m.s);
    m.p.forEach((q, i) => {
      const v = Math.min(1, Math.max(0, t * 1.7 - i / n * .7)); if (!v) return;
      const wide = 'ft'.includes(q.k) ? (fill ? Math.max(m.w, m.h) * .5 : m.reach) : q.w + m.reach;
      c.setLineDash([q.len * v, q.len * 2]); c.lineWidth = wide; if (wide > 60) { c.save(); c.clip(q.path); } c.stroke(q.path); if (wide > 60) c.restore();
    });
    c.setLineDash([]); c.setTransform(1, 0, 0, 1, 0, 0); c.globalCompositeOperation = 'source-in'; c.drawImage(img, 0, 0); ctx.drawImage(c.canvas, m.x0, m.y0, m.w, m.h);
  }
  function draw() {
    dirty = false; if (!view) return; ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.clearRect(0, 0, canvas.width, canvas.height);
    figs.forEach(m => {
      if (!m.at) return; const [x, y, s, r] = m.at, k = view.k; ctx.setTransform(k, 0, 0, k, view.x, view.y); ctx.translate(x, y); ctx.rotate(r); ctx.scale(s, s);
      ctx.globalAlpha = .9; coat(m, m.fill, m.f, true); ctx.globalAlpha = .95; coat(m, m.line, m.a, false); ctx.globalAlpha = 1;
    });
  }
  const ask = () => { if (!dirty) { dirty = true; requestAnimationFrame(draw); } };

  const paint = (m, d, delay = 0) => { m.busy?.kill(); m.a = m.f = 0; m.busy = gsap.timeline({ delay, onUpdate: ask, onComplete() { m.busy = null; ask(); } }).to(m, { a: 1, duration: d, ease: 'power1.inOut' }, 0).to(m, { f: 1, duration: d * .8, ease: 'power1.inOut' }, d * .72); };
  const shown = () => figs.filter(m => m.at);
  /* which figure is under the pointer */
  function under(e) {
    const r = canvas.getBoundingClientRect(), X = ((e.clientX - r.left) * view.dpr - view.x) / view.k, Y = ((e.clientY - r.top) * view.dpr - view.y) / view.k;
    return shown().find(m => { const [x, y, s, a] = m.at, u = X - x, v = Y - y, c = Math.cos(-a), d = Math.sin(-a), px = (u * c - v * d) / s - m.x0, py = (u * d + v * c) / s - m.y0; return px > 0 && py > 0 && px < m.w && py < m.h; });
  }
  let last = null;
  const touch = e => { if (still() || !view) return; const m = under(e); if (e.type === 'pointermove' && (e.pointerType !== 'mouse' || m === last)) return; last = m; if (m && !m.busy && m.a === 1) paint(m, .9); };
  canvas.addEventListener('pointermove', touch); canvas.addEventListener('click', touch); canvas.addEventListener('pointerleave', () => { last = null; });

  let size = ''; const watch = new ResizeObserver(() => { const now = `${canvas.clientWidth}x${canvas.clientHeight}`; if (now !== size) { size = now; build(); } }); watch.observe(canvas);
  return {
    wipe() { figs.forEach(m => { m.busy?.kill(); m.busy = null; m.a = m.f = 0; }); ask(); },
    play() { if (still()) { this.full(); return; } shown().forEach((m, i) => paint(m, 1.15, i * .2)); },
    full() { figs.forEach(m => { m.busy?.kill(); m.busy = null; m.a = m.f = 1; }); ask(); },
  };
}
