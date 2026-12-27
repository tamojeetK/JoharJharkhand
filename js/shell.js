/* What every page beside the first one shares: the garland menu, the two languages, the smooth scroll, the ground that changes colour,
   the woven bands and the swinging tassels. The first page has its own copy of these in main.js, tied in with its film and stories. */
import { thread } from './beads.js';

const { gsap, ScrollTrigger, Lenis } = window;
export const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
export const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
export const calm = matchMedia('(prefers-reduced-motion: reduce)');
const store = { get: k => { try { return localStorage.getItem(k); } catch { return null; } }, set: (k, v) => { try { localStorage.setItem(k, v); } catch { /* private mode */ } } };
gsap.registerPlugin(ScrollTrigger);

/* words: loads the page's own Hindi. drawn: called after every change of language */
export async function startShell({ words, drawn = () => {} }) {
  let lang = 'en', HI = null, lenis = null;
  const EN = new Map(), title = document.title;
  const keep = (el, key, now) => { const k = el.dataset[key]; if (!EN.has(el)) EN.set(el, {}); const o = EN.get(el); if (!(key in o)) o[key] = now; return (lang === 'hi' && HI[k]) || o[key]; };
  const tx = (key, en) => (lang === 'hi' && HI[key]) || en;

  async function setLang(next, save) {
    if (next === 'hi' && !HI) { const [a, b] = await Promise.all([import('./hi.js'), words()]); HI = { ...a.default, ...b.default }; }
    lang = next; document.documentElement.lang = next; document.title = lang === 'hi' ? HI.title : title;
    $$('[data-t]').forEach(e => { e.innerHTML = keep(e, 't', e.innerHTML); });
    $$('[data-ta]').forEach(e => e.setAttribute('aria-label', keep(e, 'ta', e.getAttribute('aria-label'))));
    $$('[data-talt]').forEach(e => { e.alt = keep(e, 'talt', e.alt); });
    $$('[data-lang]').forEach(b => { b.innerHTML = lang === 'hi' ? '<span lang="en">English</span>' : '<span lang="hi" class="ds">हिन्दी</span>'; });
    $$('.bead').forEach(b => b.redraw?.());
    drawn(lang, tx);
    if (save) { store.set('lang', next); const u = new URL(location); next === 'hi' ? u.searchParams.set('lang', 'hi') : u.searchParams.delete('lang'); try { history.replaceState(null, '', u); } catch { /* some embedded frames refuse */ } }
    ScrollTrigger.refresh();
  }

  /* menu and header */
  const sheet = $('#sheet'), top = $('#top');
  $('#menuBtn').addEventListener('click', () => { sheet.showModal(); lenis?.stop(); });
  sheet.addEventListener('close', () => { if (lenis?.isStopped) lenis.start(); });
  $$('[data-lang]').forEach(b => b.addEventListener('click', () => setLang(lang === 'hi' ? 'en' : 'hi', true)));
  thread($$('.bead'), gsap, calm.matches);
  let last = scrollY;
  addEventListener('scroll', () => {
    const y = scrollY, d = y - last; if (Math.abs(d) < 4 && y > 80) return; last = y;
    top.classList.toggle('stuck', y > 80); top.classList.toggle('away', y > 80 && d > 0);
  }, { passive: true });
  document.addEventListener('click', e => {
    const a = e.target.closest('a[href^="#"]'); if (!a || a.classList.contains('skip')) return; const to = document.getElementById(a.getAttribute('href').slice(1)); if (!to) return;
    e.preventDefault(); if (sheet.open) sheet.close(); const y = to.getBoundingClientRect().top + scrollY;
    if (lenis) { lenis.resize(); lenis.scrollTo(y, { duration: 1.4, force: true }); } else scrollTo({ top: y, behavior: 'auto' });
    if (!to.hasAttribute('tabindex')) to.tabIndex = -1; to.focus({ preventScroll: true });
  });

  const asked = new URLSearchParams(location.search).get('lang'), want = asked || store.get('lang') || 'en'; if (asked) store.set('lang', asked);   // a shared Hindi link stays Hindi on the next page
  await setLang(want === 'hi' ? 'hi' : 'en', false);

  gsap.matchMedia().add('(prefers-reduced-motion: no-preference)', () => {
    const undo = [];
    lenis = new Lenis({ lerp: 0.12, autoRaf: false }); lenis.on('scroll', ScrollTrigger.update);
    const tick = t => lenis.raf(t * 1000); gsap.ticker.add(tick); gsap.ticker.lagSmoothing(0); undo.push(() => { gsap.ticker.remove(tick); lenis.destroy(); lenis = null; });
    undo.push(ground()); $$('[data-weave]').forEach(el => undo.push(weave(el)));
    $$('.fringe').forEach(fr => {
      let a = 0, v = 0, sees = false; const st = ScrollTrigger.create({ trigger: fr, start: 'top bottom', end: 'bottom top', onToggle: s => { sees = s.isActive; } });
      const sway = (_, dt) => { if (!sees && Math.abs(a) < 0.01) return; const s = Math.min(dt, 40) / 1000, pull = sees ? clamp(st.getVelocity() / 260, -9, 9) : 0; v += ((pull - a) * 60 - v * 5) * s; a += v * s; fr.style.transform = `skewX(${a.toFixed(2)}deg)`; };
      gsap.ticker.add(sway); undo.push(() => { gsap.ticker.remove(sway); fr.style.transform = ''; });
    });
    return () => undo.forEach(f => f());
  });
  document.fonts.ready.then(() => ScrollTrigger.refresh());
  return { tx, lang: () => lang };
}

