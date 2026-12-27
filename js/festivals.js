/* The festivals page: sal flowers fall, a choudal rides the river, pilgrims walk 109 km, dancers sway, cattle pass and lamps are lit,
   all of it by your own scrolling. With motion turned off every scene stands still, finished. */
import { $, $$, calm, startShell } from './shell.js';
import { brush } from './brush.js';

const { gsap, ScrollTrigger } = window;

/* the two strings the medallions hang from. The curve meets the hooks at a sixth, a half and five sixths of the way */
$$('.swag').forEach(u => u.insertAdjacentHTML('afterbegin', '<svg viewBox="0 0 600 100" preserveAspectRatio="none" aria-hidden="true"><path d="M-6 2Q300 198 606 2" vector-effect="non-scaling-stroke"/></svg>'));

/* sal flowers: where each one falls (% across), how big, how early and how it turns */
const FALL = [[4, 44, 0, 260], [13, 30, .16, -300], [22, 52, .05, 200], [31, 34, .3, 340], [39, 46, .12, -220], [47, 28, .24, 280], [55, 40, .02, -340], [63, 30, .34, 240], [71, 50, .1, -200], [79, 34, .2, 320], [87, 44, .06, -260], [95, 30, .28, 300]];
$('#fall').innerHTML = FALL.map(([x, s]) => `<i style="left:${x}%;--s:${s}px"><img src="img/fest/sal-flower.svg" alt="" width="84" height="84"></i>`).join('');
const LAMPS = matchMedia('(max-width:720px)').matches ? 5 : 11;
$('#lamps').innerHTML = Array.from({ length: LAMPS }, () => '<span><img src="img/fest/lamp.svg" alt="" width="150" height="70"><img class="fl" src="img/fest/flame.svg" alt="" width="50" height="90"></span>').join('');

/* flowers that have already landed, for a page without motion */
const rest = () => $$('#fall i').forEach((f, i) => { f.style.transform = `translateY(${($('#fall').offsetHeight * (0.12 + 0.8 * ((i * 0.37) % 1))).toFixed(0)}px) rotate(${FALL[i][3]}deg)`; });

/* where the walk ends: at the temple's step */
const walked = () => $('.tem').getBoundingClientRect().left - $('#go').offsetLeft - $('#go').offsetWidth * 0.94;
const arrive = () => { if (calm.matches) $('#go').style.transform = `translateX(${walked().toFixed(0)}px)`; };

await startShell({ words: () => import('./hi-festivals.js') });
rest(); arrive(); addEventListener('load', arrive); addEventListener('resize', arrive);

