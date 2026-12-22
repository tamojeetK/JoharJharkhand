import { PLACES, WINDOWS, PINS, ROUTES, YEAR, FAR, KINDS, MONTHS, LICENCES } from './data.js';
import { place, thread } from './geo.js';
import { createFilm } from './film.js';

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
const pinName = n => (hi() && PINS[n][2]) || n;
const EN = new Map(), title = document.title;
const keep = (el, key, now) => { const k = el.dataset[key]; if (!EN.has(el)) EN.set(el, {}); const o = EN.get(el); if (!(key in o)) o[key] = now; return (hi() && HI[k]) || o[key]; };

async function setLang(next, save) {
  if (next === 'hi' && !HI) HI = (await import('./hi.js')).default;
  lang = next; document.documentElement.lang = next;
  document.title = hi() ? HI.title : title;
  $$('[data-t]').forEach(e => { e.innerHTML = keep(e, 't', e.innerHTML); });
  $$('[data-ta]').forEach(e => e.setAttribute('aria-label', keep(e, 'ta', e.getAttribute('aria-label'))));
  $$('[data-talt]').forEach(e => { e.alt = keep(e, 'talt', e.alt); });
  $$('[data-lang]').forEach(b => { b.innerHTML = hi() ? '<span lang="en">English</span>' : '<span lang="hi" class="ds">हिन्दी</span>'; });
  drawPlaces(); drawTickets(); drawYear(); drawFar(); drawFinder(); film?.draw(); land?.labels(); showLand();
  if (save) { store.set('lang', next); const u = new URL(location); next === 'hi' ? u.searchParams.set('lang', 'hi') : u.searchParams.delete('lang'); address('replaceState', u); }
  ScrollTrigger.refresh();
}
/* ------------------------------------------------------------ the film */
let film = null;
const quiet = calm.matches || !!navigator.connection?.saveData;
film = createFilm({
  box: $('#film'), stops: $('#stops'), orb: $('#orb'), play: $('#play'), still: quiet,
  words: { place: f => (hi() ? f.hi[0] : f.n), time: f => (hi() ? f.hi[1] : f.t), pause: () => tx('pause', 'Pause the film'), play: () => tx('play', 'Play the film') },
});
$$('[data-lang]').forEach(b => b.addEventListener('click', () => { sheet.open && sheet.close(); setLang(hi() ? 'en' : 'hi', true); }));

/* ------------------------------------------------------------ places */
const credit = c => {
  if (!c) return tx('crHere', 'Photo credit goes here');
  const [what, who, lic, file] = c;
  return `${what}${hi() ? '।' : '.'} ${tx('photo', 'Photo')}: <a href="https://commons.wikimedia.org/wiki/File:${encodeURIComponent(file.replace(/ /g, '_'))}">${who}</a>, <a href="${LICENCES[lic][1]}">${LICENCES[lic][0]}</a>`;
};
const strips = $('#strips'), kinds = $('#kinds'), found = $('#found');
let open = 0, kind = '';
const P = i => (hi() ? { ...PLACES[i], ...PLACES[i].hi } : PLACES[i]);
const placeCredit = i => PLACES[i].made ? tx('made', '{n}. A rendered view, not a photo', { n: P(i).n }) : credit(PLACES[i].cr && [hi() ? PLACES[i].hi.cap : PLACES[i].cr[0], ...PLACES[i].cr.slice(1)]);

