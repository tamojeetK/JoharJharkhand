/* The 3D map. Real terrain, cut to the state border, with each route stitched over it.
   It draws only when something changes, so it costs nothing while the page is still. */
import {
  WebGLRenderer, Scene, Fog, PerspectiveCamera, BufferGeometry, BufferAttribute, Mesh, MeshBasicMaterial,
  ShaderMaterial, TextureLoader, CanvasTexture, SRGBColorSpace, RepeatWrapping, DoubleSide, Vector3, Color, SphereGeometry,
} from 'three';
import { place, thread, W, H } from './geo.js';
import { PINS, ROUTES } from './data.js';

const DEPTH = 10 * H / W, TALL = 9, UNIT = 10 / 955 / 560 * TALL;   // heights are drawn nine times taller than life
const MIST = 0xe1e6e2;   // the ground behind the map, so far hills fade into it
const wx = x => (x - 0.5) * 10, wz = y => (y - 0.5) * DEPTH;
const mix = (a, b, t) => a + (b - a) * t, ease = t => t * t * (3 - 2 * t);

/* Camera views: az = turn, el = height above the ground, d = distance. The opening looks along the western
   hills. For the routes only the angle is set; position and distance are worked out so every stop is on screen. */
const OPENING = { wide: { x: -2.35, z: 0.55, az: -38, el: 13, d: 4.3 }, tall: { x: -2.35, z: 0.45, az: -38, el: 15, d: 5.2 } };
const ANGLE = [{ az: -12, el: 48 }, { az: 3, el: 52 }, { az: 13, el: 48 }];
const FOV = 24;

const picture = async url => { const i = new Image(); i.src = url; await i.decode(); return i; };