/* a band is woven in from alternate sides, row by row, as it comes up the screen. The strips slide; nothing is redrawn */
function weave(el) {
  const n = +el.dataset.weave, un = () => { el.classList.remove('woven'); el.innerHTML = ''; }; el.classList.add('woven'); el.style.setProperty('--n', n);
  el.innerHTML = Array.from({ length: n }, (_, i) => `<i style="--i:${i}"><b></b></i>`).join('');
  const l = gsap.timeline(); $$('i', el).forEach((p, i) => [[p, i % 2 ? 100 : -100], [p.firstChild, i % 2 ? -100 : 100]].forEach(([e, x]) => l.fromTo(e, { xPercent: x }, { xPercent: 0, duration: 1, ease: 'power1.inOut' }, i * 0.45)));
  if (el.getBoundingClientRect().top < innerHeight && scrollY < 10) { l.duration(1.8).delay(0.5); return un; }   // already on screen: weave it now
  ScrollTrigger.create({ animation: l, trigger: el, start: 'top 98%', end: 'bottom 62%', scrub: 0.4 });
  return un;
}

/* the ground changes colour from one part of the page to the next */
function ground() {
  const G = $$('[data-g]').map(e => ({ e, c: gsap.utils.splitColor(e.dataset.g) })); let tops = [];
  const paint = () => {
    const band = innerHeight * 0.4, low = scrollY + innerHeight * 0.35; let i = 0; while (i < G.length - 1 && low > tops[i + 1] - band) i++;
    const t = i ? clamp((low - tops[i] + band) / band) : 1, a = G[Math.max(0, i - 1)].c, b = G[i].c, lift = a.join() === b.join() ? 0 : 40 * t * (1 - t);   // brighter half way, so two pale colours never meet in grey
    document.body.style.backgroundColor = `rgb(${b.map((v, k) => Math.min(255, Math.round(a[k] + (v - a[k]) * t + lift)))})`;
  };
  const st = ScrollTrigger.create({ start: 0, end: 'max', onUpdate: paint, onRefresh: () => { tops = G.map(g => g.e.getBoundingClientRect().top + scrollY); paint(); } });
  return () => { st.kill(); document.body.style.backgroundColor = ''; };
}
