/* The landing film: seven short scenes in a loop. The numbered labels in the bar jump to a scene, and the line under the
   current one shows how far it has run. It pauses when it is out of sight, and it never starts by itself for anyone who
   asked for less motion or is saving data; they get a still for each place and a play button. */
import { FILM, SCENES } from './data.js';

const FADE = 1.3;
export function createFilm({ box, scenes, line, where, play, still, words }) {
  const wide = matchMedia('(min-aspect-ratio: 1/1)');
  const file = (i, ext) => `film/${FILM[i].id}${wide.matches ? '' : '-tall'}.${ext}`;
  const type = document.createElement('video').canPlayType('video/webm; codecs="vp9"') ? 'webm' : 'mp4';
  const decks = [0, 1].map(() => { const v = document.createElement('video'); Object.assign(v, { muted: true, playsInline: true, preload: 'auto', disablePictureInPicture: true }); v.setAttribute('muted', ''); v.tabIndex = -1; return v; });
  let now = 0, deck = 0, on = false, seen = true, moving = false, loaded = [-1, -1], raf = 0, want = !still, turn = 0;

  /* one tint per scene, laid over the picture; site.css says what each looks like */
  const tints = FILM.map(f => { const i = document.createElement('i'); i.className = `t-${f.id}`; box.append(i); return i; });

  function draw() {
    scenes.innerHTML = SCENES.map((s, i) => `<li><button type="button" data-s="${i}"><b>${String(i + 1).padStart(2, '0')}</b> <span>${words.scene(s)}</span></button></li>`).join('');
    mark();
  }
  function mark() {
    scenes.querySelectorAll('button').forEach((b, i) => { b.style.removeProperty('--p'); if (i === FILM[now].s) b.setAttribute('aria-current', 'true'); else b.removeAttribute('aria-current'); });
    tints.forEach((t, i) => t.classList.toggle('on', i === now)); box.dataset.now = FILM[now].id;
    line.textContent = words.line(FILM[now]); where.textContent = words.place(FILM[now]);
    play.classList.toggle('off', !want); play.setAttribute('aria-label', want ? words.pause() : words.play());
    run();
  }
  function run() {   // a label with two scenes fills once across both
    const v = decks[deck], t = on && v.duration ? Math.min(1, v.currentTime / (v.duration - FADE)) : 0, same = FILM.map((f, i) => i).filter(i => FILM[i].s === FILM[now].s);
    scenes.querySelector('[aria-current]')?.style.setProperty('--p', ((same.indexOf(now) + t) / same.length).toFixed(4));
  }
  function tick() {
    raf = 0; if (!on || !want || !seen) return;
    const v = decks[deck]; run();
    if (v.duration && !moving) {
      if (v.currentTime > v.duration * 0.3) load(1 - deck, (now + 1) % FILM.length);
      if (v.currentTime > v.duration - FADE - 0.1 || v.ended) show((now + 1) % FILM.length);
    }
    raf = requestAnimationFrame(tick);
  }
  const wake = () => { if (!raf) raf = requestAnimationFrame(tick); };
  function load(d, i) { if (loaded[d] === i) return; loaded[d] = i; decks[d].dataset.shot = FILM[i].id; decks[d].src = file(i, type); decks[d].load(); }

  function picture(i) {   // a still, faded in over whatever is showing
    const im = new Image(); im.className = 'next'; im.dataset.shot = FILM[i].id; im.alt = ''; im.src = file(i, 'webp');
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
  /* a label opens its first scene; pressed again, it moves on to the next one of the same kind */
  scenes.addEventListener('click', e => {
    const b = e.target.closest('button'); if (!b) return;
    const same = FILM.map((f, i) => i).filter(i => FILM[i].s === +b.dataset.s), next = same[(same.indexOf(now) + 1) % same.length];
    if (!(on && next === now)) show(next);
  });
  play.addEventListener('click', () => {
    want = !want;
    if (want) { if (on) { decks[deck].play(); mark(); wake(); } else show(now); } else { decks.forEach(v => v.pause()); mark(); }
  });
  new IntersectionObserver(e => { seen = e.at(-1).isIntersecting; if (!on || !want) return; if (seen) { decks[deck].play().catch(() => {}); wake(); } else decks.forEach(v => v.pause()); }).observe(box);
  wide.addEventListener('change', () => { loaded = [-1, -1]; if (on) { on = false; decks.forEach(v => v.classList.remove('on')); show(now); } });
  draw();
  if (want) { const go = () => show(0); document.readyState === 'complete' ? go() : addEventListener('load', go, { once: true }); }
  return { draw };
}
