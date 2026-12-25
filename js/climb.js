/* The climb over Saranda. Scrolling lifts the camera from behind the first ridge until hill after hill is in view.
   Two canvases hold the same picture: the back one is the whole view, the front one is only the first ridge, so the words
   between them really do stand behind the hill. The pictures are frames of one 3D render, loaded coarse to fine. */
const N = 41, CUT = 27;   // pictures in all, and how many of them need the ridge cut out in front of the words

export function createClimb({ box, far, near, first }) {
  const upright = matchMedia('(max-aspect-ratio: 4/5)');
  const pic = [], cut = []; let set = '', want = 0, at = -1, drawn = '', raf = 0, live = true;
  const file = (n, m = '') => `film/climb/${set}${m}${String(n).padStart(2, '0')}.webp`;
  const ready = im => im && im.complete && im.naturalWidth > 0;

  function get(list, n, m) {
    if (list[n]) return list[n].p;
    const im = new Image(); im.src = file(n, m); list[n] = im;
    im.p = im.decode().catch(() => {}).then(() => { if (list[n] === im) wake(); });
    return im.p;
  }
  async function load() {
    const mine = set, order = [0, N - 1]; for (let s = 16; s; s >>= 1) for (let n = 0; n < N; n += s) if (!order.includes(n)) order.push(n);
    for (let i = 0; i < order.length && mine === set; i += 4) await Promise.all(order.slice(i, i + 4).flatMap(n => [get(pic, n, ''), n < CUT ? get(cut, n, 'm') : null]));
  }
  function choose() { const s = upright.matches ? 't' : 'w'; if (s === set) return; set = s; pic.length = cut.length = 0; drawn = ''; load(); }

  function nearest(n) { for (let d = 0; d < N; d++) for (const k of [n - d, n + d]) if (k >= 0 && k < N && ready(pic[k]) && (k >= CUT || ready(cut[k]))) return k; return -1; }
  function size(c) { const r = Math.min(devicePixelRatio || 1, 2), w = Math.round(c.clientWidth * r), h = Math.round(c.clientHeight * r); if (c.width !== w || c.height !== h) { c.width = w; c.height = h; return true; } return false; }
  function paint(c, im, how) {   // like object-fit: cover, kept to the top edge so the sky behind the words stays
    const g = c.getContext('2d'), k = Math.max(c.width / im.naturalWidth, c.height / im.naturalHeight), w = im.naturalWidth * k, h = im.naturalHeight * k;
    g.globalCompositeOperation = how; g.drawImage(im, (c.width - w) / 2, 0, w, h);
  }
  function draw() {
    const n = nearest(Math.round(at * (N - 1))); if (n < 0) return;
    const fresh = [size(far), size(near)].some(Boolean), id = set + n; if (id === drawn && !fresh) return; drawn = id;
    paint(far, pic[n], 'source-over');
    near.getContext('2d').clearRect(0, 0, near.width, near.height);
    if (n < CUT) { paint(near, pic[n], 'source-over'); paint(near, cut[n], 'destination-in'); }
    box.dataset.at = n; first?.();
  }
  function tick() {   // follow the scroll a little behind it, so a wheel's jumps become one lift
    raf = 0; if (!live) return;
    at = at < 0 ? want : at + (want - at) * 0.16; if (Math.abs(want - at) < 0.002) at = want;
    draw(); if (at !== want) wake();
  }
  const wake = () => { if (!raf && live) raf = requestAnimationFrame(tick); };
  const again = () => { choose(); drawn = ''; wake(); };
  addEventListener('resize', again); choose();
  return { set(p) { want = p; wake(); }, stop() { live = false; removeEventListener('resize', again); } };
}
