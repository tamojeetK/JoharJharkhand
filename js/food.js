/* The food page: an empty leaf plate that your own scrolling fills. With motion turned off the plate is full from the start. */
import { $, $$, startShell } from './shell.js';

const { gsap, ScrollTrigger } = window;

await startShell({ words: () => import('./hi-food.js') });

gsap.matchMedia().add({ go: '(prefers-reduced-motion: no-preference)', phone: '(max-width:760px)' }, c => {
  const { go, phone } = c.conditions; if (!go) return;
  const stage = $('#stage'), through = (trigger, more = {}) => ({ trigger, start: 'top bottom', end: 'bottom top', scrub: 0.6, invalidateOnRefresh: true, ...more });

  /* the plate is made as the page opens: leaf over leaf, then the round one that holds them */
  gsap.from('.leaves img', { scale: 0, rotation: -70, duration: 0.9, ease: 'back.out(1.5)', stagger: 0.075, delay: 0.15 });
  gsap.from('.round', { scale: 0, rotation: 60, duration: 1, ease: 'back.out(1.4)', delay: 0.85 });

  /* every dish drops from above and the plate gives a little under it. It stays large while you read about it, then makes room for the next */
  $$('.dish').forEach((d, n) => {
    const its = $$(`.it[data-for=${d.id}]`); if (!its.length) return;
    const l = gsap.timeline({ scrollTrigger: { trigger: d, start: phone ? 'top 96%' : 'top 82%', end: phone ? 'bottom 62%' : 'bottom 50%', scrub: 0.5, invalidateOnRefresh: true } });
    its.forEach((e, i) => {
      const at = i * 0.09, big = d.id === 'handia' ? 1.1 : 1.24;
      l.set(e.parentNode, { zIndex: 2 }, 0)
        .fromTo(e, { y: () => -stage.offsetHeight * 1.2, rotation: (n + i) % 2 ? 55 : -55, scale: 1.5 }, { y: 0, rotation: 0, scale: big, duration: 0.33, ease: 'power2.in' }, at)
        .to('#give', { scale: 0.972, duration: 0.03, ease: 'power1.out' }, at + 0.33).to('#give', { scale: 1, duration: 0.05, ease: 'power1.inOut' }, at + 0.36)
        .to(e, { scale: 1, duration: 0.2, ease: 'power1.inOut' }, 0.8).set(e.parentNode, { zIndex: 1 }, 1);
    });
  });
  gsap.fromTo('#plate', { rotation: -7 }, { rotation: 7, ease: 'none', scrollTrigger: through('.meal', { start: 'top top', end: 'bottom bottom' }) });   // it is turned slowly, the way you reach round a plate

  /* rain for the rugda, ants round the rim for the demta, a few drops for the earth before the handia */
  const spell = (e, id, from, to) => gsap.timeline({ scrollTrigger: through(id, phone ? { start: 'top 92%', end: 'bottom 44%' } : {}) }).fromTo(e, from, { ...to, duration: 1, ease: 'none' }, 0)
    .fromTo(e, { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.18, ease: 'none' }, 0.14).to(e, { autoAlpha: 0, duration: 0.18, ease: 'none' }, 0.7);
  spell('.rain', '#rugda', { x: 26, y: -240 }, { x: -26, y: 160 });
  spell('.march', '#demta', { rotation: -110 }, { rotation: 130 });
  gsap.timeline({ scrollTrigger: { trigger: '#handia', start: phone ? 'top 50%' : 'top 22%', end: phone ? 'bottom 72%' : 'bottom 62%', scrub: 0.5 } })
    .fromTo('.drop', { y: 0, scale: 0.6 }, { y: () => stage.offsetHeight * 0.13, scale: 1, duration: 0.45, stagger: 0.16, ease: 'power1.in' }, 0.1)
    .fromTo('.drop', { opacity: 0 }, { keyframes: { opacity: [0, 1, 1, 0] }, duration: 0.45, stagger: 0.16, ease: 'none' }, 0.1);

  /* the last story: the food goes, bite by bite, and the cow comes for the plate */
  gsap.timeline({ scrollTrigger: { trigger: '#after', start: phone ? 'top 80%' : 'top 48%', end: 'bottom bottom', scrub: 0.6, invalidateOnRefresh: true } })
    .to($$('.bite').reverse(), { scale: 0, duration: 0.3, stagger: 0.07, ease: 'back.in(1.6)' }, 0)
    .to('#plate', { scale: 0.7, xPercent: -13, yPercent: phone ? -10 : -13, duration: 0.7, ease: 'power1.inOut' }, 0.45)
    .fromTo('.cow', { autoAlpha: 1, x: () => innerWidth * 0.6 }, { x: 0, duration: 0.8, ease: 'power1.out' }, 0.5)
    .fromTo('.cow', { rotation: 0 }, { rotation: -5, duration: 0.2, yoyo: true, repeat: 1, ease: 'sine.inOut' }, 1.3);
});
if (location.hash.length > 1) { const t = document.getElementById(location.hash.slice(1)); if (t) requestAnimationFrame(() => scrollTo(0, t.getBoundingClientRect().top + scrollY)); }
ScrollTrigger.refresh();
