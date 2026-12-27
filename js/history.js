/* The history page: your scrolling is the digging. The root grows down ahead of you and every layer gives up its find.
   With motion turned off everything is already dug up. */
import { $, $$, startShell } from './shell.js';

const { gsap, ScrollTrigger } = window;

/* Jahangir's test: two stones, one diamond */
let said = '', speak = (k, en) => en;
const TOLD = { yes: ['gemYes', 'That is the one. You are free to go home.'], no: ['gemNo', 'Not that one. Back to Gwalior with you.'] };
const tell = () => { $('.told').textContent = said ? speak(...TOLD[said]) : speak('gemAsk', 'Which one is real? Pick a stone.'); };
$$('.gem').forEach(b => b.addEventListener('click', () => { said = b.dataset.gem; $$('.gem').forEach(o => o.setAttribute('aria-pressed', o === b)); tell(); }));

await startShell({ words: () => import('./hi-history.js'), drawn: (_, tx) => { speak = tx; tell(); } });

gsap.matchMedia().add({ go: '(prefers-reduced-motion: no-preference)', phone: '(max-width:760px)' }, c => {
  const { go, phone } = c.conditions; if (!go) return;
  const ease = 'none', pass = trigger => ({ trigger, start: 'top bottom', end: 'bottom top', scrub: 0.6, invalidateOnRefresh: true });

  gsap.fromTo('.sal', { rotation: -1.4 }, { rotation: 1.4, duration: 5, ease: 'sine.inOut', yoyo: true, repeat: 1, paused: false });   // one breath of wind, then it is still

  /* the root: a window slides down over a root that stays where it is, so nothing is drawn again */
  $$('.vein').forEach(v => {
    const scrollTrigger = { trigger: v, start: 'top 72%', end: 'bottom 72%', scrub: 0.4 };
    gsap.timeline({ scrollTrigger }).fromTo(v.firstChild, { yPercent: 100 }, { yPercent: 0, ease, duration: 1 }, 0).fromTo(v, { yPercent: -100 }, { yPercent: 0, ease, duration: 1 }, 0);
  });

  /* every find: the soil heaves, clods fly, up it comes. More: what this one does once it is out */
  const dig = (id, more, wait = 0) => {
    const box = $(`#${id} .trove`), $i = s => $$(s, box);
    const l = gsap.timeline({ scrollTrigger: { trigger: box, start: phone ? 'top 88%' : 'top 74%', end: phone ? 'top 14%' : 'top 8%', scrub: 0.6, invalidateOnRefresh: true } });
    if ($('.heap', box)) l.fromTo($i('.heap'), { scaleY: 0.35 }, { scaleY: 1.25, duration: 0.16, ease: 'power2.out' }, 0).to($i('.heap'), { scaleY: 1, duration: 0.2, ease: 'power1.inOut' }, 0.16);
    if ($('.clod', box)) l.fromTo($i('.clod'), { scale: 0, yPercent: 30 }, { scale: 1, yPercent: 0, duration: 0.24, ease: 'power2.out' }, 0.05).to($i('.clod'), { yPercent: 88, duration: 0.36, ease: 'power2.in' }, 0.3);
    l.fromTo($i('.up'), { yPercent: 96, rotation: i => (i % 2 ? 9 : -9) }, { yPercent: 0, rotation: 0, duration: 0.42, stagger: 0.09, ease: 'back.out(1.25)' }, 0.06 + wait);
    more?.(l, $i); l.set({}, {}, 1);
  };
  dig('state', (l, q) => l.fromTo(q('.last'), { yPercent: -70, rotation: -200, scale: 0 }, { yPercent: 0, rotation: 0, scale: 1, duration: 0.36, ease: 'power2.in' }, 0.5).to(q('.last'), { scale: 1.16, duration: 0.05 }, 0.86).to(q('.last'), { scale: 1, duration: 0.08 }, 0.91));
  dig('hockey', (l, q) => l.fromTo(q('.stick'), { yPercent: 100, rotation: 26 }, { yPercent: 0, rotation: 26, duration: 0.4, ease: 'back.out(1.2)' }, 0.06).to(q('.stick'), { rotation: -7, duration: 0.14, ease: 'power2.in' }, 0.56).to(q('.stick'), { rotation: 0, duration: 0.2, ease: 'power1.out' }, 0.7)
    .fromTo(q('.ball'), { yPercent: 40, xPercent: 0, rotation: 0 }, { yPercent: 0, duration: 0.3, ease: 'back.out(1.4)' }, 0.16).to(q('.ball'), { xPercent: phone ? -7 : -13, rotation: -300, duration: 0.3, ease: 'power2.out' }, 0.68));
  dig('steel', (l, q) => l.fromTo(q('.mould'), { yPercent: 96, xPercent: 0, rotation: 0, scale: 1 }, { yPercent: 0, duration: 0.42, ease: 'back.out(1.25)' }, 0.06).to(q('.mould'), { yPercent: -46, duration: 0.22, ease: 'power1.inOut' }, 0.5).to(q('.mould'), { yPercent: -3, xPercent: phone ? 56 : 48, rotation: 13, scale: 0.72, duration: 0.26, ease: 'power1.inOut' }, 0.72)
    .fromTo(q('.sparks'), { scale: 0.2, autoAlpha: 0 }, { scale: 1, autoAlpha: 1, duration: 0.3, ease: 'power2.out' }, 0.62));
  dig('ulgulan'); dig('hul');
  dig('falcon', (l, q) => l.fromTo(q('.bird'), { xPercent: phone ? -70 : -190, yPercent: -130, rotation: 16 }, { xPercent: 0, yPercent: 0, rotation: 0, duration: 0.5, ease: 'power2.out' }, 0.46).fromTo(q('.bird'), { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.06 }, 0.46));
  dig('diamond', (l, q) => l.fromTo(q('.gem img:first-child'), { yPercent: 190, scale: 0.5 }, { yPercent: 0, scale: 1, duration: 0.4, stagger: 0.1, ease: 'back.out(1.3)' }, 0.18).fromTo(q('.told'), { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.14 }, 0.5));
  dig('asur', (l, q) => l.fromTo(q('.fire'), { scale: 0 }, { scale: 1, duration: 0.2, ease: 'back.out(2)' }, 0.48).fromTo(q('.blaze'), { scaleY: 0, scaleX: 0.4 }, { scaleY: 1, scaleX: 1, duration: 0.3, ease: 'back.out(1.6)' }, 0.62));
  dig('stones', (l, q) => l.fromTo(q('.sun'), { yPercent: 62 }, { yPercent: 0, duration: 0.62, ease: 'power1.out' }, 0.38));
  dig('leaf', (l, q) => l.fromTo(q('.lid'), { yPercent: 96, xPercent: 0, rotation: -9, scale: 1 }, { yPercent: 0, rotation: 0, duration: 0.42, ease: 'back.out(1.25)' }, 0.06).to(q('.lid'), { yPercent: 13, xPercent: phone ? 36 : 40, rotation: 24, scale: 0.62, duration: 0.36, ease: 'power1.inOut' }, 0.6));
  dig('isko', (l, q) => { const w = [[-70, -60, -40], [74, -56, 36], [-76, 58, 30], [72, 62, -34]]; q('.lump').forEach((e, i) => l.fromTo(e, { autoAlpha: 1, xPercent: 0, yPercent: 0, rotation: 0, scale: 1 }, { xPercent: w[i][0], yPercent: w[i][1], rotation: w[i][2], scale: 0, duration: 0.5, ease: 'power1.in' }, 0.16 + i * 0.11)); });

  /* the blaze and the fire flicker only while you can see them */
  const lick = gsap.timeline({ paused: true, repeat: -1, yoyo: true }).to('#asur .blaze', { rotation: 3, skewX: 3, duration: 0.5, ease: 'sine.inOut' }).to('#asur .blaze', { rotation: -3, skewX: -3, duration: 0.55, ease: 'sine.inOut' });
  ScrollTrigger.create({ trigger: '#asur .trove', start: 'top bottom', end: 'bottom top', onToggle: s => (s.isActive ? lick.play() : lick.pause()) });

  /* the bottom: the sea goes back and forth, and the first land comes up out of it */
  const shore = gsap.timeline({ scrollTrigger: { trigger: '.shore', start: 'top 92%', end: 'bottom 92%', scrub: 0.8, invalidateOnRefresh: true } });
  shore.fromTo('.land', { yPercent: 92 }, { yPercent: 0, duration: 1, ease: 'power1.out' }, 0).fromTo('.dawn', { yPercent: 46 }, { yPercent: 0, duration: 1, ease }, 0);
  [['.w3', 0, 150], ['.w2', 0, -230], ['.w1', 0, 300], ['.tide.sand', 0, -90]].forEach(([e, a, b]) => gsap.fromTo(e, { x: a }, { x: b, ease, scrollTrigger: pass('.shore') }));
});
if (location.hash.length > 1) { const t = document.getElementById(location.hash.slice(1)); if (t) requestAnimationFrame(() => scrollTo(0, t.getBoundingClientRect().top + scrollY)); }
ScrollTrigger.refresh();