function drawPlaces() {
  kinds.innerHTML = [['', 'All places', HI?.all], ...KINDS].map(([k, en, h]) => `<button type="button" data-k="${k}" aria-pressed="${k === kind}">${hi() ? h : en}</button>`).join('');
  strips.innerHTML = PLACES.map((raw, i) => {
    const p = P(i), set = raw.w > 900 ? ` srcset="img/${raw.img}-720.webp 720w, img/${raw.img}.webp ${raw.w}w" sizes="(max-width:720px) 240px, 60vw"` : '';
    return `<article class="strip">
${raw.img ? `<img src="img/${raw.img}.webp"${set} width="${raw.w}" height="${raw.h}" alt="${p.alt}" loading="lazy" style="object-position:${raw.pos || '50% 50%'}">` : `<div class="ph" data-image-slot="${raw.id}"><b>${tx('need', 'Photo needed')}</b>${p.alt}</div>`}
<button type="button" aria-expanded="false" aria-label="${tx('show', 'Show {n}', { n: p.n })}"><span>${p.n}</span></button>
<div class="info"><h3>${p.n}</h3><div><p>${p.d}</p><p><a href="#land" data-pin="${raw.pin}">${tx('onMap', 'See {n} on the map', { n: p.n })}</a></p><p class="cr">${placeCredit(i)}</p></div></div></article>`;
  }).join('');
  $('#crw').innerHTML = `${tx('photos', 'Photos')}: ` + WINDOWS.map(([n, who, lic, file, h]) => credit([hi() ? h : n, who, lic, file]).replace(/[.।] [^:]+:/, ',')).join('; ');
  showPlaces();
}
function showPlaces() {
  $$('.strip', strips).forEach((s, i) => {
    const on = i === open; s.hidden = !!kind && !PLACES[i].k.includes(kind);
    s.classList.toggle('on', on); $('button', s).setAttribute('aria-expanded', on);
    if (on) $('img', s)?.setAttribute('sizes', '(max-width:720px) 780px, 60vw');
  });
  $$('button', kinds).forEach(b => b.setAttribute('aria-pressed', b.dataset.k === kind));
  $('#crs').innerHTML = placeCredit(open);
}
function setKind(k) { kind = k; if (k && !PLACES[open].k.includes(k)) open = PLACES.findIndex(p => p.k.includes(k)); showPlaces(); }
kinds.addEventListener('click', e => { const b = e.target.closest('button'); if (b) { setKind(b.dataset.k); found.textContent = ''; pickMonth(0); ScrollTrigger.refresh(); } });
strips.addEventListener('click', e => {
  const b = e.target.closest('.strip>button'), m = e.target.closest('[data-pin]');
  if (b) { open = $$('.strip', strips).indexOf(b.parentNode); showPlaces(); $('.info a', b.parentNode).focus({ preventScroll: true }); setTimeout(() => ScrollTrigger.refresh(), 750); }
  if (m) { e.preventDefault(); showOnMap(m.dataset.pin); }
});

/* ------------------------------------------------------------ trip finder */
const see = $('#f1'), when = $('#f2');
let month = new Date().getMonth() + 1;
function drawFinder() {
  const a = see.value || 'falls';
  see.innerHTML = KINDS.map(([k, en, h]) => `<option value="${k}">${hi() ? h : en.toLowerCase()}</option>`).join(''); see.value = a;
  when.innerHTML = MONTHS[lang].map((m, i) => `<option value="${i + 1}">${m}</option>`).join(''); when.value = month;
  if (found.textContent) answer();
}
const runs = (a, b, m) => (a <= b ? m >= a && m <= b : m >= a || m <= b);
function answer() {
  const m = MONTHS[lang][month - 1], falls = see.value === 'falls', good = falls ? runs(7, 9, month) : runs(10, 3, month);
  const lines = falls
    ? ['Dassam Falls is fullest from July to September, so {m} is a good time for it.', 'Dassam Falls is fullest from July to September, so expect less water in {m}.']
    : ['{m} is in the cool season, which runs from October to March.', '{m} is outside the cool season, which runs from October to March.'];
  const key = falls ? ['fallsIn', 'fallsOut'] : ['coolIn', 'coolOut'];
  const f = YEAR.filter(y => y[4] === 'f' && runs(y[2], y[3], month)).map(y => (hi() ? y[5] : y[0]));
  found.textContent = tx(key[+!good], lines[+!good], { m }) + (f.length ? ' ' + tx('fests', 'Festivals around then: {f}.', { f: f.join(', ') }) : '');
}
function pickMonth(m) { $$('#cal .m').forEach((e, i) => e.classList.toggle('pick', i + 1 === m)); }
when.addEventListener('change', () => { month = +when.value; });
$('#find').addEventListener('submit', e => { e.preventDefault(); month = +when.value; setKind(see.value); answer(); pickMonth(month); ScrollTrigger.refresh(); goTo($('#places')); });

/* ------------------------------------------------------------ routes */
const landEl = $('#land'), routesEl = $('#routes'), tickets = $('#tickets'), turn = $('#turn');
const LINES = ROUTES.map(r => thread(r.s.map(s => place(...PINS[s]))));
let busy = 0, land = null, still = null, route = 0, reach = 1, hot = '', fly = null;

