/* The painted frame goes on the way it would by hand: two black lines set off from opposite corners, run along two sides each
   and meet, and the colour is filled in behind them. Without this script, or with motion turned off, the frame is simply there.
   The strips themselves are in css/site.css, .coat: here they are only slid into view. */
const SOFT = 26, BEHIND = 0.22;   // the wet end of the stroke in px, and how long the colour waits for the line
const SIDES = [['t', 'X', -1], ['r', 'Y', -1], ['b', 'X', 1], ['l', 'Y', 1]], within = v => Math.min(1, Math.max(0, v));

function coat(el) {
  const c = document.createElement('span'); c.className = 'coat'; c.setAttribute('aria-hidden', 'true');
  c.innerHTML = ['c', 'k'].map(k => SIDES.map(([s]) => `<i class="${s} ${k}"><b></b></i>`).join('')).join('');   // the colour, then the black line over it
  el.append(c); return c;
}
export function brush(el) {
  return p => {   // p: how much of the frame is done, from 0 to 1
    let c = el.querySelector(':scope>.coat'); const done = p >= 1;
    if (!c) { if (done) return; c = coat(el); }
    const w = el.offsetWidth + SOFT, h = el.offsetHeight + SOFT, edge = getComputedStyle(el).borderTopWidth, f = parseFloat(edge), go = 1 - BEHIND;
    if (c.edge !== edge) c.style.setProperty('--f', c.edge = edge);   // the width the browser really gives the frame, in whole screen pixels, so no seam shows where two strips meet
    const run = q => { const at = within(q) * (w + h), a = within(at / w), d = within((at - w - f) / (h - 2 * f)); return [a, d, a, d]; };   // how far along the first side, then along the next
    const far = done ? Array(8).fill(1) : [...run((p - BEHIND) / go), ...run(p / go)];
    [...c.children].forEach((i, n) => {
      const [, axis, way] = SIDES[n % 4], x = (1 - far[n]) * way * 100;
      i.style.transform = `translate${axis}(${x.toFixed(3)}%)`; i.firstChild.style.transform = `translate${axis}(${(-x).toFixed(3)}%)`;
    });
    el.classList.add('coated'); el.classList.toggle('wet', !done);
  };
}