gsap.matchMedia().add('(prefers-reduced-motion: no-preference)', () => {
  const undo = [], through = (trigger, more = {}) => ({ trigger, start: 'top bottom', end: 'bottom top', scrub: 0.6, invalidateOnRefresh: true, ...more });

  /* the garland is hung as the page opens, and swings until it is still */
  gsap.from('.swag li', { rotation: i => (i % 2 ? -9 : 9), y: -36, duration: 2.2, ease: 'elastic.out(1,.42)', stagger: 0.07, clearProps: 'transform' });

  gsap.fromTo('.drum', { rotation: -13 }, { rotation: -6, duration: 0.55, ease: 'sine.inOut', yoyo: true, repeat: 7 });   // eight beats, then it rests

  /* Tusu */
  gsap.fromTo('.cho', { xPercent: 14 }, { xPercent: -16, ease: 'none', scrollTrigger: through('.tusu') });
  gsap.fromTo('.cho', { rotation: -2.2, yPercent: 0 }, { rotation: 2.2, yPercent: 1.6, duration: 2.3, ease: 'sine.inOut', yoyo: true, repeat: -1, scrollTrigger: { trigger: '.tusu', start: 'top bottom', end: 'bottom top', toggleActions: 'play pause resume pause' } });
  gsap.fromTo('.tusu .back', { x: -260 }, { x: 260, ease: 'none', scrollTrigger: through('.tusu') });
  gsap.fromTo('.tusu .front', { x: 340 }, { x: -340, ease: 'none', scrollTrigger: through('.tusu') });

  /* Sarhul */
  $$('#fall i').forEach((f, i) => { const [, , wait, turn] = FALL[i];
    gsap.fromTo(f, { y: -80, x: 0, rotation: 0 }, { y: () => $('#fall').offsetHeight * (0.74 + 0.24 * ((i * 0.37) % 1)), x: () => (i % 2 ? 1 : -1) * innerWidth * 0.05, rotation: turn, ease: 'none', delay: wait, duration: 1, scrollTrigger: through('.sarhul', { start: 'top 70%', end: 'bottom 70%' }) }); });
  undo.push(rest);
  gsap.fromTo('.br.l', { rotation: -5 }, { rotation: 3, ease: 'none', scrollTrigger: through('.sarhul') }); gsap.fromTo('.br.r', { rotation: 5, scaleX: -1, scaleY: 1 }, { rotation: -3, ease: 'none', scrollTrigger: through('.sarhul') });

  /* Chhau: the head tilts from one side to the other */
  gsap.timeline({ scrollTrigger: through('.chhau') }).fromTo('.mask', { rotation: -13 }, { rotation: 9, ease: 'sine.inOut' }).to('.mask', { rotation: -8, ease: 'sine.inOut' }).to('.mask', { rotation: 6, ease: 'sine.inOut' });

  /* Shravani Mela: the walk, with the kilometres counted */
  const go = $('#go'), km = $('#km'), last = km.textContent;
  gsap.fromTo(go, { x: () => (innerWidth > 1000 ? 0 : -go.offsetWidth * 0.8) }, { x: walked, ease: 'none', scrollTrigger: { trigger: '.shravani .scene', start: () => (innerWidth > 1000 ? 'center bottom' : 'top 82%'), end: () => (innerWidth > 1000 ? 'bottom 78%' : 'bottom 58%'), scrub: 0.8, invalidateOnRefresh: true, onUpdate: s => { km.textContent = Math.round(109 * s.progress); } } });
  gsap.to('#go img', { y: -7, duration: 0.42, ease: 'sine.inOut', yoyo: true, repeat: -1, stagger: { each: 0.13 }, scrollTrigger: { trigger: '.shravani .scene', start: 'top bottom', end: 'bottom top', toggleActions: 'play pause resume pause' } });
  undo.push(() => { km.textContent = last; });

  /* Karam: the jawa come up out of the basket */
  gsap.fromTo('.jawa span img', { yPercent: 86 }, { yPercent: 0, ease: 'none', scrollTrigger: { trigger: '.jawa', start: 'top 88%', end: 'top 34%', scrub: 0.6 } });
  gsap.fromTo('.tree', { rotation: -2.4 }, { rotation: 2.4, ease: 'none', scrollTrigger: through('.karam') });
  gsap.fromTo('.line-up', { x: -240 }, { x: 240, ease: 'none', scrollTrigger: through('.karam') });
  gsap.to('.line-up', { y: -8, duration: 0.6, ease: 'sine.inOut', yoyo: true, repeat: -1, scrollTrigger: { trigger: '.karam', start: 'top bottom', end: 'bottom top', toggleActions: 'play pause resume pause' } });

  /* Sohrai: the cattle go by, then the lamps are lit one after another */
  gsap.fromTo('#herd', { x: () => innerWidth * 0.3 }, { x: () => -($('#herd').offsetWidth - innerWidth) - innerWidth * 0.08, ease: 'none', scrollTrigger: through('.sohrai .scene', { trigger: '#herd' }) });
  gsap.fromTo('.lamps .fl', { scale: 0 }, { scale: 1, ease: 'back.out(2)', duration: 0.5, stagger: 0.12, scrollTrigger: { trigger: '#lamps', start: 'top 92%', once: true } });
  $$('.kf[data-pic]').forEach(e => { const set = brush(e), p = { v: 0 }; set(0); undo.push(() => set(1)); gsap.to(p, { v: 1, ease: 'none', onUpdate: () => set(p.v), scrollTrigger: { trigger: e, start: 'top 90%', end: 'top 38%', scrub: 0.5 } }); });
  return () => undo.forEach(f => f());
});
if (location.hash.length > 1) { const t = document.getElementById(location.hash.slice(1)); if (t) requestAnimationFrame(() => scrollTo(0, t.getBoundingClientRect().top + scrollY)); }