const mapsLink = r => 'https://www.google.com/maps/dir/?' + new URLSearchParams({ api: 1, origin: `${r.s[0]}, Jharkhand`, destination: `${r.s.at(-1)}, Jharkhand`, waypoints: r.s.slice(1, -1).map(s => `${s}, Jharkhand`).join('|'), travelmode: 'driving' });
function drawTickets() {
  routesEl.innerHTML = ROUTES.map((r, i) => `<button type="button" data-i="${i}" aria-pressed="${i === route}">${hi() ? r.hi.n : r.n}</button>`).join('');
  tickets.innerHTML = ROUTES.map((r, i) => `<article class="ticket" data-i="${i}"><h3>${hi() ? r.hi.n : r.n}</h3><ol>${r.s.map((s, k) => `<li><b>${pinName(s)}</b><span>${(hi() ? r.hi.d : r.d)[k]}</span></li>`).join('')}</ol>
<p class="do"><a href="${mapsLink(r).replace(/&/g, '&amp;')}" target="_blank" rel="noopener">${tx('gmaps', 'Open in Google Maps')}</a><button type="button" data-copy="${i}">${tx('copy', 'Copy this route')}</button></p></article>`).join('');
}
function showLand() {
  $$('button', routesEl).forEach((b, i) => {
    if (i === route && b.getAttribute('aria-pressed') !== 'true') routesEl.scrollTo({ left: b.offsetLeft - innerWidth / 2 + b.offsetWidth / 2, behavior: 'smooth' });
    b.setAttribute('aria-pressed', i === route);
  });
  $$('.ticket', tickets).forEach((t, i) => {
    t.hidden = i !== route; if (t.hidden) return;
    const U = LINES[i].stops, li = $$('li', t); let now = 0;
    li.forEach((l, k) => { const on = reach + 0.001 >= U[k]; if (on) now = k; l.classList.toggle('on', on); if (k < U.length - 1) l.style.setProperty('--f', clamp((reach - U[k]) / (U[k + 1] - U[k])).toFixed(3)); });
    li.forEach((l, k) => l.classList.toggle('now', k === now));
  });
  still?.(route, hot, pinName);
}
tickets.addEventListener('click', async e => {
  const b = e.target.closest('[data-copy]'); if (!b) return;
  const r = ROUTES[b.dataset.copy], d = hi() ? r.hi.d : r.d, text = `${hi() ? r.hi.n : r.n}\n` + r.s.map((s, k) => `${k + 1}. ${pinName(s)}: ${d[k]}`).join('\n') + `\n${mapsLink(r)}`;
  let ok = true; try { await navigator.clipboard.writeText(text); } catch { ok = false; }
  b.textContent = ok ? tx('copied', 'Route copied') : tx('copyFail', 'Could not copy, try again');
  setTimeout(() => { b.textContent = tx('copy', 'Copy this route'); }, 2400);
});

/* scroll share where the map opens, and where each route starts */
const OPEN = 0.17, LEG = (1 - OPEN) / 3, SEWN = 0.74;
function scrollLand(p) {
  const o = clamp(p / OPEN), r = clamp(Math.floor((p - OPEN) / LEG), 0, 2), q = clamp((p - OPEN - r * LEG) / LEG);
  route = r; reach = p < OPEN ? 0 : clamp((q - 0.06) / SEWN);
  const s = landEl.style, a = 1 - clamp((o - 0.34) / 0.3), b = clamp((o - 0.66) / 0.3);
  s.setProperty('--o', a); s.setProperty('--ov', a > 0 ? 'visible' : 'hidden'); s.setProperty('--u', b); s.setProperty('--uv', b > 0 ? 'visible' : 'hidden');
  if (hot && !busy) hot = '';
  land?.view({ open: 1 - clamp((o - 0.12) / 0.88), route: r, from: Math.max(0, r - 1), k: r ? clamp(q / 0.2) : 1, t: reach, hot });
  showLand();
}
const routeStop = i => { const t = ScrollTrigger.getById('land'); return t.start + (t.end - t.start) * (OPEN + LEG * (i + 0.06 + SEWN + 0.04)); };
function pickRoute(i) {
  if (landEl.classList.contains('scrolly')) return goTo(routeStop(i));
  hot = ''; route = i; reach = 1; land?.view({ open: 0, route: i, from: i, k: 1, t: 1, hot }); showLand();
}
routesEl.addEventListener('click', e => { const b = e.target.closest('button'); if (b) pickRoute(+b.dataset.i); });
function showOnMap(pin) {
  const i = Math.max(0, ROUTES.findIndex(r => r.s.includes(pin)));
  hot = pin; busy++;
  if (landEl.classList.contains('scrolly')) goTo(routeStop(i), () => { hot = pin; land?.view({ hot }); setTimeout(() => { busy--; }, 400); });
  else { route = i; reach = 1; land?.view({ open: 0, route: i, from: i, k: 1, t: 1, hot }); showLand(); goTo($('#relief')); busy--; }
}

