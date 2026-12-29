import { PHOTOS, PLACES, WINDOWS, TRAILS, MORE, TOWN, DAK, YEAR, FAR, KINDS, MONTHS, LICENCES } from './data.js';
import { stamp, postmark, postcard } from './post.js';
import { createFilm } from './film.js';
import { thread } from './beads.js';
import { brush } from './brush.js';
import { createTale } from './tale.js';

const { gsap, ScrollTrigger, Lenis } = window;
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const address = (how, u) => { try { history[how](null, '', u); } catch { /* some embedded frames refuse */ } };
const store = { get: k => { try { return localStorage.getItem(k); } catch { return null; } }, set: (k, v) => { try { localStorage.setItem(k, v); } catch { /* private mode */ } } };
const calm = matchMedia('(prefers-reduced-motion: reduce)');
gsap.registerPlugin(ScrollTrigger);

/* ------------------------------------------------------------ language */
let lang = 'en', HI = null;
const hi = () => lang === 'hi';
const tx = (key, en, fill = {}) => ((hi() && HI[key]) || en).replace(/\{(\w)\}/g, (_, k) => fill[k] ?? '');
const EN = new Map(), title = document.title;
const keep = (el, key, now) => { const k = el.dataset[key]; if (!EN.has(el)) EN.set(el, {}); const o = EN.get(el); if (!(key in o)) o[key] = now; return (hi() && HI[k]) || o[key]; };

async function setLang(next, save) {
  if (next === 'hi' && !HI) HI = (await import('./hi.js')).default;
  lang = next; document.documentElement.lang = next;
  document.title = hi() ? HI.title : title;
  $$('[data-t]').forEach(e => { e.innerHTML = keep(e, 't', e.innerHTML); });
  $$('[data-ta]').forEach(e => e.setAttribute('aria-label', keep(e, 'ta', e.getAttribute('aria-label'))));
  $$('[data-talt]').forEach(e => { e.alt = keep(e, 'talt', e.alt); });
  $$('.bead').forEach(b => b.redraw?.());
  $$('[data-lang]').forEach(b => { b.innerHTML = hi() ? '<span lang="en">English</span>' : '<span lang="hi" class="ds">हिन्दी</span>'; });
  drawShots(); drawPlaces(); drawDak(); drawTrails(); drawYear(); drawFar(); drawFinder(); film?.draw();
  if (save) { store.set('lang', next); const u = new URL(location); next === 'hi' ? u.searchParams.set('lang', 'hi') : u.searchParams.delete('lang'); address('replaceState', u); }
  ScrollTrigger.refresh();
}
/* ------------------------------------------------------------ the film */
let film = null;
const quiet = calm.matches || !!navigator.connection?.saveData;
film = createFilm({
  box: $('#film'), scenes: $('#scenes'), line: $('.yes'), where: $('#where'), play: $('#play'), still: quiet,
  words: { line: f => (f.y ? (hi() ? f.yhi : f.y) : tx('yes', 'Yes, this is Jharkhand')), place: f => (hi() ? f.hi : f.n), scene: s => (hi() ? s[1] : s[0]), pause: () => tx('pause', 'Pause the film'), play: () => tx('play', 'Play the film') },
});
$$('[data-lang]').forEach(b => b.addEventListener('click', () => { sheet.open && sheet.close(); setLang(hi() ? 'en' : 'hi', true); }));

/* ------------------------------------------------------------ places */
const by = (who, lic, src) => `<a href="${/^https?:/.test(src) ? src : 'https://commons.wikimedia.org/wiki/File:' + encodeURIComponent(src.replace(/ /g, '_'))}">${who}</a>, <a href="${LICENCES[lic][1]}">${LICENCES[lic][0]}</a>`;
/* one picture and its credit, from PHOTOS. sizes tells the browser how wide it will be shown. */
const pic = (k, sizes = '(max-width:720px) 80vw, 33vw', bare) => { const p = PHOTOS[k], f = `img/${p.file || k}`, alt = bare ? '' : hi() ? p.altHi : p.alt; if (p.card) return postcard({ ...p.card, ...(hi() ? p.card.hi : {}) }, alt); return `<img src="${f}.webp"${p.w > 900 ? ` srcset="${f}-720.webp ${k === 'boats' ? 900 : 720}w, ${f}.webp ${p.w}w" sizes="${sizes}"` : ''} width="${p.w}" height="${p.h}" alt="${alt}" loading="lazy" style="object-position:${p.pos || '50% 50%'}">`; };
const credit = (k, short) => { const p = PHOTOS[k]; if (p.card) return hi() ? `${p.capHi}।` : `${p.cap}.`; if (p.from) return hi() ? `${p.capHi}। ${p.fromHi} <a href="${p.src}">${p.byHi}</a>` : `${p.cap}. ${p.from} <a href="${p.src}">${p.by}</a>`; return `${short ? '' : `${hi() ? p.capHi + '।' : p.cap + '.'} `}${tx('photo', 'Photo')}: ${by(p.by, p.lic, p.src)}`; };
/* the single pictures in index.html: <div data-pic="key"> with a <p class="cr"> somewhere after it */
function drawShots() { $$('[data-pic]').forEach(e => { e.innerHTML = pic(e.dataset.pic, e.dataset.pic === 'boats' ? '100vw' : '(max-width:1000px) 92vw, 50vw'); let c = e; while (!c.nextElementSibling?.matches('.cr')) c = c.nextElementSibling || c.parentNode; c.nextElementSibling.innerHTML = credit(e.dataset.pic); }); }

