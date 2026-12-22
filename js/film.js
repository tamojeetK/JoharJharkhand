/* The film at the top: six short shots, played in order as one day. The sun on the dotted path shows how far
   the day has got, and each stop on it is a button. It pauses when it is out of sight, and it never starts by
   itself for anyone who asked for less motion or is saving data; they get a still for each place and a play button. */
import { FILM } from './data.js';

const FADE = 1.3;
export function createFilm({ box, stops, orb, play, still, words }) {
  const wide = matchMedia('(min-aspect-ratio: 1/1)'), path = stops.parentNode;
  const file = (i, ext) => `film/${FILM[i].id}${wide.matches ? '' : '-tall'}.${ext}`;
  const type = document.createElement('video').canPlayType('video/webm; codecs="vp9"') ? 'webm' : 'mp4';
  const decks = [0, 1].map(() => { const v = document.createElement('video'); Object.assign(v, { muted: true, playsInline: true, preload: 'auto', disablePictureInPicture: true }); v.setAttribute('muted', ''); v.tabIndex = -1; return v; });
  let now = 0, deck = 0, on = false, seen = true, moving = false, loaded = [-1, -1], raf = 0, want = !still, turn = 0;

  /* where the path is at a given share of the width: the same curve as the SVG line */
  const y = x => 1 - 4 * x * (1 - x) * 0.88;
  function draw() {
    stops.innerHTML = FILM.map((f, i) => `<li><button type="button" data-i="${i}" style="--y:calc(var(--a)*${y((i + 0.5) / 6).toFixed(3)})"><b>${words.place(f)}</b><span>${words.time(f)}</span></button></li>`).join('');
    mark();
  }
  function mark() {
    [...stops.querySelectorAll('button')].forEach((b, i) => { if (i === now) b.setAttribute('aria-current', 'true'); else b.removeAttribute('aria-current'); });
    play.classList.toggle('off', !want); play.setAttribute('aria-label', want ? words.pause() : words.play());
    sun();
  }
  function sun() {
    const v = decks[deck], t = on && v.duration ? Math.min(1, v.currentTime / (v.duration - FADE / 2)) : 0, x = (now + 0.5 + t) / 6;
    const w = path.clientWidth, a = parseFloat(getComputedStyle(path).getPropertyValue('--a')) || 44;
    orb.style.transform = `translate(${(x > 1 ? 1 : x) * w}px,${y(Math.min(1, x)) * a}px)`;
  }
  function tick() {
    raf = 0; if (!on || !want || !seen) return;
    const v = decks[deck]; sun();
    if (v.duration && !moving) {
      if (v.currentTime > v.duration * 0.3) load(1 - deck, (now + 1) % FILM.length);
      if (v.currentTime > v.duration - FADE - 0.1 || v.ended) show((now + 1) % FILM.length);
    }
    raf = requestAnimationFrame(tick);
  }
  const wake = () => { if (!raf) raf = requestAnimationFrame(tick); };
  function load(d, i) { if (loaded[d] === i) return; loaded[d] = i; decks[d].src = file(i, type); decks[d].load(); }

  function picture(i) {   // a still, faded in over whatever is showing
    const im = new Image(); im.className = 'next'; im.alt = ''; im.src = file(i, 'webp');
    im.decode().catch(() => {}).then(() => { box.append(im); requestAnimationFrame(() => requestAnimationFrame(() => im.classList.add('on'))); setTimeout(() => { box.querySelectorAll('.next').forEach(o => { if (o !== im && o.compareDocumentPosition(im) & 4) o.remove(); }); }, 1000); });
  }
  async function show(i) {
    const me = ++turn; moving = true;   // a later tap wins over one that is still loading
    if (!want) { now = i; decks.forEach(v => { v.pause(); v.classList.remove('on'); }); on = false; loaded = [-1, -1]; picture(i); mark(); moving = false; return; }
    const d = on ? 1 - deck : deck, v = decks[d], old = decks[1 - d], first = !on;
    load(d, i);
    try {
      if (v.readyState < 3) await new Promise((ok, no) => { v.addEventListener('canplay', ok, { once: true }); v.addEventListener('error', no, { once: true }); });
      if (v.currentTime > 0.05) v.currentTime = 0;
      if (me !== turn) return;
      await v.play();
    } catch (e) { if (me !== turn) return; moving = false; if (e?.name !== 'AbortError') { want = false; now = i; picture(i); mark(); } return; }
    if (me !== turn) return;
    if (!want) { v.pause(); moving = false; return; }
    box.append(v); void v.offsetWidth; v.classList.add('on');   // the new shot goes on top and fades in
    deck = d; now = i; on = true; mark(); wake();
    setTimeout(() => { if (me !== turn) return; if (!first) { old.pause(); old.classList.remove('on'); } box.querySelectorAll('.next').forEach(o => o.remove()); moving = false; }, FADE * 1000);
  }
  stops.addEventListener('click', e => { const b = e.target.closest('button'); if (b && !(on && +b.dataset.i === now)) show(+b.dataset.i); });
  play.addEventListener('click', () => {
    want = !want;
    if (want) { if (on) { decks[deck].play(); mark(); wake(); } else show(now); } else { decks.forEach(v => v.pause()); mark(); }
  });
  new IntersectionObserver(e => { seen = e.at(-1).isIntersecting; if (!on || !want) return; if (seen) { decks[deck].play().catch(() => {}); wake(); } else decks.forEach(v => v.pause()); }).observe(box);
  addEventListener('resize', sun);
  wide.addEventListener('change', () => { loaded = [-1, -1]; if (on) { on = false; decks.forEach(v => v.classList.remove('on')); show(now); } });
  draw();
  if (want) { const go = () => show(0); document.readyState === 'complete' ? go() : addEventListener('load', go, { once: true }); }
  return { draw };
}
