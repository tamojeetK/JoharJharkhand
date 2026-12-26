/* The painted frame goes on the way it would by hand: two black lines set off from opposite corners, run along two sides each
   and meet, and the colour is filled in behind them. Without this script, or with motion turned off, the frame is simply there. */
const SOFT = 26, BEHIND = 0.22;   // the wet end of the stroke in px, and how long the colour waits for the line
const VARS = ['--la', '--lb', '--ca', '--cb'], within = v => Math.min(1, Math.max(0, v));

export function brush(el) {
  return p => {   // p: how much of the frame is done, from 0 to 1
    if (p >= 1) { el.classList.remove('wet'); VARS.forEach(k => el.style.removeProperty(k)); return; }
    const w = el.offsetWidth + SOFT, h = el.offsetHeight + SOFT, go = 1 - BEHIND;
    const run = q => { const at = within(q) * (w + h); return [Math.min(at, w), Math.max(0, at - w)]; };
    [...run(p / go), ...run((p - BEHIND) / go)].forEach((v, i) => el.style.setProperty(VARS[i], `${v.toFixed(1)}px`));
    el.classList.add('wet');
  };
}