const spots = $('#spots'), kinds = $('#kinds'), found = $('#found'), extra = $('#extra');
let open = 0, kind = '';
const kindOf = k => { const x = KINDS.find(y => y[0] === k); return hi() ? x[2] : x[1]; };
const P = i => (hi() ? { ...PLACES[i], ...PLACES[i].hi } : PLACES[i]);

/* one small spot without a photograph: its name, a line about it and a link to the map */
const spot = ([n, d, hn, hd], near = '', h = 'h4') => `<li><${h}>${hi() ? hn : n}</${h}><p>${hi() ? hd : d} <a href="https://www.google.com/maps/search/?api=1&amp;query=${encodeURIComponent([n, near, 'Jharkhand'].filter(Boolean).join(', '))}" target="_blank" rel="noopener" aria-label="${tx('mapA', '{n} on Google Maps', { n: hi() ? hn : n })}">${tx('map', 'Map')}</a></p></li>`;
function drawPlaces() {
  kinds.innerHTML = [['', 'All places', HI?.all], ...KINDS].map(([k, en, h]) => `<button type="button" data-k="${k}" aria-pressed="${k === kind}">${hi() ? h : en}</button>`).join('');
  spots.innerHTML = PLACES.map((raw, i) => {
    const p = P(i);
    return `<article class="spot" id="place-${raw.id}"><div class="shot">${pic(raw.img, '(max-width:720px) 82vw, (max-width:1000px) 60vw, 56vw')}<span class="tag${raw.k[0] === 'must' ? ' must' : ''}">${kindOf(raw.k[0])}</span></div><p class="cr">${credit(raw.img)}</p>
<h3>${p.n}</h3><p>${p.d}</p><p class="gm"><a href="#place-${raw.id}" aria-label="${tx('visitA', 'Plan a visit to {n}', { n: p.n })}">${tx('visit', 'Plan a visit')}</a></p></article>`;
  }).join('');
  extra.innerHTML = MORE.map(([n, , ...r]) => spot([n, ...r])).join('');
  $$('[data-town]').forEach(u => { const c = u.dataset.town; u.innerHTML = TOWN[c].map(r => spot(r, c, 'h5')).join(''); });
  $('#crw').innerHTML = `${tx('photos', 'Photos')}: ` + WINDOWS.map(([n, who, lic, file, h]) => `${hi() ? h : n}, ${by(who, lic, file)}`).join('; ');
  showPlaces();
}
/* rows of two and three in turn, each row one height. In a pair the taller photograph takes the narrow side.
   The chosen place wears the painted frame. */
function showPlaces() {
  const all = $$('.spot', spots), on = [];
  all.forEach((s, i) => { s.hidden = !!kind && !PLACES[i].k.includes(kind); s.classList.toggle('on', i === open); $('.shot', s).classList.toggle('kf', i === open); if (!s.hidden) on.push(i); });
  dress($('.shot', all[open]));
  let left = on.slice(), two = on.length !== 3, wide = true;
  while (left.length) {
    const n = left.length === 1 || left.length === 2 || left.length === 4 ? Math.min(2, left.length) : left.length === 3 ? 3 : two ? 2 : 3, row = left.splice(0, n); two = n === 3;
    const tall = row.map(i => PHOTOS[PLACES[i].img]).map(p => p.h > p.w), first = tall[0] !== tall[1] ? !tall[0] : wide;
    row.forEach((i, k) => { all[i].dataset.w = n === 3 ? 4 : n === 1 ? 12 : (k === 0) === first ? 7 : 5; }); if (n === 2) wide = !first;
  }
  [...extra.children].forEach((li, i) => { li.hidden = !!kind && !MORE[i][1].split(' ').includes(kind); }); extra.parentNode.hidden = [...extra.children].every(li => li.hidden); extra.scrollLeft = 0;
  $$('button', kinds).forEach(b => b.setAttribute('aria-pressed', b.dataset.k === kind));
}
/* the frame is painted on when the gallery is first reached, and again whenever it moves to another place */
let worn = null, reached = true;
function dress(el) {
  const name = PLACES[open].id; if (calm.matches || !reached) { if (!reached) brush(el)(0); return; } if (worn === name) return; worn = name;
  $$('.wet', spots).forEach(e => brush(e)(1)); paintFrame(el, 1.3);
}
function paintFrame(el, seconds, delay = 0) { const set = brush(el), p = { v: 0 }; set(0); return gsap.to(p, { v: 1, duration: seconds, delay, ease: 'power1.inOut', onUpdate: () => set(p.v) }); }
function setKind(k) { kind = k; if (k && !PLACES[open].k.includes(k)) open = PLACES.findIndex(p => p.k.includes(k)); showPlaces(); spots.scrollLeft = 0; }
kinds.addEventListener('click', e => { const b = e.target.closest('button'); if (b) { setKind(b.dataset.k); found.textContent = ''; pickMonth(0); ScrollTrigger.refresh(); } });

