/* The woven frame goes on the way it would by hand: two threads set off from opposite corners, run along two sides each
   and meet, one whole stitch at a time. Without this script, or with motion turned off, the frame is simply there. */
export function sew(el) {
  let last = '';
  return p => {   // p: how much of the frame is done, from 0 to 1
    if (p >= 1) { el.classList.remove('sewing'); el.style.removeProperty('--sa'); el.style.removeProperty('--sb'); last = ''; return; }
    const w = el.offsetWidth, h = el.offsetHeight, stitch = Math.max(4, parseFloat(getComputedStyle(el).borderTopWidth) * 0.35), at = Math.round(p * (w + h) / stitch) * stitch;
    const now = `${Math.min(at, w).toFixed(1)}px ${Math.max(0, at - w).toFixed(1)}px`; if (now === last) return; last = now;
    const [a, b] = now.split(' '); el.classList.add('sewing'); el.style.setProperty('--sa', a); el.style.setProperty('--sb', b);
  };
}
