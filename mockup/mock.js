/* Mockup behaviour only: fits the wordmark, draws the lists, opens a strip, switches a route.
   Scroll motion and the 3D terrain come after sign-off. */
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const phone=matchMedia('(max-width:720px)');

/* wordmark: each letter has its own width, like warp threads under different tension */
const LET=[['J',75],['H',92],['A',75],['R',112],['K',75],['H',108],['A',75],['N',98],['D',80]];
const word=$('.word');
word.innerHTML='<span class="ln">'+LET.slice(0,4).map(l=>`<span aria-hidden="true" style="font-stretch:${l[1]}%">${l[0]}</span>`).join('')+'</span><span class="ln">'+LET.slice(4).map(l=>`<span aria-hidden="true" style="font-stretch:${l[1]}%">${l[0]}</span>`).join('')+'</span>';
function fit(el,w){el.style.fontSize='100px';const k=w/el.getBoundingClientRect().width;el.style.fontSize=(100*k)+'px'}
function fitAll(){
  const w=word.clientWidth,ln=$$('.ln',word);
  ln.forEach(l=>l.style.fontSize='');word.style.fontSize='100px';
  if(phone.matches)ln.forEach(l=>{l.style.display='inline-block';fit(l,w);l.style.display='block'});
  else word.style.fontSize=100*w/ln.reduce((a,l)=>a+l.getBoundingClientRect().width,0)+'px';
  const t=$('.three');$$('span',t).forEach(s=>{s.style.display='inline-block';fit(s,t.clientWidth);s.style.display='block'});
}
document.fonts.ready.then(fitAll);addEventListener('resize',fitAll);

/* places */
const CC={by4:['CC BY 4.0','https://creativecommons.org/licenses/by/4.0'],by3:['CC BY 3.0','https://creativecommons.org/licenses/by/3.0'],sa4:['CC BY-SA 4.0','https://creativecommons.org/licenses/by-sa/4.0'],sa3:['CC BY-SA 3.0','https://creativecommons.org/licenses/by-sa/3.0'],cc0:['CC0','https://creativecommons.org/publicdomain/zero/1.0/']};
const credit=c=>{if(!c)return 'Photo credit goes here';const[what,who,lic,file]=c;return `${what}. Photo: <a href="https://commons.wikimedia.org/wiki/File:${encodeURIComponent(file.replace(/ /g,'_'))}">${who}</a>, <a href="${CC[lic][1]}">${CC[lic][0]}</a>`};
const strips=$('#strips'),crs=$('#crs'),say=i=>crs.innerHTML=credit(PLACES[i].cr);
strips.innerHTML=PLACES.map((p,i)=>`<article class="strip${i===0?' on':''}" style="--c:${p.c};--ct:${p.t||'var(--cloth)'}">
${p.img?`<img src="img/${p.img}" alt="${p.alt}" loading="lazy" style="object-position:${p.pos||'50% 50%'}">`:`<div class="ph" data-image-slot="${p.n.toLowerCase()}"><b>Photo needed</b>${p.alt}</div>`}
<button type="button" aria-expanded="${i===0}" aria-label="Show ${p.n}"><span>${p.n}</span></button>
<div class="info"><h3>${p.n}</h3><div><p>${p.d}</p><p><a href="#land">See ${p.n} on the map</a></p><p class="cr">${credit(p.cr)}</p></div></div></article>`).join('');
say(0);
strips.addEventListener('click',e=>{const b=e.target.closest('.strip>button');if(!b)return;
  $$('.strip',strips).forEach((s,i)=>{const on=s===b.parentNode;if(on)say(i);s.classList.toggle('on',on);$('button',s).setAttribute('aria-expanded',on)});$('.info a',b.parentNode).focus({preventScroll:true})});
$$('#places .chips button').forEach(b=>b.onclick=()=>{$$('#places .chips button').forEach(x=>x.setAttribute('aria-pressed',x===b));
  const k=b.dataset.k,l=$$('.strip',strips);let first=null;l.forEach((s,i)=>{const hit=!k||PLACES[i].k.includes(k);s.hidden=!hit;if(hit&&!first)first=s});
  say(l.indexOf(first));l.forEach(s=>{const on=s===first;s.classList.toggle('on',on);$('button',s).setAttribute('aria-expanded',on)})});

/* map: positions are percent of each map image */
const AT={Ranchi:[49.9,49.4,43.6,51],Netarhat:[23.3,48.9,19.9,46.2],Betla:[21.3,41,19.1,36.4],'Hundru Falls':[57.8,45.7,51.5,48.3],'Dassam Falls':[54.7,55,47.2,57.3],Hazaribagh:[48.7,33,45.1,33.1],Deoghar:[75.8,18.4,73.9,20.8],Jamshedpur:[74.8,62.2,64.3,68],Dalma:[75.1,57.9,65,64.4],Seraikela:[68.9,66.5,58.3,71.3],Dumka:[88.7,21.5,86.1,26.7],Parasnath:[66.6,29.1,62.3,32.7],'Lodh Falls':[16.9,50.6,14.2,46.6],Patratu:[48.1,43.4,42.9,44.3],Isko:[48.7,37.4,44.3,37.9],Maluti:[97.2,21.8,94.6,29.1]};
const SIDE={Jamshedpur:'r',Dalma:'r',Seraikela:'l','Hundru Falls':'r','Dassam Falls':'r','Lodh Falls':'l',Netarhat:'r',Betla:'l',Patratu:'l',Isko:'r'};
const ROUTES=[
 {n:'The high edge',s:['Ranchi','Netarhat','Lodh Falls','Betla'],d:['Start here by air, rail or road.','150 km from Ranchi, 3,500 ft up. Watch the sun go down at Magnolia Point.','60 km from Netarhat, in the forest.','A national park of about 232 sq km. Stop at Suga Bandh on the way.']},
 {n:'Falls around Ranchi',s:['Ranchi','Hundru Falls','Dassam Falls'],d:['Use the city as your base.','The Subarnarekha drops 98 m here.','About 40 km from Ranchi, on the Kanchi river. Fullest from July to September.']},
 {n:'Elephants and masks',s:['Ranchi','Dalma','Jamshedpur','Seraikela'],d:['Leave from the capital.','100 km from Ranchi. An elephant sanctuary since 1975.','30 km from Dalma, with Dimna lake 13 km out of town.','Home of the masked Seraikela Chhau.']}];