/* ------------------------------------------------------------ trip finder */
const see = $('#f1'), when = $('#f2');
let month = new Date().getMonth() + 1;
function drawFinder() {
  const a = see.value || 'falls';
  see.innerHTML = KINDS.map(([k, en, h, say, sayHi]) => `<option value="${k}">${hi() ? sayHi || h : say || en.toLowerCase()}</option>`).join(''); see.value = a;
  when.innerHTML = MONTHS[lang].map((m, i) => `<option value="${i + 1}">${m}</option>`).join(''); when.value = month;
  if (found.textContent) answer();
}
const runs = (a, b, m) => (a <= b ? m >= a && m <= b : m >= a || m <= b);
function answer() {
  const m = MONTHS[lang][month - 1], falls = see.value === 'falls', good = falls ? runs(7, 9, month) : runs(10, 3, month);
  const lines = falls
    ? ['Good timing. Dassam Falls is fullest from July to September, and {m} lands right in it.', 'Expect gentler falls in {m}. Dassam is at its fullest from July to September.']
    : ['{m} is shawl weather. The cool season runs from October to March.', '{m} is outside the cool season, which runs from October to March. Netarhat stays cool all year, though.'];
  const key = falls ? ['fallsIn', 'fallsOut'] : ['coolIn', 'coolOut'];
  const f = YEAR.filter(y => y[4] === 'f' && runs(y[2], y[3], month)).map(y => (hi() ? y[5] : y[0]));
  found.textContent = tx(key[+!good], lines[+!good], { m }) + (f.length ? ' ' + tx('fests', 'It is festival time too: {f}.', { f: f.join(', ') }) : '');
}
function pickMonth(m) { $$('#cal .m').forEach((e, i) => e.classList.toggle('pick', i + 1 === m)); }
when.addEventListener('change', () => { month = +when.value; });
$('#find').addEventListener('submit', e => { e.preventDefault(); month = +when.value; setKind(see.value); answer(); pickMonth(month); ScrollTrigger.refresh(); goTo($('#places')); });

/* a place opened up */
const seen = () => $$('.spot', spots).flatMap((s, i) => (s.hidden ? [] : [i]));
let door = null;   // a link elsewhere on the page that opened a place: { a, i }
const tale = createTale({
  gsap, box: $('#tale'), still: () => calm.matches, tx, hi, pic, spot, credit, address, shown: seen, picked: id => picks.includes(id), onPick: pickPlace,
  onOpen: () => lenis?.stop(),
  onClose: i => {   // the gallery is left standing at the place you were reading about
    wakeScroll(); top.classList.remove('away'); if (door?.i === i) return location.pathname + location.search; door = null; const s = $$('.spot', spots)[i]; if (i !== open) { open = i; worn = PLACES[i].id; showPlaces(); }
    if (phone.matches) spots.scrollLeft = s.offsetLeft - spots.offsetLeft - parseFloat(getComputedStyle(spots).paddingLeft);
    const r = $('.shot', s).getBoundingClientRect(); if (r.top < 60 || r.bottom > innerHeight + r.height * 0.4) { const y = scrollY + r.top - 96; lenis ? lenis.scrollTo(y, { immediate: true, force: true }) : scrollTo(0, y); }
  },
  onShut: i => { (door ? door.a : $('.gm a', $$('.spot', spots)[i])).focus({ preventScroll: true }); door = null; },
});
spots.addEventListener('click', e => { const a = e.target.closest('.shot, h3, .gm a'); if (!a || e.metaKey || e.ctrlKey) return; e.preventDefault(); e.stopPropagation(); tale.open($$('.spot', spots).indexOf(a.closest('.spot'))); });

/* the cave opens Isko where you stand, and closing it brings you back to the cave */
$('#cave').addEventListener('click', e => { const a = e.target.closest('.gm a'); if (!a || e.metaKey || e.ctrlKey) return; e.preventDefault(); e.stopPropagation(); door = { a, i: PLACES.findIndex(p => p.id === a.hash.slice(7)) }; tale.open(door.i); });

