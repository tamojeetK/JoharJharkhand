/* Baharagora from above. The three state borders are sewn in from far away and knotted where they meet, while the view pulls back from the town.
   Every point is a pixel of the satellite picture (10 m on the ground), so the thread, the names and the land always line up. */
const WIDE = [1350, 1700, 2250, 1420], TALL = [1760, 1700, 1300, 1800], TOWN = [2262, 2030], KNOT = [2321, 2685];
const BORDERS = [
  // Jharkhand and West Bengal
  '3660,2207 3631,2185 3632,2169 3622,2164 3605,2175 3605,2185 3575,2177 3572,2183 3549,2189 3548,2198 3535,2204 3526,2196 3509,2193 3508,2172 3485,2159 3455,2168 3434,2183 3414,2186 3395,2178 3377,2160 3336,2147 3293,2282 3283,2291 3267,2282 3249,2195 3249,2143 3236,2139 3202,2305 3190,2329 3204,2333 3189,2369 3185,2373 3169,2363 3136,2403 3095,2391 3075,2365 3075,2350 3083,2341 3093,2305 3087,2302 3100,2246 3107,2164 3092,2165 3083,2158 3016,2151 3031,2228 3034,2307 3051,2346 3042,2407 3052,2410 3056,2422 3072,2435 3087,2466 3131,2407 3180,2410 3219,2429 3214,2434 3209,2456 3188,2487 3145,2625 3133,2634 3128,2654 3118,2666 3120,2691 3011,2643 2993,2678 2982,2672 2937,2718 2879,2698 2870,2680 2885,2665 2887,2634 2935,2546 3025,2617 3042,2578 2977,2535 2992,2502 2984,2490 2929,2482 2922,2483 2916,2489 2865,2480 2838,2509 2830,2528 2831,2541 2862,2602 2859,2646 2846,2656 2852,2687 2810,2677 2797,2659 2737,2715 2709,2735 2661,2756 2623,2758 2577,2755 2549,2728 2518,2707 2507,2705 2480,2713 2382,2713 2349,2706 2321,2685',
  // West Bengal and Odisha
  '3132,3560 3128,3528 3115,3493 3119,3455 3114,3431 3081,3415 3030,3356 2974,3352 2956,3396 2900,3402 2884,3398 2860,3413 2780,3436 2733,3444 2645,3450 2433,3444 2348,3469 2266,3467 2247,3262 2261,3249 2262,3182 2254,3146 2229,3086 2236,3066 2232,3035 2264,3023 2282,3001 2258,2894 2265,2860 2284,2841 2292,2766 2321,2685',
  // Jharkhand and Odisha
  '1300,2065 1317,2106 1329,2111 1361,2071 1384,2070 1417,2079 1442,2100 1460,2127 1488,2125 1497,2133 1496,2148 1484,2162 1486,2174 1494,2173 1507,2159 1544,2177 1648,2259 1583,2379 1575,2441 1606,2479 1651,2486 1716,2416 1763,2432 1784,2524 1845,2599 1908,2636 2113,2647 2139,2627 2168,2637 2202,2659 2234,2664 2264,2656 2321,2685',
];
const YARN = '#FFFDF6', RED = '#C8372A', GOLD = '#FFC600';

/* cut a border into stitches of even length, each with a gap after it */
function stitches(text, long, gap) {
  const P = text.split(' ').map(s => s.split(',').map(Number)), S = [];
  let on = true, left = long, now = [P[0]];
  for (let i = 1; i < P.length; i++) {
    let [x, y] = P[i - 1]; const [X, Y] = P[i]; let d = Math.hypot(X - x, Y - y);
    while (d > left) {
      x += (X - x) * left / d; y += (Y - y) * left / d; d -= left;
      if (on) { now.push([x, y]); S.push(now); }
      on = !on; left = on ? long : gap; now = [[x, y]];
    }
    left -= d; now.push([X, Y]);
  }
  return S.filter(s => { const [x, y] = s[s.length >> 1]; return !(x > 2964 && x < 3158 && y > 2598 && y < 2656); });   // the thread stops where Chitreshwar's name is written
}

