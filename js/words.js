/* The words of a page, in either language, shared by every page.
   Hindi readers: the short script in the head of each page asks for this file and the Hindi at once, hides the words, and calls early(), so the
   page is in Hindi before the bigger scripts arrive and nobody sees the English go by. English readers never fetch the Hindi. */
const $$ = s => document.querySelectorAll(s);
const KINDS = [
  ['t', e => e.innerHTML, (e, v) => { e.innerHTML = v; }],
  ['ta', e => e.getAttribute('aria-label'), (e, v) => e.setAttribute('aria-label', v)],
  ['talt', e => e.alt, (e, v) => { e.alt = v; }],
];
const EN = new Map(), title = document.title;   // for each element: its English, and what was last put there

/* remember the English as it was written. Runs before the menu draws its beads into the labels */
export function learn() {
  for (const [key, get] of KINDS) for (const e of $$(`[data-${key}]`)) {
    if (!EN.has(e)) EN.set(e, {});
    const o = EN.get(e); if (!o[key]) { const en = get(e); o[key] = { en, now: en }; }
  }
}

/* HI: the Hindi, or null for English. Words already in the right language are left alone, so nothing that moves starts again */
export function turn(HI) {
  learn(); const d = document.documentElement; d.lang = HI ? 'hi' : 'en'; document.title = HI ? HI.title : title;
  for (const [key, , put] of KINDS) for (const e of $$(`[data-${key}]`)) {
    const o = EN.get(e)[key], v = (HI && HI[e.dataset[key]]) || o.en;
    if (v !== o.now) { put(e, v); o.now = v; }
  }
  $$('[data-lang]').forEach(b => { b.innerHTML = HI ? '<span lang="en">English</span>' : '<span lang="hi" class="ds">हिन्दी</span>'; });
  d.classList.remove('wait');
}

export async function early(...files) {
  if (document.readyState === 'loading') await new Promise(go => document.addEventListener('readystatechange', go, { once: true }));
  turn(Object.assign({}, ...files.map(f => f.default)));
}