/* the city links go straight to the right photograph and give it the frame */
$('#cities').addEventListener('click', e => {
  const a = e.target.closest('[data-place]'); if (!a) return;
  e.preventDefault(); e.stopPropagation(); open = PLACES.findIndex(p => p.id === a.dataset.place); setKind(''); found.textContent = ''; pickMonth(0); ScrollTrigger.refresh();
  const s = $$('.spot', spots)[open], h = $('h3', s); address('pushState', '#places');
  if (phone.matches) spots.scrollLeft = s.offsetLeft - spots.offsetLeft - parseFloat(getComputedStyle(spots).paddingLeft);
  goTo(phone.matches ? spots : s, () => {}); h.setAttribute('tabindex', '-1'); h.focus({ preventScroll: true });
});
function drawDak() {
  $('#dak').innerHTML = DAK.map(([k, n, h], i) => `<figure><div class="kf${i ? ' flank' : ''}">${pic(k, '(max-width:1000px) 50vw, 24vw')}</div><figcaption><b>${hi() ? h : n}</b><p class="cr">${credit(k)}</p></figcaption></figure>`).join('');
}

/* ------------------------------------------------------------ travel passes */
const trailsEl = $('#trails'), mine = $('#mine'), kept = $('#kept');
let pass = 0, saved = (store.get('trails') || '').split(',').filter(x => x !== '' && TRAILS[x]).map(Number);
let picks = (store.get('places') || '').split(',').filter(id => PLACES.some(p => p.id === id));   // single places, added from their stories
function pickPlace(id) { picks = picks.includes(id) ? picks.filter(x => x !== id) : [...picks, id]; store.set('places', picks.join(',')); showTrails(); if (!saved.length && !picks.length && kept.open) kept.close(); }
const T = i => { const t = TRAILS[i], h = hi(); return { n: h ? t.hi : t.n, days: tx('days', '{n} days', { n: t.days }), s: t.s.map(s => ({ n: h ? s[5] : s[0], d: h ? s[6] : s[1], pic: s[2], say: h ? s[7] : s[3], motif: s[4] })) }; };
const mapsLink = i => { const s = TRAILS[i].s.map(x => `${x[0]}, Jharkhand`); return 'https://www.google.com/maps/dir/?' + new URLSearchParams({ api: 1, origin: s[0], destination: s.at(-1), waypoints: s.slice(1, -1).join('|'), travelmode: 'driving' }); };
const doing = i => `<p class="do"><a href="${mapsLink(i).replace(/&/g, '&amp;')}" target="_blank" rel="noopener">${tx('gmaps', 'Open in Google Maps')}</a><button type="button" data-copy="${i}">${tx('copy', 'Copy this trail')}</button>`;
function drawTrails() {
  trailsEl.innerHTML = TRAILS.map((_, i) => {
    const t = T(i);
    return `<li class="trail" data-i="${i}"><div class="pass"><button class="fold" type="button" aria-controls="out${i}"><svg viewBox="0 0 26 26" aria-hidden="true"><path/></svg><b>${t.n}</b><span class="via">${t.s.map(s => s.n).join(', ')}</span><span class="days">${t.days}</span></button><button class="save" type="button" data-save="${i}"></button></div>
<div class="out" id="out${i}"><div><ol class="cards" style="--n:${t.s.length}">${t.s.map((s, k) => `<li><article class="card"><div class="face${s.pic ? '' : ' back'}">${s.pic ? pic(s.pic, '372px') : `<p>${s.say}</p>${stamp(s.motif)}${postmark(s.n, `${i}${k}`)}`}</div><div class="say"><h3>${s.n}</h3><p>${s.d}</p>${s.pic ? `<p class="cr">${credit(s.pic, true)}</p>` : ''}</div></article></li>`).join('')}</ol>${doing(i)}</p></div></div></li>`;
  }).join('');
  showTrails();
}
const SHUT = 'M5 5h16v16H5zM5 5h16v16H5z', OPEN = 'M3 7l10-3v16L3 23zM13 4l10 3v16l-10-3z';
function showTrails() {
  $$('.trail', trailsEl).forEach((li, i) => {
    const on = i === pass; li.classList.toggle('on', on); $('.fold', li).setAttribute('aria-expanded', on); $('.fold path', li).setAttribute('d', on ? OPEN : SHUT);
    const b = $('.save', li), is = saved.includes(i); b.setAttribute('aria-pressed', is); b.textContent = is ? tx('savedT', 'Saved') : tx('save', 'Save trail');
  });
  const all = saved.length + picks.length, stops = picks.map(id => PLACES.findIndex(p => p.id === id)), names = stops.map(i => `${PLACES[i].n}, Jharkhand`);
  mine.hidden = !all; mine.innerHTML = `${tx('hKept', 'My Johar trail')} (${all})`; mine.redraw?.();
  const route = 'https://www.google.com/maps/' + (names.length > 1 ? 'dir/?' + new URLSearchParams({ api: 1, origin: names[0], destination: names.at(-1), waypoints: names.slice(1, -1).join('|'), travelmode: 'driving' }) : 'search/?' + new URLSearchParams({ api: 1, query: names[0] || '' }));
  $('#keptList').innerHTML = (stops.length ? `<li><h3>${tx('hPicks', 'Places I picked')}</h3><ul class="own">${stops.map(i => `<li>${P(i).n}<button type="button" data-unpick="${PLACES[i].id}" aria-label="${tx('dropA', 'Remove {n}', { n: P(i).n })}">${tx('drop', 'Remove')}</button></li>`).join('')}</ul><p class="do"><a href="${route.replace(/&/g, '&amp;')}" target="_blank" rel="noopener">${tx('gmaps', 'Open in Google Maps')}</a></p></li>` : '') + saved.map(i => { const t = T(i); return `<li><h3>${t.n}</h3><p>${t.s.map(s => s.n).join(', ')}. ${t.days}.</p>${doing(i)}<button type="button" data-save="${i}">${tx('drop', 'Remove')}</button></p></li>`; }).join('');
}
function keep_(i) {
  saved = saved.includes(i) ? saved.filter(x => x !== i) : [...saved, i].sort(); store.set('trails', saved.join(',')); showTrails();
  if (!saved.length && !picks.length && kept.open) kept.close();
}
document.addEventListener('click', async e => {
  const s = e.target.closest('[data-save]'), u = e.target.closest('[data-unpick]'), b = e.target.closest('[data-copy]');
  if (s) { const inside = kept.contains(s); $('#top').classList.remove('away'); keep_(+s.dataset.save); if (inside && kept.open) $('.btn', kept).focus(); }
  if (u) { pickPlace(u.dataset.unpick); if (kept.open) $('.btn', kept).focus(); }
  if (!b) return;
  const i = +b.dataset.copy, t = T(i), text = `${t.n}, ${t.days}\n` + t.s.map((x, k) => `${k + 1}. ${x.n}: ${x.d}`).join('\n') + `\n${mapsLink(i)}`;
  let ok = true; try { await navigator.clipboard.writeText(text); } catch { ok = false; }
  b.textContent = ok ? tx('copied', 'Trail copied') : tx('copyFail', 'Could not copy, try again');
  setTimeout(() => { b.textContent = tx('copy', 'Copy this trail'); }, 2400);
});
trailsEl.addEventListener('click', e => {
  const b = e.target.closest('.fold'); if (!b) return; trailsEl.classList.remove('shut');
  const i = +b.closest('.trail').dataset.i; pass = i === pass ? -1 : i; showTrails(); setTimeout(() => ScrollTrigger.refresh(), 760);
});
mine.addEventListener('click', () => { kept.showModal(); lenis?.stop(); });
kept.addEventListener('close', () => { if (lenis?.isStopped) lenis.start(); });
kept.addEventListener('click', e => { if (e.target === kept) kept.close(); });