const pins=$('#pins'),thread=$('#thread'),routes=$('#routes'),ticket=$('#ticket');let cur=0;
function drawRoute(i){cur=i;const r=ROUTES[i],o=phone.matches?2:0,P=n=>[AT[n][o],AT[n][o+1]],side=n=>o&&n==='Lodh Falls'?'b':SIDE[n]||'t';
  pins.innerHTML=Object.keys(AT).map(n=>{const on=r.s.includes(n),[x,y]=P(n);return `<span class="pin ${on?'':'off'} ${side(n)}" style="left:${x}%;top:${y}%"><span>${n}</span></span>`}).join('');
  const p=r.s.map(P);let d=`M${p[0]}`;for(let k=1;k<p.length;k++){const[a,b]=p[k-1],[c,e]=p[k],q=(c-a)*.12,w=(e-b)*.12;d+=`Q${(a+c)/2+w*2.2},${(b+e)/2-q*1.1} ${c},${e}`}
  thread.innerHTML=`<path d="${d}" class="sh"/><path d="${d}" class="ba"/><path d="${d}" class="st"/>`;
  $$('button',routes).forEach((b,k)=>b.setAttribute('aria-pressed',k===i));
  ticket.innerHTML=`<div><h3>${r.n}</h3><a class="btn" href="#places">Plan this route</a></div><ol>${r.s.map((n,k)=>`<li><b>${n}</b>${r.d[k]}</li>`).join('')}</ol>`}
routes.innerHTML=ROUTES.map((r,i)=>`<button type="button" data-i="${i}">${r.n}</button>`).join('');
routes.onclick=e=>{const b=e.target.closest('button');if(b)drawRoute(+b.dataset.i)};
drawRoute(0);phone.addEventListener('change',()=>{drawRoute(cur);fitAll()});

/* the year: [name, note, first month, last month, kind]; a run past December wraps */
const YEAR=[['Cool, clear days','Best for Ranchi, Deoghar and walking',10,3,'s'],['Waterfalls at their fullest','Dassam and the falls around Ranchi',7,9,'s'],['Fog on the Dalma hills','Seen from Dimna lake',11,2,'s'],
 ['Sarhul','The festival of flowers, at the start of spring',3,4],['Chhau at Chaitra Parva','Masked dance in Seraikela',3,4],['Shravani Mela','A month of pilgrims at Baidyanath temple, Deoghar',7,8],['Karma','Late in the monsoon',8,9],['Sohrai','After the harvest, when walls are painted',10,11]];
const M='Jan Feb Mar Apr May Jun Jul Aug Sep Oct Nov Dec'.split(' ');
const cal=$('#cal'),c0=()=>phone.matches?1:2;
function drawYear(){const o=c0(),ini=phone.matches;cal.innerHTML=M.map((m,i)=>`<span class="m" style="grid-column:${i+o}">${ini?m[0]:m}</span>`).join('')+YEAR.map(([n,t,a,b,k])=>{
  const seg=(x,y)=>`<span class="bar ${k||''}" style="grid-column:${x-1+o}/${y+o}"></span>`,r=a<=b?seg(a,b):seg(1,b)+seg(a,12);
  return `<div class="rule"></div><div class="n"><b>${n}</b><small>${t}. ${M[a-1]} to ${M[b-1]}.</small></div>${r.replace(/style="/g,'style="grid-row:auto;')}`}).join('')}
drawYear();phone.addEventListener('change',drawYear);

/* credits for the three photo windows in the opening sentence */
$('#crw').innerHTML='Photos: '+[['Patratu','TribhuwanKumar','sa4','Patratu valley.jpg'],['Dassam Falls','Kingshuk Mondal','by4','Dassam Falls, Jharkhand, India 02.jpg'],['painted house','Shreyashprashu','sa4','Sohrai wall painting jharkhand India.jpg']].map(a=>credit(a).replace('. Photo:',',')).join('; ');

/* distances: the thread is as long as the road */
const FAR=[['Patratu Valley',40],['Dassam Falls',40],['Jonha Falls',40],['McCluskieganj',60],['Dalma',100],['Netarhat',150],['Deoghar',240]];
$('#rows').innerHTML=FAR.map(([n,k])=>`<li><b>${n}</b><i style="--w:${(k/240*82).toFixed(1)}%"><em>${k} km</em></i></li>`).join('');