export async function createLand({ canvas, pinsEl, small, name, panel }) {
  const renderer = new WebGLRenderer({ canvas, antialias: true, alpha: true, powerPreference: 'high-performance' });
  renderer.setClearColor(0, 0);
  const cap = small ? 1.75 : 2;
  const [img, info, map] = await Promise.all([
    picture('data/heights.png'),
    fetch('data/land.json').then(r => r.json()),
    new TextureLoader().loadAsync(small ? 'img/land-1024.webp' : 'img/land-1910.webp'),
  ]);

  /* heights */
  const gw = img.width, gh = img.height, c2 = document.createElement('canvas');
  c2.width = gw; c2.height = gh;
  const cx = c2.getContext('2d', { willReadFrequently: true });
  cx.drawImage(img, 0, 0);
  const px = cx.getImageData(0, 0, gw, gh).data, hgt = new Float32Array(gw * gh);
  for (let i = 0; i < hgt.length; i++) hgt[i] = (info.min + px[i * 4] * info.step) * UNIT;
  const at = (x, y) => {   // smooth height at 0..1 coordinates
    const u = Math.min(gw - 1.001, Math.max(0, x * gw - 0.5)), v = Math.min(gh - 1.001, Math.max(0, y * gh - 0.5));
    const a = u | 0, b = v | 0, s = u - a, t = v - b, k = b * gw + a;
    return mix(mix(hgt[k], hgt[k + 1], s), mix(hgt[k + gw], hgt[k + gw + 1], s), t);
  };

  /* which cells lie inside the border, with one cell to spare */
  cx.clearRect(0, 0, gw, gh); cx.beginPath();
  info.ring.forEach(([x, y]) => cx.lineTo(x * gw, y * gh)); cx.closePath();
  cx.lineWidth = 3; cx.fill(); cx.stroke();
  const inside = cx.getImageData(0, 0, gw, gh).data;

  /* terrain mesh */
  const step = small ? 2 : 1, nx = Math.ceil(gw / step), ny = Math.ceil(gh / step);
  const id = new Int32Array(nx * ny).fill(-1), pos = [], uv = [], idx = [];
  const vert = (i, j) => {
    const k = j * nx + i;
    if (id[k] < 0) {
      const x = (Math.min(gw - 1, i * step) + 0.5) / gw, y = (Math.min(gh - 1, j * step) + 0.5) / gh;
      id[k] = pos.length / 3; pos.push(wx(x), at(x, y), wz(y)); uv.push(x, 1 - y);
    }
    return id[k];
  };
  const on = (i, j) => inside[(Math.min(gh - 1, j * step) * gw + Math.min(gw - 1, i * step)) * 4 + 3] > 0;
  for (let j = 0; j < ny - 1; j++) for (let i = 0; i < nx - 1; i++) {
    if (!(on(i, j) || on(i + 1, j) || on(i, j + 1) || on(i + 1, j + 1))) continue;
    const a = vert(i, j), b = vert(i + 1, j), c = vert(i, j + 1), d = vert(i + 1, j + 1);
    idx.push(a, c, b, b, c, d);
  }
  const mesh = (p, t, ix, mat) => {
    const g = new BufferGeometry();
    g.setAttribute('position', new BufferAttribute(new Float32Array(p), 3));
    if (t) g.setAttribute('uv', new BufferAttribute(new Float32Array(t), 2));
    g.setIndex(new BufferAttribute(new Uint32Array(ix), 1));
    return new Mesh(g, mat);
  };
  const scene = new Scene();
  scene.fog = new Fog(MIST, 2, 9);
  map.colorSpace = SRGBColorSpace; map.anisotropy = Math.min(8, renderer.capabilities.getMaxAnisotropy());
  scene.add(mesh(pos, uv, idx, new MeshBasicMaterial({ map, alphaTest: 0.5, alphaToCoverage: true })));

  /* the cut edge, woven like Kukhna */
  const ring = info.ring, n = ring.length, ep = [], et = [], ex = [];
  let run = 0;
  for (let i = 0; i <= n; i++) {
    const [x, y] = ring[i % n], [u, v] = ring[(i + n - 1) % n];
    if (i) run += Math.hypot(wx(x) - wx(u), wz(y) - wz(v));
    ep.push(wx(x), at(x, y) + 0.004, wz(y), wx(x), -0.42, wz(y)); et.push(run, 1, run, 0);
    if (i < n) { const k = i * 2; ex.push(k, k + 1, k + 2, k + 1, k + 3, k + 2); }
  }
  const cv = document.createElement('canvas'); cv.width = 512; cv.height = 256;
  const g = cv.getContext('2d'), RED = '#8C5F58', WHITE = '#F3F0EA';
  g.fillStyle = RED; g.fillRect(0, 0, 512, 256);
  for (const y of [70, 150]) {
    g.fillStyle = WHITE; g.fillRect(0, y, 512, 34); g.fillStyle = RED;
    for (let i = 0; i < 16; i++) { g.beginPath(); g.ellipse(i * 32 + 16, y + 17, 9, 17, 0, 0, 7); g.fill(); }
  }
  g.fillStyle = WHITE; for (const y of [118, 126, 134]) g.fillRect(0, y, 512, 3);
  const weave = new CanvasTexture(cv);
  weave.colorSpace = SRGBColorSpace; weave.wrapS = RepeatWrapping; weave.repeat.set(1.1, 1); weave.anisotropy = map.anisotropy;
  scene.add(mesh(ep, et, ex, new MeshBasicMaterial({ map: weave, side: DoubleSide })));

  /* routes: a white yarn with red stitches, laid over the ground */
  const yarn = ROUTES.map(r => {
    const line = thread(r.s.map(s => place(...PINS[s]))), pts = line.pts.map(([x, y, u]) => {
      let top = 0; for (const [a, b] of [[0, 0], [.004, 0], [-.004, 0], [0, .005], [0, -.005]]) top = Math.max(top, at(x + a, y + b));
      return [wx(x), top, wz(y), u];
    });
    for (let k = 0; k < 3; k++) for (let i = 1; i < pts.length - 1; i++) pts[i][1] = Math.max(pts[i][1], (pts[i - 1][1] + pts[i][1] + pts[i + 1][1]) / 3);
    const make = (sides, rad, flat, lift, mat) => {
      const p = [], no = [], us = [], ix = [];
      pts.forEach(([x, y, z, u], i) => {
        const a = pts[Math.max(0, i - 1)], b = pts[Math.min(pts.length - 1, i + 1)];
        const l = Math.hypot(b[0] - a[0], b[2] - a[2]) || 1, sx = -(b[2] - a[2]) / l, sz = (b[0] - a[0]) / l;
        for (let k = 0; k < sides; k++) {
          const t = k / sides * Math.PI * 2, s = Math.cos(t), h = Math.sin(t);
          p.push(x + sx * s * rad, y + lift + h * rad * flat, z + sz * s * rad); no.push(sx * s, h, sz * s); us.push(u);
          if (i) { const q = i * sides, e = (k + 1) % sides; ix.push(q - sides + k, q + k, q - sides + e, q - sides + e, q + k, q + e); }
        }
      });
      const m = mesh(p, null, ix, mat);
      m.geometry.setAttribute('normal', new BufferAttribute(new Float32Array(no), 3));
      m.geometry.setAttribute('u', new BufferAttribute(new Float32Array(us), 1));
      m.visible = false; scene.add(m); return m;
    };
    const uni = { t: { value: 0 }, n: { value: Math.round(line.len * 10 / 0.17) }, dim: { value: 0 }, red: { value: new Color(0x8e5e57) }, cloth: { value: new Color(0xf6f6f2) } };
    const vs = 'attribute float u;uniform float dim;varying float vU;varying vec3 vN;void main(){vU=u;vN=normal;gl_Position=projectionMatrix*modelViewMatrix*vec4(position-normal*.018*dim,1.);}';
    const body = make(7, 0.036, 0.8, 0.034, new ShaderMaterial({
      uniforms: uni, vertexShader: vs, side: DoubleSide,
      fragmentShader: 'uniform float t,n,dim;uniform vec3 red,cloth;varying float vU;varying vec3 vN;void main(){if(vU>t)discard;float d=fract(vU*n);if(dim>.5&&d>.62)discard;float s=smoothstep(.0,.06,d)*(1.-smoothstep(.60,.66,d));vec3 c=mix(cloth,red,s*(1.-dim));c*=.74+.26*clamp(vN.y,0.,1.);gl_FragColor=vec4(c,1.);\n#include <colorspace_fragment>\n}',
    }));
    const shade = make(6, 0.075, 0.1, 0.012, new ShaderMaterial({
      uniforms: uni, vertexShader: vs, transparent: true, depthWrite: false, side: DoubleSide,
      fragmentShader: 'uniform float t,dim;varying float vU;void main(){if(vU>t)discard;gl_FragColor=vec4(.10,.15,.13,.34*(1.-dim*.6));}',
    }));
    return { line, pts, uni, body, shade };
  });
  const knot = new Mesh(new SphereGeometry(0.052, 16, 12), new MeshBasicMaterial({ color: 0xe2a67e, fog: false }));
  scene.add(knot);

  /* labels */
  const v = new Vector3(), names = Object.keys(PINS), pins = {};
  for (const k of names) {
    const [x, y] = place(...PINS[k]), el = document.createElement('span'), b = document.createElement('b');
    el.className = 'pin off'; el.append(b); pinsEl.append(el);
    pins[k] = { el, b, w: new Vector3(wx(x), at(x, y) + 0.03, wz(y)), side: 't', cls: '' };
  }
  const labels = () => { for (const k of names) pins[k].b.textContent = name(k); for (const k of names) { pins[k].lw = pins[k].b.offsetWidth; pins[k].lh = pins[k].b.offsetHeight; } wake(); };

  /* view state */
  const camera = new PerspectiveCamera(24, 1, 0.1, 60);
  const goal = { x: 0, z: 0, az: 0, el: 50, d: 10, sx: 0, sy: 0, open: 0, turn: 0 }, cur = { ...goal };
  const probe = new PerspectiveCamera(FOV, 1, 0.1, 80);
  let fits = new Map();
  const state = { open: 0, route: 0, t: 0, from: 0, k: 1, hot: '' };
  let vw = 1, vh = 1, fresh = true, awake = true, frame = 0;
  const wake = () => { awake = true; };

  function aim() {
    const O = OPENING[vw / vh < 0.95 ? 'tall' : 'wide'], a = fit(state.from, ''), b = fit(state.route, state.hot);
    const k = ease(state.k), o = ease(state.open);
    for (const f of ['x', 'z', 'az', 'el', 'd']) goal[f] = mix(mix(a[f], b[f], k), O[f], o);
    goal.sx = mix(mix(a.sx, b.sx, k), 0, o);
    goal.sy = mix(mix(a.sy, b.sy, k), panel().openY, o);
    goal.open = o;
  }

  function look(cam, c, turn = 0) {
    const az = (c.az + turn) * Math.PI / 180, el = c.el * Math.PI / 180;
    cam.position.set(c.x + c.d * Math.cos(el) * Math.sin(az), 0.1 + c.d * Math.sin(el), c.z + c.d * Math.cos(el) * Math.cos(az));
    cam.lookAt(c.x, 0.1, c.z);
  }

  /* move and pull back until every stop sits inside the free part of the screen */
  function fit(i, hot) {
    const free = panel(), key = [i, hot, vw, vh, ...free.rect].join();
    if (fits.has(key)) return fits.get(key);
    const [x0, y0, x1, y1] = free.rect, pts = (free.all ? names : [...ROUTES[i].s, ...(hot ? [hot] : [])]).map(s => pins[s].w);
    const c = { ...ANGLE[i], x: 0, z: 0, d: 11, sx: (x0 + x1) / 2 - vw / 2, sy: (y0 + y1) / 2 - vh / 2 };
    probe.aspect = vw / vh; probe.updateProjectionMatrix();
    for (let n = 0; n < 8; n++) {
      look(probe, c); probe.updateMatrixWorld();
      let l = 1e9, r = -1e9, u = 1e9, d = -1e9;
      for (const w of pts) {
        v.copy(w).project(probe);
        const X = v.x * vw / 2, Y = -v.y * vh / 2;
        l = Math.min(l, X); r = Math.max(r, X); u = Math.min(u, Y); d = Math.max(d, Y);
      }
      const per = vh / (2 * c.d * Math.tan(FOV * Math.PI / 360)), a = c.az * Math.PI / 180;
      const mx = (l + r) / 2 / per, my = (u + d) / 2 / per / Math.sin(c.el * Math.PI / 180);
      c.x += mx * Math.cos(a) + my * Math.sin(a); c.z += my * Math.cos(a) - mx * Math.sin(a);
      c.d = Math.max(free.near, c.d * Math.max((r - l) / (x1 - x0), (d - u) / (y1 - y0)));
    }
    fits.set(key, c);
    return c;
  }

  function draw(dt) {
    if (!awake) return;
    aim();
    let far = 0;
    const q = fresh ? 1 : 1 - Math.exp(-dt * 7);
    for (const f in goal) { const d = goal[f] - cur[f]; cur[f] += d * q; far = Math.max(far, Math.abs(d) / (f === 'sx' || f === 'sy' ? 400 : f === 'az' || f === 'el' || f === 'turn' ? 40 : 4)); }
    fresh = false;
    if (far < 0.0006) awake = false;

    look(camera, cur, cur.turn);
    camera.setViewOffset(vw, vh, -cur.sx, -cur.sy, vw, vh);
    scene.fog.near = mix(30, cur.d * 0.75, cur.open); scene.fog.far = mix(60, cur.d * 2.15, cur.open);

    yarn.forEach((y, i) => {
      const done = i < state.route, t = i === state.route ? state.t : done ? 1 : 0;
      y.uni.t.value = t; y.uni.dim.value = i === state.route ? 0 : 1; y.body.visible = y.shade.visible = t > 0;
    });
    const y = yarn[state.route], P = y.pts; let i = 1; while (i < P.length - 1 && P[i][3] < state.t) i++;
    const f = (state.t - P[i - 1][3]) / (P[i][3] - P[i - 1][3] || 1);
    knot.visible = state.t > 0 && state.t < 1;
    knot.position.set(mix(P[i - 1][0], P[i][0], f), mix(P[i - 1][1], P[i][1], f) + 0.06, mix(P[i - 1][2], P[i][2], f));

    renderer.render(scene, camera);
    place2d(!awake || frame++ % 5 === 0);
  }

  /* put labels where they do not touch each other; stops on the route choose first */
  const SIDES = { Jamshedpur: 'r', Seraikela: 'l', Dalma: 't', 'Hundru Falls': 'r', 'Dassam Falls': 'r', Netarhat: 'r', 'Lodh Falls': 'l', Betla: 't', Ranchi: 't', 'Dimna Lake': 'r' };
  const box = (p, s) => s === 't' ? [p.sx - p.lw / 2, p.sy - 12 - p.lh, p.sx + p.lw / 2, p.sy - 12] : s === 'b' ? [p.sx - p.lw / 2, p.sy + 12, p.sx + p.lw / 2, p.sy + 12 + p.lh]
    : s === 'r' ? [p.sx + 13, p.sy - p.lh / 2, p.sx + 14 + p.lw, p.sy + p.lh / 2] : [p.sx - 14 - p.lw, p.sy - p.lh / 2, p.sx - 13, p.sy + p.lh / 2];
  function place2d(sort) {
    const r = ROUTES[state.route], U = yarn[state.route].line.stops, hide = cur.open > 0.35;
    for (const k of names) {
      const p = pins[k]; v.copy(p.w).project(camera);
      p.sx = (v.x * 0.5 + 0.5) * vw; p.sy = (0.5 - v.y * 0.5) * vh;
      p.el.style.transform = `translate(${p.sx.toFixed(1)}px,${p.sy.toFixed(1)}px)`;
    }
    if (!sort) return;
    const free = panel(), stop = k => r.s.includes(k), used = free.block ? [free.block] : [];
    const list = [...names].sort((a, b) => (stop(b) - stop(a)) || ((b === state.hot) - (a === state.hot)));
    for (const k of list) { const p = pins[k], d = stop(k) ? 8 : 4; used.push([p.sx - d, p.sy - d, p.sx + d, p.sy + d]); }   // never cover a dot
    const hit = b => b[0] < 10 || b[2] > vw - 10 || b[1] < 6 || b[3] > vh - 6 || used.some(u => b[0] < u[2] + 3 && b[2] > u[0] - 3 && b[1] < u[3] + 2 && b[3] > u[1] - 2);
    for (const k of list) {
      const p = pins[k], on = stop(k), under = free.block && p.sx < free.block[2] && p.sx > free.block[0] && p.sy > free.block[1] && p.sy < free.block[3];
      const want = [...new Set([p.side, SIDES[k] || 't', 't', 'r', 'l', 'b'])], side = want.find(s => !hit(box(p, s)));
      if (side) { p.side = side; used.push(box(p, side)); }
      const cls = `pin ${p.side}${on ? (state.t + 0.001 < U[r.s.indexOf(k)] ? ' wait' : '') : ' off'}${side || on ? '' : ' mute'}${hide || under ? ' gone' : ''}${k === state.hot ? ' hot' : ''}`;
      if (cls !== p.cls) p.el.className = p.cls = cls;
    }
  }

  const size = () => {
    const r = canvas.getBoundingClientRect(); vw = r.width || 1; vh = r.height || 1;
    renderer.setPixelRatio(Math.min(devicePixelRatio || 1, cap)); renderer.setSize(vw, vh, false);
    fits = new Map(); camera.aspect = vw / vh; camera.fov = FOV; camera.updateProjectionMatrix(); fresh = true; wake();
  };
  new ResizeObserver(size).observe(canvas);
  canvas.addEventListener('webglcontextrestored', wake);
  size(); labels(); document.fonts.ready.then(labels);   // widths change once the lettering arrives

  return {
    draw, labels, wake,
    stops: i => yarn[i].line.stops,
    view(s) { Object.assign(state, s); wake(); },
    turn(d) { goal.turn = Math.max(-60, Math.min(60, d)); wake(); return goal.turn; },
    get turned() { return goal.turn; },
  };
}