/* ------------------------------------------------------------ calendar and distances */
const phone = matchMedia('(max-width:720px)');
function drawYear() {
  const M = MONTHS[lang], o = phone.matches ? 1 : 2, first = m => [...new Intl.Segmenter(lang).segment(m)][0].segment;
  const short = (m, i) => (phone.matches ? first(m) : hi() ? HI_SHORT[i] : m.slice(0, 3));
  $('#cal').innerHTML = M.map((m, i) => `<span class="m" style="grid-column:${i + o}"><span aria-hidden="true">${short(m, i)}</span></span>`).join('')
    + YEAR.map(([n, t, a, b, k, hn, ht]) => {
      const seg = (x, y) => `<span class="bar ${k}" style="grid-column:${x - 1 + o}/${y + o}"></span>`;
      return `<div class="rule"></div><div class="n"><b>${hi() ? hn : n}</b><small>${hi() ? `${ht}। ${M[a - 1]} से ${M[b - 1]}।` : `${t}. ${M[a - 1]} to ${M[b - 1]}.`}</small></div>${a <= b ? seg(a, b) : seg(1, b) + seg(a, 12)}`;
    }).join('');
}
const HI_SHORT = 'जन फ़र मार्च अप्रै मई जून जुला अग सितं अक्टू नवं दिसं'.split(' ');
phone.addEventListener('change', drawYear);
function drawFar() { $('#rows').innerHTML = FAR.map(([n, k, h]) => `<li><b>${hi() ? h : n}</b><span class="way" style="--w:${(k / 240 * 82).toFixed(1)}%"><i></i><em>${k} ${tx('km', 'km')}</em></span></li>`).join(''); }

/* ------------------------------------------------------------ menu, header, moving about */
const sheet = $('#sheet'), top = $('#top'), menuBtn = $('#menuBtn');
menuBtn.addEventListener('click', () => { sheet.showModal(); lenis?.stop(); });
thread($$('.bead'), gsap, calm.matches);
/* the bead for the part of the page in view turns green */
const parts = new Map($$('.top nav a[href^="#"]').map(a => [$(a.getAttribute('href')), a]));
const inView = new IntersectionObserver(es => es.forEach(e => { const a = parts.get(e.target); if (e.isIntersecting) a.setAttribute('aria-current', 'true'); else a.removeAttribute('aria-current'); }), { rootMargin: '-45% 0px -54% 0px' });
parts.forEach((_, s) => inView.observe(s));
sheet.addEventListener('close', wakeScroll);

