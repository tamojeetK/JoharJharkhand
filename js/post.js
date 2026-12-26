/* The written side of a postcard: a small stamp with a motif, and a postmark with the name of the stop curved round it.
   At the end, a whole postcard to stand in for a place that has no photo yet. */
const MOTIF = {
  flower: '<path d="M32 58V38" stroke="#FFFEF8"/><path d="M32 40C18 40 12 32 12 23c12 0 20 6 20 17zM32 40c14 0 20-8 20-17-12 0-20 6-20 17z" fill="#FFFEF8" fill-opacity=".85"/><path d="M32 39c-8-8-7-17 0-24 7 7 8 16 0 24z" fill="#FFC600"/>',
  falls: '<path d="M10 22h16v36M54 22H42v36" stroke="#FFFEF8"/><path d="M30 20v34M34 18v38M38 20v34" stroke="#FFC600"/><path d="M12 62q5-5 10 0t10 0 10 0 10 0" stroke="#FFFEF8"/>',
  pine: '<path d="M32 60v-8" stroke="#FFFEF8"/><path d="M32 12l10 15h-5l9 12h-6l10 14H14l10-14h-6l9-12h-5z" fill="#FFFEF8" fill-opacity=".9"/><circle cx="50" cy="18" r="5" fill="#FFC600"/>',
  wheel: '<circle cx="32" cy="38" r="20" stroke="#FFC600"/><circle cx="32" cy="38" r="11" stroke="#FFFEF8"/><circle cx="32" cy="38" r="3.5" fill="#FFC600"/><path d="M32 14v13M32 49v13M8 38h13M43 38h13M15 21l9 9M40 46l9 9M15 55l9-9M40 30l9-9" stroke="#FFC600"/>',
  river: '<path d="M8 30l12-14 10 11 8-8 18 20" stroke="#FFFEF8"/><path d="M8 44q6-6 12 0t12 0 12 0 12 0M8 53q6-6 12 0t12 0 12 0 12 0M8 62q6-6 12 0t12 0 12 0 12 0" stroke="#FFC600"/>',
  scroll: '<path d="M16 18h32v38H16z" fill="#FFFEF8" fill-opacity=".92"/><path d="M12 16h40M12 58h40" stroke="#FFC600" stroke-width="5"/><path d="M22 48q5-5 10 0t10 0M32 26a3 3 0 1 0 .1 0M32 33v7M26 34l6 2 6-3" stroke="#B84A27"/>',
};
let holes = ''; for (let i = 0; i < 6; i++) holes += `M${6 + i * 11.6 - 3} 0a3 3 0 0 0 6 0M${6 + i * 11.6 - 3} 82a3 3 0 0 1 6 0`; for (let i = 0; i < 7; i++) holes += `M0 ${6 + i * 11.7 - 3}a3 3 0 0 1 0 6M70 ${6 + i * 11.7 - 3}a3 3 0 0 0 0 6`;
export const stamp = m => `<svg class="st" viewBox="0 0 70 82" aria-hidden="true"><path d="M0 0h70v82H0z" fill="#F6F1E3"/><path d="${holes}" fill="#FFFEF8"/><path d="M6 6h58v70H6z" fill="#B84A27"/><path d="M9.500 9.500h51v63h-51z" stroke="#E8C88A" stroke-width=".8" stroke-dasharray="2.500 2"/><g transform="translate(3 3)" stroke-width="2.200" stroke-linecap="round" stroke-linejoin="round">${MOTIF[m] || ''}</g></svg>`;
export const postmark = (name, id) => `<svg class="pm" viewBox="0 0 150 100" aria-hidden="true" stroke-width="1.600"><circle cx="50" cy="50" r="46"/><circle cx="50" cy="50" r="29"/><path id="pm${id}" d="M50 50m-35.500 0a35.500 35.500 0 1 1 71 0a35.500 35.500 0 1 1-71 0" stroke="none"/><text><textPath href="#pm${id}" startOffset="25%" text-anchor="middle">${name}</textPath></text><path d="M36 58c4-12 24-12 28 0M50 34v14M44 40l6-6 6 6M97 32q12-7 24 0t26 0M99 46q12-7 24 0t24 0M99 60q12-7 24 0t24 0"/></svg>`;

let count = 0;
export const postcard = (c, alt) => `<div class="pc"${alt ? ` role="img" aria-label="${alt}"` : ' aria-hidden="true"'}><p class="words">${c.say}</p><i class="crease"></i><i class="big" style="background-image:url(${c.stamp})"></i>${postmark(c.from, 'c' + count++)}<p class="to">${c.to.map(t => `<span>${t}</span>`).join('')}</p></div>`;
