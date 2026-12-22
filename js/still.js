/* Used only when the browser has no WebGL: the same routes drawn over a still picture of the map.
   Positions are percent of each picture: desktop x, y, then phone x, y. */
import { ROUTES } from './data.js';
const AT = { Ranchi: [49.9, 49.4, 43.6, 51], Netarhat: [23.3, 48.9, 19.9, 46.2], Betla: [21.3, 41, 19.1, 36.4], 'Hundru Falls': [57.8, 45.7, 51.5, 48.3], 'Dassam Falls': [54.7, 55, 47.2, 57.3], Hazaribagh: [48.7, 33, 45.1, 33.1], Deoghar: [75.8, 18.4, 73.9, 20.8], Jamshedpur: [74.8, 62.2, 64.3, 68], Dalma: [75.1, 57.9, 65, 64.4], Seraikela: [68.9, 66.5, 58.3, 71.3], Dumka: [88.7, 21.5, 86.1, 26.7], Parasnath: [66.6, 29.1, 62.3, 32.7], 'Lodh Falls': [16.9, 50.6, 14.2, 46.6], Patratu: [48.1, 43.4, 42.9, 44.3], Isko: [48.7, 37.4, 44.3, 37.9], Maluti: [97.2, 21.8, 94.6, 29.1], 'Dimna Lake': [76.6, 59.5, 66.0, 65.8] };
const SIDE = { Jamshedpur: 'r', Dalma: 'r', Seraikela: 'l', 'Hundru Falls': 'r', 'Dassam Falls': 'r', 'Lodh Falls': 'l', Netarhat: 'r', Betla: 'l', Patratu: 'l', Isko: 'r', Maluti: 'l', 'Dimna Lake': 'r' };

export function drawStill(route, hot, name) {
  const o = matchMedia('(max-width:720px)').matches ? 2 : 0, r = ROUTES[route], P = n => [AT[n][o], AT[n][o + 1]];
  document.getElementById('pins').innerHTML = Object.keys(AT).map(n => {
    const [x, y] = P(n), side = o && n === 'Lodh Falls' ? 'b' : SIDE[n] || 't';
    return `<span class="pin ${side}${r.s.includes(n) ? '' : ' off'}${n === hot ? ' hot' : ''}" style="left:${x}%;top:${y}%"><b>${name(n)}</b></span>`;
  }).join('');
  const p = r.s.map(P); let d = `M${p[0]}`;
  for (let k = 1; k < p.length; k++) { const [a, b] = p[k - 1], [c, e] = p[k]; d += `Q${(a + c) / 2 + (e - b) * .26},${(b + e) / 2 - (c - a) * .13} ${c},${e}`; }
  document.getElementById('thread').innerHTML = ['sh', 'ba', 'st'].map(c => `<path d="${d}" class="${c}"/>`).join('');
}