let lenis = null;
function wakeScroll() { if (lenis?.isStopped) lenis.start(); }   // only if stopped, because starting again would cancel a scroll in progress
function goTo(to, done) {
  const y = typeof to === 'number' ? to : to.getBoundingClientRect().top + scrollY - (to.id === 'places' || to.id === 'far' ? 40 : to === spots || to.matches('.spot') ? 84 : 0);
  if (!lenis) { scrollTo({ top: y, behavior: 'auto' }); done?.(); return; }
  lenis.resize();   // the page may have grown since the scroller last measured it, and it will not go past the height it knows
  // a long way off: hop close first, so the page does not race past in a blur
  const far = y - scrollY; if (Math.abs(far) > innerHeight * 5) lenis.scrollTo(y - Math.sign(far) * innerHeight * 1.6, { immediate: true, force: true });
  lenis.scrollTo(y, { duration: 1.5, force: true, onComplete: () => done?.() });
}
document.addEventListener('click', e => {
  const a = e.target.closest('a[href^="#"]'); if (!a) return;
  const to = $(a.getAttribute('href')); if (!to) return;
  e.preventDefault(); if (sheet.open) { sheet.close(); wakeScroll(); }
  address('pushState', a.getAttribute('href'));
  if (to.id === 'find') { goTo($('#places'), () => see.focus({ preventScroll: true })); return; }
  goTo(to.id === 'main' ? 0 : to);
  const h = $('h2,h1', to); (to.id === 'main' ? to : h)?.setAttribute('tabindex', '-1'); (to.id === 'main' ? to : h)?.focus({ preventScroll: true });
});
let lastY = scrollY;
function header() {
  const y = scrollY, d = y - lastY; if (Math.abs(d) < 4 && y > 80) return; lastY = y;
  top.classList.toggle('stuck', y > 80); top.classList.toggle('away', y > 80 && d > 0);
}
addEventListener('scroll', header, { passive: true });

/* ------------------------------------------------------------ motion */
const small = matchMedia('(max-width:720px)').matches;

let wall = null, wallAt = 0, STAGES = [];

/* a woven band: cut it into picks and pass each one across in turn. The pick stays where it is and its window slides over it, so nothing is drawn twice */
function weave(el) {
  const n = +el.dataset.weave; el.classList.add('woven'); el.style.setProperty('--n', n);
  el.innerHTML = Array.from({ length: n }, (_, i) => `<i style="--i:${i}"><b></b></i>`).join('');
  const l = gsap.timeline(); $$('i', el).forEach((p, i) => [[p, i % 2 ? 100 : -100], [p.firstChild, i % 2 ? -100 : 100]].forEach(([e, x]) => l.fromTo(e, { xPercent: x }, { xPercent: 0, duration: 1, ease: 'power1.inOut' }, i * 0.45)));
  if (el.getBoundingClientRect().top < innerHeight && scrollY < 10) { l.duration(1.8).delay(0.5); return () => unweave(el); }   // already on screen: weave it now
  ScrollTrigger.create({ animation: l, trigger: el, start: 'top 98%', end: 'bottom 62%', scrub: 0.4 });
  return () => unweave(el);
}
const unweave = el => { el.classList.remove('woven'); el.innerHTML = ''; };

/* The three dialogs carry data-lenis-prevent in index.html. Without it a stopped Lenis cancels every swipe and wheel inside them too. */
function startLenis() {
  lenis = new Lenis({ lerp: 0.12, autoRaf: false });
  lenis.on('scroll', ScrollTrigger.update);
  const tick = t => lenis.raf(t * 1000); gsap.ticker.add(tick); gsap.ticker.lagSmoothing(0);
  return () => { gsap.ticker.remove(tick); lenis.destroy(); lenis = null; };
}

/* words first, so the motion below has something to move */
const asked = new URLSearchParams(location.search).get('lang'), want = asked || store.get('lang') || 'en'; if (asked) store.set('lang', asked);   // a shared Hindi link stays Hindi on the next page
await setLang(want === 'hi' ? 'hi' : 'en', false);