export function createHome({ box, gsap, still }) {
  const fly = box.querySelector('.fly'), canvas = box.querySelector('canvas'), svg = box.querySelector('svg'), g = canvas.getContext('2d');
  const names = [...svg.querySelectorAll('.far-name')], river = svg.querySelector('.river'), pin = svg.querySelector('.drop'), tall = matchMedia('(max-aspect-ratio: 4/5)');
  let V, k = 1, sewn = [], S = [], knot = 0, run = null; const at = { p: 1, k: 1, y: 0, r: 0 };

  function line(pts, w, colour, dx = 0, dy = 0) { g.strokeStyle = colour; g.lineWidth = w; g.beginPath(); pts.forEach(([x, y], i) => g[i ? 'lineTo' : 'moveTo'](x + dx, y + dy)); g.stroke(); }
  function sew(pts, colour, w) { line(pts, w + 1, '#0b27107a', w * .28, w * .42); line(pts, w, colour); line(pts, w * .26, '#ffffff8c', -w * .14, -w * .2); }
  /* thread is only ever added, so each frame draws the new stitches and nothing else */
  function draw() {
    const w = tall.matches ? 11.5 : 9.5;
    S.forEach((s, b) => { const n = Math.round(s.length * at.p); for (; sewn[b] < n; sewn[b]++) sew(s[sewn[b]], (s.length - sewn[b]) % 3 ? YARN : RED, w); });
    const n = Math.round(13 * at.k);
    for (; knot < n; knot++) {
      if (knot < 12) { const a = knot / 12 * Math.PI * 2, r = knot % 2 ? [17, 36] : [17, 50], z = tall.matches ? 1.2 : 1; sew(r.map(q => [KNOT[0] + Math.cos(a) * q * z, KNOT[1] + Math.sin(a) * q * z]), knot % 2 ? YARN : RED, w); }
      else { g.fillStyle = GOLD; g.beginPath(); g.arc(...KNOT, 11, 0, 7); g.fill(); }
    }
  }
  function size() {
    V = tall.matches ? TALL : WIDE; svg.setAttribute('viewBox', V.join(' '));
    const W = box.clientWidth, H = box.clientHeight, dpr = Math.min(devicePixelRatio || 1, 2, 2400 / W);
    canvas.width = Math.round(W * dpr); canvas.height = Math.round(H * dpr); k = Math.max(W / V[2], H / V[3]);
    const ox = (W - V[2] * k) / 2, oy = (H - V[3] * k) / 2;
    g.setTransform(dpr * k, 0, 0, dpr * k, dpr * (ox - V[0] * k), dpr * (oy - V[1] * k)); g.lineCap = g.lineJoin = 'round';
    fly.style.transformOrigin = `${ox + (TOWN[0] - V[0]) * k}px ${oy + (TOWN[1] - V[1]) * k}px`;
    const z = tall.matches ? 1.25 : 1; S = BORDERS.map(b => stitches(b, 25 * z, 15 * z)); sewn = S.map(() => 0); knot = 0; draw();
  }
  function stand() { pin.setAttribute('transform', `translate(0 ${at.y}) rotate(${at.r})`); }   // it turns about its own point, which is at 0,0
  function full() { run?.kill(); run = null; at.p = at.k = 1; at.y = at.r = 0; stand(); gsap.set([fly, names, river, pin], { clearProps: 'transform,opacity' }); size(); }
  function wipe() { at.p = at.k = 0; at.y = -190; at.r = 9; stand(); gsap.set(fly, { scale: tall.matches ? 1.5 : 1.7 }); gsap.set([names, river, pin], { opacity: 0 }); size(); }
  function play() {
    if (still()) return full();
    run = gsap.timeline({ onComplete: () => gsap.set(fly, { clearProps: 'transform' }) })
      .to(fly, { scale: 1, duration: 4.4, ease: 'power3.inOut' }, 0)
      .to(pin, { opacity: 1, duration: .2, ease: 'none' }, .15)   // the pin goes in first, then quivers
      .to(at, { y: 0, r: 0, duration: .5, ease: 'power3.in', onUpdate: stand }, .15)
      .to(at, { r: -5, duration: .09, yoyo: true, repeat: 3, ease: 'sine.inOut', onUpdate: stand }, .65)
      .to(at, { p: 1, duration: 3.6, ease: 'power1.inOut', onUpdate: draw }, .9)
      .to(at, { k: 1, duration: .9, ease: 'none', onUpdate: draw }, 4.4)
      .to(names, { opacity: 1, duration: 1.1, stagger: .28, ease: 'power1.out' }, 3.3)
      .to(river, { opacity: 1, duration: 1.4, ease: 'power1.out' }, 4.5);
  }
  let W0 = 0; new ResizeObserver(() => { if (box.clientWidth !== W0) { W0 = box.clientWidth; size(); } }).observe(box);
  tall.addEventListener('change', size); size();
  return { wipe, play, full };
}