turn.addEventListener('input', () => land?.turn(+turn.value));
{
  const c = $('#terrain'); let from = null;
  c.addEventListener('pointerdown', e => { if (!land) return; from = { x: e.clientX, a: land.turned }; c.setPointerCapture(e.pointerId); });
  c.addEventListener('pointermove', e => { if (from) turn.value = land.turn(from.a - (e.clientX - from.x) * 0.22); });
  for (const n of ['pointerup', 'pointercancel']) c.addEventListener(n, () => { from = null; });
}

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
phone.addEventListener('change', () => { drawYear(); showLand(); });
function drawFar() { $('#rows').innerHTML = FAR.map(([n, k, h]) => `<li><b>${hi() ? h : n}</b><span class="way" style="--w:${(k / 240 * 82).toFixed(1)}%"><i></i><em>${k} ${tx('km', 'km')}</em></span></li>`).join(''); }

/* ------------------------------------------------------------ menu, header, moving about */
const sheet = $('#sheet'), top = $('#top'), menuBtn = $('#menuBtn');
menuBtn.addEventListener('click', () => { sheet.showModal(); lenis?.stop(); });
sheet.addEventListener('close', wakeScroll);

let lenis = null;
function wakeScroll() { if (lenis?.isStopped) lenis.start(); }   // only if stopped, because starting again would cancel a scroll in progress
function goTo(to, done) {
  const y = typeof to === 'number' ? to : to.getBoundingClientRect().top + scrollY - (to.id === 'places' || to.id === 'year' || to.id === 'far' ? 40 : 0);
  if (!lenis) { scrollTo({ top: y, behavior: 'auto' }); done?.(); return; }
  // a long way off: hop close first, so the page does not race past in a blur
  const far = y - scrollY; if (Math.abs(far) > innerHeight * 5) lenis.scrollTo(y - Math.sign(far) * innerHeight * 1.6, { immediate: true, force: true });
  lenis.scrollTo(y, { duration: 1.5, force: true, onComplete: () => done?.() });
}
document.addEventListener('click', e => {
  const a = e.target.closest('a[href^="#"]'); if (!a || a.dataset.pin) return;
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
const hasGL = (() => { try { return !!document.createElement('canvas').getContext('webgl2'); } catch { return false; } })();
const small = matchMedia('(max-width:720px)').matches;

let wall = null, wallAt = 0, STAGES = [];

/* a woven band: cut it into picks and pass each one across in turn */
function weave(el) {
  const n = +el.dataset.weave; el.classList.add('woven'); el.style.setProperty('--n', n);
  el.innerHTML = Array.from({ length: n }, (_, i) => `<i style="--i:${i}"></i>`).join('');
  const l = gsap.timeline(); $$('i', el).forEach((p, i) => l.fromTo(p, { clipPath: i % 2 ? 'inset(0% 0% 0% 100%)' : 'inset(0% 100% 0% 0%)' }, { clipPath: 'inset(0% 0% 0% 0%)', duration: 1, ease: 'power1.inOut' }, i * 0.45));
  if (el.getBoundingClientRect().top < innerHeight && scrollY < 10) { l.duration(1.8).delay(0.5); return () => unweave(el); }   // already on screen: weave it now
  ScrollTrigger.create({ animation: l, trigger: el, start: 'top 98%', end: 'bottom 62%', scrub: 0.4 });
  return () => unweave(el);
}
const unweave = el => { el.classList.remove('woven'); el.innerHTML = ''; };

function startLenis() {
  lenis = new Lenis({ lerp: 0.12, autoRaf: false });
  lenis.on('scroll', ScrollTrigger.update);
  const tick = t => lenis.raf(t * 1000); gsap.ticker.add(tick); gsap.ticker.lagSmoothing(0);
  return () => { gsap.ticker.remove(tick); lenis.destroy(); lenis = null; };
}

/* words first, so the motion below has something to move */
const want = new URLSearchParams(location.search).get('lang') || store.get('lang') || 'en';
await setLang(want === 'hi' ? 'hi' : 'en', false);

const mm = gsap.matchMedia();
mm.add({ move: '(prefers-reduced-motion: no-preference)', tall: '(min-height: 560px)' }, ({ conditions: { move, tall } }) => {
  const undo = [];
  if (!move) { reach = 1; showLand(); return; }
  undo.push(startLenis());

  /* leaving the film: the mist climbs until it has covered the hills */
  gsap.timeline({ scrollTrigger: { trigger: '#hero', start: 'top top', end: 'bottom top', scrub: true } })
    .to('.rise', { y: () => -$('#film').offsetHeight * 0.62, ease: 'none' }, 0).to('.film', { y: () => $('#hero').offsetHeight * 0.2, ease: 'none' }, 0);

  /* the ground changes colour through the page, as the light does through the day */
  const G = $$('[data-g]').map(e => ({ e, c: gsap.utils.splitColor(e.dataset.g) })); let tops = [];
  const paint = () => {
    const low = scrollY + innerHeight, band = innerHeight * 0.7; let i = 0; while (i < G.length - 1 && low > tops[i + 1] - band) i++;
    const t = i ? clamp((low - tops[i] + band) / band) : 1, a = G[Math.max(0, i - 1)].c, b = G[i].c;
    document.body.style.backgroundColor = `rgb(${b.map((v, k) => Math.round(a[k] + (v - a[k]) * t))})`;
  };
  const measure = () => { tops = G.map(g => g.e.getBoundingClientRect().top + scrollY); paint(); };
  const st0 = ScrollTrigger.create({ start: 0, end: 'max', onUpdate: paint, onRefresh: measure }); undo.push(() => { st0.kill(); document.body.style.backgroundColor = ''; });

  $$('[data-weave]').forEach(e => undo.push(weave(e)));

  /* the photo windows open in the sentence */
  gsap.from('.big img', { clipPath: 'inset(0% 50% 0% 50% round 40px)', duration: 1, stagger: 0.22, ease: 'power3.inOut', scrollTrigger: { trigger: '.big', start: 'top 78%', once: true } });

  /* photographs drop like warp threads */
  gsap.from($$('.strip', strips), { clipPath: phone.matches ? 'inset(0% 100% 0% 0% round 10px)' : 'inset(0% 0% 100% 0% round 10px)', duration: 1.1, stagger: 0.06, ease: 'power3.inOut', clearProps: 'clipPath', scrollTrigger: { trigger: strips, start: 'top 82%', once: true } });

  if (tall) {
    const W = $('#walls'), steps = $$('#steps li');
    W.classList.add('scrolly'); undo.push(() => { W.classList.remove('scrolly'); steps.forEach(s => s.style.removeProperty('--f')); });
    ScrollTrigger.create({ trigger: '#walls .track', start: 'top top', end: 'bottom bottom', onUpdate: s => paintWall(s.progress), onRefresh: s => paintWall(s.progress) });
    if (hasGL) {
      landEl.classList.add('scrolly'); undo.push(() => { landEl.classList.remove('scrolly'); for (const v of ['--o', '--ov', '--u', '--uv']) landEl.style.removeProperty(v); pickRoute(route); });
      ScrollTrigger.create({ id: 'land', trigger: landEl, start: 'top top', end: 'bottom bottom', onUpdate: s => scrollLand(s.progress), onRefresh: s => scrollLand(s.progress) });
    }
  }

  /* the year is woven in, the roads are stitched out */
  gsap.from('#cal .bar', { clipPath: 'inset(0% 100% 0% 0%)', duration: 0.9, stagger: 0.07, ease: 'power2.out', scrollTrigger: { trigger: '#cal', start: 'top 72%', once: true } });
  gsap.fromTo('#rows .way', { clipPath: 'inset(-20px 100% -20px -20px)' }, { clipPath: 'inset(-20px -140px -20px -20px)', duration: 1.1, stagger: 0.08, ease: 'power2.out', clearProps: 'clipPath', scrollTrigger: { trigger: '#rows', start: 'top 78%', once: true } });

  /* tassels swing when you scroll and settle on their own */
  const fr = $('#fringe'); let a = 0, v = 0, sees = false;
  const st = ScrollTrigger.create({ trigger: fr, start: 'top bottom', end: 'bottom top', onToggle: s => { sees = s.isActive; } });
  const sway = (_, dt) => { if (!sees && Math.abs(a) < 0.01) return; const s = Math.min(dt, 40) / 1000, pull = sees ? clamp(st.getVelocity() / 260, -9, 9) : 0; v += ((pull - a) * 60 - v * 5) * s; a += v * s; fr.style.transform = `skewX(${a.toFixed(2)}deg)`; };
  gsap.ticker.add(sway); undo.push(() => { gsap.ticker.remove(sway); fr.style.transform = ''; });

  return () => undo.forEach(f => f());
});

function paintWall(p) {
  wallAt = p; wall?.set(p);
  STAGES.length && $$('#steps li').forEach((l, i) => l.style.setProperty('--f', clamp((p - STAGES[i][0]) / (STAGES[i][1] - STAGES[i][0])).toFixed(3)));
}

/* load the two heavy pieces only when the reader is getting close to them */
function when2(el, fn) { const o = new IntersectionObserver(e => { if (e.some(x => x.isIntersecting)) { o.disconnect(); fn(); } }, { rootMargin: '180% 0px' }); o.observe(el); }
landEl.classList.toggle('soon', hasGL);
const noGL = async () => { landEl.classList.remove('scrolly', 'soon'); still = (await import('./still.js')).drawStill; reach = 1; showLand(); };
when2(landEl, async () => {
  if (!hasGL) return noGL();
  try {
    const { createLand } = await import('./land.js');
    const box = $('#relief');
    const panel = () => {   // rect: free space for the stops. block: where the ticket covers the map
      const w = box.clientWidth, h = box.clientHeight, wide = innerWidth > 1000;
      if (!landEl.classList.contains('scrolly')) return { rect: [w * 0.09, h * 0.2, w * 0.9, h * 0.8], near: 8, openY: 0, all: wide };
      if (wide) { const l = Math.min(460, w * 0.34); return { rect: [l + 110, h * 0.24, w - 150, h * 0.74], near: 10, openY: h * 0.2, block: [0, h * 0.14, l, h * 0.9] }; }
      const t = Math.round((tickets.offsetHeight + $('.tools').offsetHeight + 26) / 40) * 40;   // in steps, so the view holds still while the ticket text changes
      return { rect: [w * 0.13, 172, w * 0.87, Math.max(300, h - t - 34)], near: 11, openY: h * 0.2, block: [0, h - t, w, h] };
    };
    land = await createLand({ canvas: $('#terrain'), pinsEl: $('#pins'), small, name: pinName, panel });
    landEl.classList.add('gl');
    let near = false; new IntersectionObserver(e => { near = e.at(-1).isIntersecting; if (near) land.wake(); }).observe(box);
    gsap.ticker.add((_, dt) => { if (near) land.draw(Math.min(dt, 60) / 1000); });
    const t = ScrollTrigger.getById('land'); t ? scrollLand(t.progress) : pickRoute(route);
  } catch (e) { console.warn('3D map unavailable, using the still map.', e); noGL(); ScrollTrigger.refresh(); }
});
when2($('#walls'), async () => {
  if (!$('#walls').classList.contains('scrolly')) return;
  const m = await import('./wall.js'); STAGES = m.STAGES;
  try { wall = await m.createWall({ canvas: $('#wall'), small }); } catch (e) { console.warn('Painted wall unavailable, showing the photo.', e); $('#walls').classList.remove('scrolly'); ScrollTrigger.refresh(); return; }
  paintWall(wallAt);
});

/* ------------------------------------------------------------ start */
if (location.hash.length > 1 && location.hash !== '#main') { const t = document.getElementById(location.hash.slice(1)); if (t) requestAnimationFrame(() => goTo(t)); }
document.fonts.ready.then(() => ScrollTrigger.refresh());