const mm = gsap.matchMedia();
mm.add({ move: '(prefers-reduced-motion: no-preference)', tall: '(min-height: 560px)' }, ({ conditions: { move, tall } }) => {
  const undo = [];
  if (!move) return;
  undo.push(startLenis());

  /* leaving the film: the hills stay behind while the lettering goes ahead */
  gsap.timeline({ scrollTrigger: { trigger: '#hero', start: 'top top', end: 'bottom top', scrub: true } })
    .to('.film', { y: () => $('#hero').offsetHeight * 0.22, ease: 'none' }, 0).to('.title', { yPercent: -16, ease: 'none' }, 0);

  /* the ground changes colour through the page, as the light does through the day */
  const G = $$('[data-g]').map(e => ({ e, c: gsap.utils.splitColor(e.dataset.g) })); let tops = []; const mists = $$('.haze');   // the banks of mist are made of the same colour as the ground
  const paint = () => {
    const low = scrollY + innerHeight, band = innerHeight * 0.45; let i = 0; while (i < G.length - 1 && low > tops[i + 1] - band) i++;
    const t = i ? clamp((low - tops[i] + band) / band) : 1, a = G[Math.max(0, i - 1)].c, b = G[i].c;
    const lift = a.join() === b.join() ? 0 : 40 * t * (1 - t);   // brighter half way, so two pale colours never meet in grey
    const now = `rgb(${b.map((v, k) => Math.min(255, Math.round(a[k] + (v - a[k]) * t + lift)))})`;
    document.body.style.backgroundColor = now; mists.forEach(m => m.style.setProperty('--g', now));
  };
  const measure = () => { tops = G.map(g => g.e.getBoundingClientRect().top + scrollY); paint(); };
  const st0 = ScrollTrigger.create({ start: 0, end: 'max', onUpdate: paint, onRefresh: measure }); undo.push(() => { st0.kill(); document.body.style.backgroundColor = ''; mists.forEach(m => m.style.removeProperty('--g')); });

  $$('[data-weave]').forEach(e => undo.push(weave(e)));

  /* the photo windows open in the sentence */
  gsap.from('.big img', { clipPath: 'inset(0% 50% 0% 50% round 40px)', duration: 1, stagger: 0.22, ease: 'power3.inOut', scrollTrigger: { trigger: '.big', start: 'top 78%', once: true } });

  /* the postcards are dropped on the page, and the first pass falls open when you reach it */
  gsap.from('.dak figure', { y: -70, rotation: i => (i ? 16 : -14), autoAlpha: 0, duration: 0.8, stagger: 0.18, ease: 'back.out(1.3)', clearProps: 'all', scrollTrigger: { trigger: '.dak', start: 'top 80%', once: true } });
  const dak = $$('.dak .kf'); dak.forEach(e => brush(e)(0)); undo.push(() => dak.forEach(e => brush(e)(1)));
  ScrollTrigger.create({ trigger: '.dak', start: 'top 80%', once: true, onEnter: () => dak.forEach((e, i) => paintFrame(e, 1.5, 0.45 + i * 0.25)) });

  /* the frames round the single photographs follow your scrolling, as the shawl does */
  $$('.kf[data-pic]').forEach(e => {
    const set = brush(e), p = { v: 0 }; set(0); undo.push(() => set(1));
    gsap.to(p, { v: 1, ease: 'none', onUpdate: () => set(p.v), scrollTrigger: { trigger: e, start: 'top 90%', end: 'top 38%', scrub: 0.5 } });
  });
  trailsEl.classList.add('shut'); const fall = () => trailsEl.classList.remove('shut'); undo.push(fall);
  ScrollTrigger.create({ trigger: trailsEl, start: 'top 62%', once: true, onEnter: fall });

  /* Saranda: scrolling lifts the camera over the first ridge */
  if (tall && !quiet) {
    const S = $('#saranda'); let climb = null, p = 0, gone = false;
    S.classList.add('go');
    const st = ScrollTrigger.create({ trigger: '#saranda .track', start: 'top top', end: 'bottom bottom', onUpdate: s => { p = clamp(s.progress / 0.86); climb?.set(p); }, onRefresh: s => { p = clamp(s.progress / 0.86); climb?.set(p); } });
    const stopWatch = when2(S, async () => { const { createClimb } = await import('./climb.js'); if (gone) return; climb = createClimb({ box: S, far: $('#sarFar'), near: $('#sarNear'), first: () => S.classList.add('ready') }); climb.set(p); }, '60%');   // its pictures are heavy, so not before the reader has left the landing
    undo.push(() => { gone = true; stopWatch(); climb?.stop(); st.kill(); S.classList.remove('go', 'ready'); });
  }

  /* photographs drop like warp threads */
  reached = false; worn = null; brush($('.shot.kf', spots))(0); const reach = () => { reached = true; dress($('.spot.on .shot', spots)); }; undo.push(reach);
  ScrollTrigger.create({ trigger: spots, start: 'top 62%', once: true, onEnter: reach });
  gsap.from($$('.shot', spots), { clipPath: phone.matches ? 'inset(0% 100% 0% 0%)' : 'inset(0% 0% 100% 0%)', duration: 1.1, stagger: 0.08, ease: 'power3.inOut', clearProps: 'clipPath', scrollTrigger: { trigger: spots, start: 'top 82%', once: true } });

  if (tall) {
    const W = $('#walls'), steps = $$('#steps li');
    W.classList.add('scrolly'); undo.push(() => { W.classList.remove('scrolly'); steps.forEach(s => s.style.removeProperty('--f')); });
    ScrollTrigger.create({ trigger: '#walls .track', start: 'top top', end: 'bottom bottom', onUpdate: s => paintWall(s.progress), onRefresh: s => paintWall(s.progress) });
  }

  /* the year is woven in, the roads are stitched out */
  gsap.from('#cal .bar', { clipPath: 'inset(0% 100% 0% 0%)', duration: 0.9, stagger: 0.07, ease: 'power2.out', scrollTrigger: { trigger: '#cal', start: 'top 72%', once: true } });
  gsap.fromTo('#rows .way', { clipPath: 'inset(-20px 100% -20px -20px)' }, { clipPath: 'inset(-20px -140px -20px -20px)', duration: 1.1, stagger: 0.08, ease: 'power2.out', clearProps: 'clipPath', scrollTrigger: { trigger: '#rows', start: 'top 78%', once: true } });

  /* the dancers on the way to the festivals page go by as you scroll */
  gsap.fromTo('.ring', { x: -240 }, { x: 240, ease: 'none', scrollTrigger: { trigger: '.deep', start: 'top bottom', end: 'bottom top', scrub: 0.6 } });

  gsap.fromTo('.thali', { rotation: -50 }, { rotation: 40, ease: 'none', scrollTrigger: { trigger: '.taste', start: 'top bottom', end: 'bottom top', scrub: 0.6 } });   // and the plate rolls by on the way to the food page
  $$('.strata i').forEach((e, i) => gsap.fromTo(e, { xPercent: i % 2 ? -4 : 4 }, { xPercent: i % 2 ? 4 : -4, ease: 'none', scrollTrigger: { trigger: '.under', start: 'top bottom', end: 'bottom top', scrub: 0.6 } }));   // the layers slide past each other, and what lies in them turns over
  gsap.fromTo('.strata :is(.f2,.f3)', { rotation: -40 }, { rotation: 25, ease: 'none', scrollTrigger: { trigger: '.earthcut', start: 'top bottom', end: 'bottom top', scrub: 0.6 } });

  /* tassels swing when you scroll and settle on their own */
  $$('.fringe').forEach(fr => {
    let a = 0, v = 0, sees = false;
    const st = ScrollTrigger.create({ trigger: fr, start: 'top bottom', end: 'bottom top', onToggle: s => { sees = s.isActive; } });
    const sway = (_, dt) => { if (!sees && Math.abs(a) < 0.01) return; const s = Math.min(dt, 40) / 1000, pull = sees ? clamp(st.getVelocity() / 260, -9, 9) : 0; v += ((pull - a) * 60 - v * 5) * s; a += v * s; fr.style.transform = `skewX(${a.toFixed(2)}deg)`; };
    gsap.ticker.add(sway); undo.push(() => { gsap.ticker.remove(sway); fr.style.transform = ''; });
  });

  return () => undo.forEach(f => f());
});

