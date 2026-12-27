/* A place opened up: its photograph grows out of the gallery to fill the left of the screen, a Sohrai border is painted
   round the whole of it, and the page beside it says when to go, how far it is and what to pair it with.
   It is a real dialog, so the keyboard, the Escape key and the Back button all work, and with motion off it simply opens. */
import { PHOTOS, PLACES, MONTHS } from './data.js';
import { brush } from './brush.js';

export function createTale({ gsap, box, still, tx, hi, pic, spot, credit, address, picked, onPick, shown, onOpen, onClose, onShut }) {
  const $ = s => box.querySelector(s), lens = $('.lens'), read = $('.read'), more = $('.more'), cr = $('.cr'), leaf = $('.leaf'), frame = brush(box);
  let i = 0, view = 0, line = null, over = false;
  const at = id => PLACES.findIndex(p => p.id === id), id = k => `#place-${PLACES[k].id}`, say = k => (hi() ? { ...PLACES[k], ...PLACES[k].hi } : PLACES[k]);
  const views = () => [PLACES[i].img, ...(PLACES[i].more || [])], next = d => { const all = shown(); return all[(all.indexOf(i) + d + all.length) % all.length]; };
  const inRun = (a, b, m) => (a <= b ? m >= a && m <= b : m >= a || m <= b);
  const photo = k => pic(k, '(max-width:1000px) 100vw, 60vw').replace('loading="lazy"', '');

  function drawView(k, turn) {
    view = k; const key = views()[k], old = lens.lastElementChild;
    lens.insertAdjacentHTML('beforeend', photo(key)); const now = lens.lastElementChild; cr.innerHTML = credit(key);
    more.innerHTML = views().length < 2 ? '' : views().map((v, n) => `<button type="button" data-view="${n}" aria-pressed="${n === k}" aria-label="${hi() ? PHOTOS[v].capHi : PHOTOS[v].cap}">${pic(v, '80px', true)}</button>`).join('');
    if (!old) return; const drop = () => { [...lens.children].forEach(e => e !== lens.lastElementChild && e.remove()); };
    if (!turn || still()) { drop(); return; }
    const go = () => gsap.fromTo(now, { clipPath: 'inset(0% 0% 100% 0%)' }, { clipPath: 'inset(0% 0% 0% 0%)', duration: 0.8, ease: 'power3.inOut', clearProps: 'clipPath', onComplete: drop });
    now.style.clipPath = 'inset(0 0 100% 0)'; now.decode ? now.decode().then(go, go) : go();   // the new picture is let down over the old one, like the warp on a loom
  }
  function drawText() {
    const raw = PLACES[i], p = say(i), n = next(1), M = MONTHS[hi() ? 'hi' : 'en'], first = m => [...new Intl.Segmenter(hi() ? 'hi' : 'en').segment(m)][0].segment;
    const bars = raw.when && (raw.when[0] <= raw.when[1] ? [[raw.when[0], raw.when[1]]] : [[1, raw.when[1]], [raw.when[0], 12]]);
    read.innerHTML = `<h2 id="h-tale" tabindex="-1">${p.n}</h2><p class="lede">${p.d}</p>
${p.tip ? `<section class="tip"><h3>${tx('hTip', 'Slow-life tip')}</h3><p>${p.tip}</p></section>` : ''}
${raw.when ? `<section><h3>${tx('hWhen', 'When to go')}</h3><p>${raw.when[hi() ? 3 : 2]}</p><div class="moons" aria-hidden="true">${M.map((m, k) => `<span${inRun(raw.when[0], raw.when[1], k + 1) ? ' class="good"' : ''}>${first(m)}</span>`).join('')}${bars.map(([a, b]) => `<i class="bar s" style="grid-column:${a}/${b + 1}"></i>`).join('')}</div></section>` : ''}
${raw.far ? `<section><h3>${tx('hHow', 'How far')}</h3><ul class="roads">${raw.far.map(([n, k, h]) => `<li><span>${tx('from', 'From {n}', { n: hi() ? h : n })}</span><span class="way" style="--w:${(14 + k / 240 * 86).toFixed(0)}%"><i></i></span><b>${k} ${tx('km', 'km')}</b></li>`).join('')}</ul></section>` : ''}
${raw.by ? `<section class="side"><h3>${tx('hBy', 'While you are there')}</h3><ul>${raw.by.map(r => spot(r, raw.n)).join('')}</ul></section>` : ''}
${raw.pair ? `<section><h3>${tx('hPair', 'Pair it with')}</h3><p class="mates">${raw.pair.map(at).map(k => `<button type="button" data-go="${k}">${pic(PLACES[k].img, '150px', true)}<span>${say(k).n}</span></button>`).join('')}</p></section>` : ''}
<p class="acts"><button class="btn" type="button" data-pick></button><a href="https://www.google.com/maps/search/?api=1&amp;query=${encodeURIComponent(raw.n + ', Jharkhand')}" target="_blank" rel="noopener">${tx('gmaps', 'Open in Google Maps')}</a></p>
${n === i ? '' : `<p class="turn"><button type="button" data-go="${n}">${tx('nextP', 'Next place: {n}', { n: say(n).n })}</button></p>`}`;
    drawPick();
  }
  function drawPick() { const b = $('[data-pick]'), is = picked(PLACES[i].id); b.setAttribute('aria-pressed', is); b.textContent = is ? tx('inTrail', 'In my trail') : tx('toTrail', 'Add to my trail'); }

  /* the picture in the gallery that this one grows from, if it can be seen */
  const from = () => { const e = document.querySelector(`#place-${PLACES[i].id} .shot > :is(img, .pc)`), r = e?.getBoundingClientRect(); return r && r.width && r.bottom > 40 && r.top < innerHeight - 40 && r.right > 20 && r.left < innerWidth - 20 ? { e, r } : null; };
  const boxOf = r => ({ left: r.left, top: r.top, width: r.width, height: r.height });
  const paper = o => `rgba(245,221,184,${o})`;
  const settle = () => { gsap.set(lens, { clearProps: 'all' }); gsap.set([read, more, cr, box, $('form')], { clearProps: 'opacity,clipPath,backgroundColor,visibility' }); };

  function open(k, push = true) {
    line?.progress(1).kill(); i = k; lens.innerHTML = ''; over = false; drawView(0); drawText();
    if (!box.open) box.showModal(); leaf.scrollTop = read.scrollTop = 0; onOpen(i);
    if (push) address('pushState', id(i)); $('h2').focus({ preventScroll: true });
    if (still()) { frame(1); return; }
    const f = from(), end = lens.getBoundingClientRect();
    if (f) { if (f.e.currentSrc) lens.style.backgroundImage = `url("${f.e.currentSrc}")`; lens.style.backgroundPosition = PHOTOS[PLACES[i].img].pos || '50% 50%'; f.e.style.visibility = 'hidden'; }   // the small copy is already loaded, so the picture never blinks
    const p = { v: 0 }; frame(0);
    line = gsap.timeline({ onComplete() { settle(); if (f) f.e.style.visibility = ''; } })
      .fromTo(box, { backgroundColor: paper(0) }, { backgroundColor: paper(1), duration: 0.6, ease: 'none' }, 0.1)
      .fromTo(lens, f ? { position: 'fixed', ...boxOf(f.r) } : { position: 'fixed', ...boxOf(end), opacity: 0 }, { ...boxOf(end), opacity: 1, duration: 0.95, ease: 'power3.inOut' }, 0)
      .fromTo(read, { clipPath: 'inset(0% 0% 0% 100%)' }, { clipPath: 'inset(0% 0% 0% 0%)', duration: 0.8, ease: 'power3.inOut' }, 0.3)
      .fromTo([more, cr, $('form')], { opacity: 0 }, { opacity: 1, duration: 0.4, ease: 'none' }, 0.95)
      .to(p, { v: 1, duration: 1.5, ease: 'power1.inOut', onUpdate: () => frame(p.v) }, 0.35);
  }
  /* on to another place without leaving */
  function go(k) {
    line?.progress(1).kill(); i = k; drawView(0, true); drawText(); address('replaceState', id(i)); leaf.scrollTop = read.scrollTop = 0; $('h2').focus({ preventScroll: true });
    if (!still()) gsap.fromTo(read.children, { opacity: 0 }, { opacity: 1, duration: 0.5, stagger: 0.05, ease: 'none', clearProps: 'opacity' });
  }
  function shut(push = true) {
    if (!box.open || over) return; over = true; line?.progress(1).kill(); const back = onClose(i) || '#places'; if (push) address('replaceState', back);
    const done = () => { settle(); frame(1); lens.innerHTML = ''; lens.style.backgroundImage = ''; box.close(); onShut(i); };
    const f = from(); if (still()) { done(); return; }
    const p = { v: 1 }, a = lens.getBoundingClientRect(); if (f) f.e.style.visibility = 'hidden';
    line = gsap.timeline({ onComplete() { if (f) f.e.style.visibility = ''; done(); } })
      .to(p, { v: 0, duration: 0.55, ease: 'power1.in', onUpdate: () => frame(p.v) }, 0)
      .to([more, cr, $('form')], { opacity: 0, duration: 0.2 }, 0)
      .fromTo(read, { clipPath: 'inset(0% 0% 0% 0%)' }, { clipPath: 'inset(0% 0% 0% 100%)', duration: 0.6, ease: 'power3.inOut' }, 0)
      .fromTo(box, { backgroundColor: paper(1) }, { backgroundColor: paper(0), duration: 0.5, ease: 'none' }, 0.3)
      .fromTo(lens, { position: 'fixed', ...boxOf(a) }, f ? { ...boxOf(f.r), duration: 0.8, ease: 'power3.inOut' } : { opacity: 0, duration: 0.4 }, 0.12);
  }

  box.addEventListener('cancel', e => { e.preventDefault(); shut(); });
  box.addEventListener('submit', e => { e.preventDefault(); shut(); });
  box.addEventListener('close', () => { if (!over) { onClose(i); over = true; } });
  box.addEventListener('keydown', e => { if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') { const to = next(e.key === 'ArrowRight' ? 1 : -1); e.preventDefault(); if (to !== i) go(to); } });
  box.addEventListener('click', e => {
    const b = e.target.closest('button'); if (!b) return;
    if ('go' in b.dataset) go(+b.dataset.go);
    else if ('view' in b.dataset) { const n = +b.dataset.view; if (n !== view) { drawView(n, true); more.children[n].focus({ preventScroll: true }); } }
    else if ('pick' in b.dataset) { onPick(PLACES[i].id); drawPick(); }
  });
  /* on a wide screen only the page scrolls, so a wheel turned over the photograph turns the page too */
  $('.view').addEventListener('wheel', e => { if (!e.ctrlKey && getComputedStyle(leaf).overflowY !== 'auto') read.scrollBy(0, e.deltaY * (e.deltaMode ? 32 : 1)); }, { passive: true });
  addEventListener('popstate', () => { const k = at(location.hash.replace('#place-', '')); if (k >= 0 && location.hash.startsWith('#place-')) box.open ? go(k) : open(k, false); else shut(false); });
  return { open, shut };
}