function paintWall(p) {
  wallAt = p; wall?.set(p);
  STAGES.length && $$('#steps li').forEach((l, i) => l.style.setProperty('--f', clamp((p - STAGES[i][0]) / (STAGES[i][1] - STAGES[i][0])).toFixed(3)));
}

/* load the painted wall only when the reader is getting close to it */
function when2(el, fn, near = '180%') { const o = new IntersectionObserver(e => { if (e.some(x => x.isIntersecting)) { o.disconnect(); fn(); } }, { rootMargin: `${near} 0px` }); o.observe(el); return () => o.disconnect(); }
when2($('#walls'), async () => {
  if (!$('#walls').classList.contains('scrolly')) return;
  const m = await import('./wall.js'); STAGES = m.STAGES;
  try { wall = await m.createWall({ canvas: $('#wall'), small }); } catch (e) { console.warn('Painted wall unavailable, showing the photo.', e); $('#walls').classList.remove('scrolly'); ScrollTrigger.refresh(); return; }
  paintWall(wallAt);
});

/* the painted shelter: bare rock until the reader reaches it, then every figure is outlined and filled in */
when2($('#cave'), async () => {
  const { createCave } = await import('./cave.js'), cave = createCave({ canvas: $('#rock'), gsap, still: () => calm.matches });
  calm.addEventListener('change', () => cave.full());
  if (calm.matches || $('.rock').getBoundingClientRect().top < innerHeight * 0.55) return;
  cave.wipe(); ScrollTrigger.create({ trigger: '.rock', start: 'top 55%', once: true, onEnter: () => cave.play() });
}, '120%');

/* Baharagora: the view pulls back from the town while the three borders are sewn in */
when2($('#baharagora'), async () => {
  const { createHome } = await import('./home.js'), home = createHome({ box: $('.sky'), gsap, still: () => calm.matches });
  calm.addEventListener('change', () => home.full());
  if (calm.matches || $('.sky').getBoundingClientRect().top < innerHeight * 0.5) return;
  home.wipe(); ScrollTrigger.create({ trigger: '.sky', start: 'top 50%', once: true, onEnter: () => home.play() });
}, '120%');

/* ------------------------------------------------------------ start */
if (location.hash.length > 1 && location.hash !== '#main') { const t = document.getElementById(location.hash.slice(1)); if (t) requestAnimationFrame(() => { goTo(t); if (t.matches('.spot')) setTimeout(() => tale.open($$('.spot', spots).indexOf(t), false), calm.matches ? 0 : 900); }); }
document.fonts.ready.then(() => ScrollTrigger.refresh());
