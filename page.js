{
const $=s=>document.querySelector(s),calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
const esc=s=>s.replace(/&/g,'&amp;');

// numbers --------------------------------------------------------------
const PAIRS=[['Bear sightings reported','fiscal 2023',24348,'fiscal 2025',50801,'',4],['Rural settlements where half or more are 65+','2019',29.2,'2024',40.2,'%',5]];
$('#pairs').innerHTML=PAIRS.map(([n,a,x,b,y,u,s])=>`<div class="pair"><h3>${n}<sup><a href="#s${s}">${s}</a></sup></h3><div class="r"><span>${a.replace('fiscal ','FY ')}</span><div class="b"><i style="width:${x/y*62}%"></i>${x.toLocaleString('en')}${u}</div><span>${b.replace('fiscal ','FY ')}</span><div class="b now"><i style="width:62%"></i>${y.toLocaleString('en')}${u}</div></div></div>`).join('');

const YR=[[55,3],[64,2],[150,4],[81,2],[77,1],[56,2],[122,2],[56,0],[105,4],[108,2],[53,0],[157,1],[158,2],[88,5],[75,2],[219,6],[85,3],[238,13],[80,6]];
$('#years').innerHTML=YR.map(([n,d],i)=>`<div class="${i==17?'hi':i==18?'part':''}" style="height:${n/238*86}%"><i style="height:${d/n*100}%"></i>${[0,15,17].includes(i)?`<b>${n}</b>`:''}${[0,5,10,15].includes(i)?`<span>${2008+i}</span>`:i==18?'<span style="left:auto;right:0;transform:none">2026 to Nov</span>':''}</div>`).join('');

// hero -----------------------------------------------------------------
const FAM=[['Mori','Nagoya',['someone runs a bath','a shutter rattles shut']],['Sato','Tokyo',['“Tadaima!” Hana is home','Hana sings while she cooks']],['Ito','Sendai',['two brothers argue about baseball','the kettle whistles']],['Abe','Sapporo',['a door slides open','a grandfather coughs and laughs']],['Kudo','Osaka',['dinner, everyone talking at once','plates clatter in the sink']],['Endo','Yokohama',['a baby cries and is carried about','a lullaby, slightly flat']],['Ono','São Paulo',['the breakfast radio','someone calls the dog']],['Kiyo','at home',['Kiyo is up. She doesn’t need waking.']]];
const hero=$('#hero'),hc=hero.getContext('2d'),say=$('#say');
const H={lit:[0,0,0,0,0,0,0,1],on:Array(8).fill(0),used:Array(8).fill(0),p:.12,flee:0,scare:0,from:0,age:Array(8).fill(9),ph:0,t:0,rest:0};
$('#fams').innerHTML=FAM.map((f,i)=>`<button id="fam${i}" data-i="${i}">${f[0]}<small>${f[1]}</small></button>`).join('');
const btn=[...document.querySelectorAll('#fams button')];btn[7].classList.add('on');
function wake(i){const f=FAM[i];if(i==7){say.textContent=f[2][0];return}
 const line=f[2][H.used[i]%2],b=onPath(H.p),d=Math.hypot(b[0]-HOUSES[i][0],b[1]-HOUSES[i][1]),near=d<330,stale=H.used[i]>=2;
 H.used[i]++;H.on[i]=7;H.age[i]=0;btn[i].classList.add('on');for(let k=0;k<7;k++)if(k!=i&&Math.random()<.4)H.used[k]=Math.max(0,H.used[k]-1);
 if(stale)say.textContent=`The ${f[0]} house again. The bear has heard this one, and keeps walking. Try another family.`;
 else if(near){H.flee=3.2;H.scare=.9;H.from=H.p;say.textContent=`${f[0]} house: ${line} tonight in ${f[1]}. The bear stops, then runs for the trees.`}
 else{say.textContent=`${f[0]} house: ${line} tonight in ${f[1]}. The bear hears it, but the house is too far off to stop it. Try one closer.`}
 if(calm){H.lit=H.lit.map((v,k)=>k==i?1:v);if(near&&!stale)H.p=Math.max(.02,H.p-.3);paint()}}
btn.forEach((b,i)=>b.onclick=()=>wake(i));
hero.onclick=e=>{const r=hero.getBoundingClientRect(),x=(e.clientX-r.left)/r.width*1600,y=(e.clientY-r.top)/r.height*900;let m=1e9,k=0;HOUSES.forEach((h,i)=>{const d=Math.hypot(h[0]-x,h[1]-60*h[2]-y);if(d<m){m=d;k=i}});if(m<190)wake(k)};
const paint=()=>village(hc,{pal:PAL.night,t:H.t,lit:H.lit,bear:{p:H.p,ph:H.ph,flee:H.flee>0,up:H.rest>0||H.scare>0},extra:c=>{H.age.forEach((g,i)=>rings(c,i,g));track(c,H.p,{from:H.flee>0?H.from:0,flee:H.flee>0,scared:H.scare>0})}});
function step(dt){H.t+=dt;H.age=H.age.map(g=>g+dt);H.lit=H.lit.map((v,i)=>{if(i==7)return 1;H.on[i]-=dt;if(H.on[i]<=0)btn[i].classList.remove('on');return clamp(v+(H.on[i]>0?4:-.8)*dt)});
 if(H.rest>0){H.rest-=dt;if(H.rest<=0){H.p=.02;say.textContent='It ate and left, and it will remember the way. Here it comes again.'}}
 else if(H.scare>0)H.scare-=dt;
 else if(H.flee>0){H.flee-=dt;if(H.p>.02){H.p=Math.max(.02,H.p-.11*dt);H.ph+=dt*13}}
 else{H.p+=.021*dt;H.ph+=dt*4.4;if(H.p>=1){H.p=1;H.rest=5;say.textContent='The bear has reached Kiyo’s tree. In a dark village, nothing stops it.'}}}
let vis={},last=0;const io=new IntersectionObserver(es=>es.forEach(e=>vis[e.target.id]=e.isIntersecting));
const dc=$('#dawnc').getContext('2d'),dawn=t=>village(dc,{pal:PAL.dawn,t,lit:Array(8).fill(1),fruit:.6,extra:c=>pickers(c,t)});

// film -----------------------------------------------------------------
const fc=$('#film').getContext('2d'),seek=$('#seek'),pp=$('#pp');let ft=0,playing=false,ac=null,startAt=0;
const kcap=()=>Math.max(1,Math.min(2,17/46*1600/$('#film').clientWidth));
const showFilm=()=>{film(fc,ft,kcap());seek.value=ft;$('#tc').textContent=`${Math.floor(ft/60)}:${String(Math.floor(ft%60)).padStart(2,'0')}`};
const mute=()=>{ac?.close();ac=null};
function play(){if(ft>=FILM-.1)ft=0;playing=true;pp.textContent='Pause';startAt=performance.now()-ft*1000;try{ac=new AudioContext();score(ac,ft)}catch{ac=null}}
function pause(){playing=false;pp.textContent=ft>=FILM-.1?'Play again':'Play the film';mute()}
pp.onclick=()=>playing?pause():play();
$('#film').onclick=()=>pp.click();
seek.oninput=()=>{const was=playing;if(was)pause();ft=+seek.value;showFilm()};
seek.onchange=()=>{};

function loop(now){const dt=Math.min(.05,(now-last)/1000);if(now-last>=30){last=now;
  if(!calm&&vis.hero&&!playing){step(dt);paint()}
  if(run&&(vis.off||vis.on)&&!playing){nt+=dt;twice(nt%LOOP)}
  if(!calm&&vis.dawnc)dawn(now/1000);
  if(playing){ft=Math.min(FILM,(now-startAt)/1000);showFilm();if(ft>=FILM)pause()}}
 requestAnimationFrame(loop)}

// the same night, off and on -------------------------------------------
const oc=$('#off').getContext('2d'),nc=$('#on').getContext('2d'),LOOP=17;let nt=0,run=!calm;
const WAKE=[[1,4],[0,5.6],[2,5],[5,6.2],[4,6.8],[6,7.4],[3,8]];
function twice(t){const base=[0,0,0,0,0,0,0,1],walk=t=>lerp(.02,1,clamp(t/12.4));
 const p1=walk(t),done=t>12.4;village(oc,{pal:PAL.night,t:nt,lit:base,fruit:1-.85*ease(t,12.6,16),bear:{p:p1,ph:done?1:t*5,up:done},extra:c=>track(c,p1)});
 const lit=[...base];WAKE.forEach(([i,w])=>lit[i]=ease(t,w,w+.3));const top=walk(4),p2=t<4?walk(t):t<5?top:lerp(top,0,clamp((t-5)/5)),gone=t>10;
 village(nc,{pal:PAL.night,t:nt,lit,bear:gone?null:{p:p2,ph:t<4?t*5:t<5?1:t*13,up:t>4&&t<5,flee:t>=5},extra:c=>{WAKE.forEach(([i,w])=>rings(c,i,t-w));if(!gone)track(c,p2,{flee:t>=5,from:t>=5?top:0,scared:t>4&&t<5})}});
 const A=t<4?'The bear comes out of the trees.':t<12.4?'Nothing stops it. It walks past seven dark houses.':'It eats beside Kiyo’s door, and learns to come back.',B=t<4?'The bear comes out of the trees.':t<5?'Hana gets home in Tokyo. Her old house wakes. The bear stops.':t<10?'More houses wake behind it. The way uphill stays open, so it runs.':'The bear is gone. The fruit is still there, ready for picking day.';
 if($('#offt').textContent!=A)$('#offt').textContent=A;if($('#ont').textContent!=B)$('#ont').textContent=B}
$('#again').onclick=()=>{run=!run;$('#again').textContent=run?'Pause':'Play the night'};$('#again').textContent=run?'Pause':'Play the night';
$('#restart').onclick=()=>{nt=0;run=true;$('#again').textContent='Pause'};

// how it works ---------------------------------------------------------
$('#flat').innerHTML=[0,1,2,3].map(r=>[0,1].map(k=>`<rect x="${56+k*106}" y="${112+r*84}" width="86" height="54" fill="${(r+k)%3?'#1d4350':'#c9b98a'}"/>`).join('')).join('');
const ST=[['A family lives its evening','Hana gets home in Tokyo and turns on the light. A small hub she agreed to notices simple things: a light, a kettle, a door. It has no camera and no open microphone.'],
['The moment travels','What leaves her flat is one event: “light on, 21:14”. Never a stream. The old house answers it with a short sound the family recorded for it, such as Hana saying “Tadaima”. Each clip plays once and is deleted. Houses wake only when a bear is near, so a few new clips a week are enough.'],
['The forest edge listens','Heat cameras and ground sensors between the trees and the first field pick out a bear and guess its path. They face the fields, and there are none in or pointed at any home. Until then every house stays quiet. Fear is a limited supply, so the system spends it only when it matters.'],
['The right house wakes','The conductor, a small AI in the village, picks something a family is doing right now, and the house that stands between the bear and Kiyo. The lamp glows, a voice comes from the kitchen, footsteps cross the floor, a shutter rattles, woodsmoke drifts. As the bear moves, the next house picks it up. The way uphill stays dark and open.'],
['And sometimes it’s true','A voice that never means anything stops working. So on some nights a warden and dog really are there. In October, families are called home to pick the fruit. The threat stays honest, and the reward is gone.']];
const G=[...document.querySelectorAll('#how .g')];let cur=0,auto=!calm;
$('#steps').innerHTML=ST.map((s,i)=>`<button id="st${i}">${s[0]}</button>`).join('');
const show=i=>{cur=i;G.forEach(g=>g.classList.toggle('on',+g.dataset.s<=i));ST.forEach((_,k)=>$('#st'+k).setAttribute('aria-pressed',k==i));$('#steptext').textContent=ST[i][1];const w=$('#how .scroll');w.scrollTo({left:[60,300,1010,640,390][i]/1200*w.scrollWidth-w.clientWidth/2,behavior:calm?'auto':'smooth'})};
ST.forEach((_,i)=>$('#st'+i).onclick=()=>show(i));show(4);
if(calm)$('#how svg').pauseAnimations?.();
const hio=new IntersectionObserver(e=>{if(e[0].isIntersecting&&auto){auto=false;show(0)}},{threshold:.6});hio.observe($('#how svg'));

// toy model ------------------------------------------------------------
// Each bear has fear f of the cue. Empty threats shrink f, real encounters restore it, fruit raises its appetite to return.
function model({cue,vary,real,pick}){let s=7;const R=()=>(s=(s*16807)%2147483647)/2147483647,D=60,B=12,RUN=300,out=Array(D).fill(0);
 for(let r=0;r<RUN;r++){const bears=Array.from({length:B},()=>({f:cue?.82:.08,m:1}));
  for(let d=0;d<D;d++)for(const b of bears){if(R()>.3*b.m*(pick?.6:1))continue;
   if(R()<b.f){b.m=Math.max(.35,b.m*.9)}else{out[d]++;b.m=Math.min(2.2,b.m*(pick?1.02:1.18))}
   if(cue){b.f*=vary?.965:.86;if(real&&R()<1/8)b.f=Math.min(.95,b.f+.4)}}}
 return out.map(v=>v/RUN)}
const smooth=a=>a.map((_,i)=>{const w=a.slice(Math.max(0,i-3),i+4);return w.reduce((x,y)=>x+y)/w.length}),sum=a=>a.reduce((x,y)=>x+y);
const none=model({cue:0}),wolf=model({cue:1});
function chart(){const o={cue:1,vary:$('#vary').checked,real:$('#real').checked,pick:$('#pick').checked},me=model(o),svg=$('#chart'),W=svg.clientWidth||600,HH=380,R=118,X=d=>34+d/59*(W-34-R),Y=v=>340-v/8*310;
 const rows=[['Dark village',none,'#5b7680',4],['Same sound',wolf,'#10303c',4],['Rusuban',me,'#c9411a',8]];
 const line=a=>smooth(a).map((v,i)=>(i?'L':'M')+X(i).toFixed(1)+' '+Y(v).toFixed(1)).join('');
 let ys=rows.map(r=>Y(smooth(r[1])[59])+5),ord=[0,1,2].sort((a,b)=>ys[a]-ys[b]);for(let k=1;k<3;k++)ys[ord[k]]=Math.max(ys[ord[k]],ys[ord[k-1]]+20);
 svg.setAttribute('viewBox',`0 0 ${W} ${HH}`);
 svg.innerHTML=[0,2,4,6].map(v=>`<path d="M34 ${Y(v)}H${W-R}" stroke="#10303c" opacity=".2"/><text class="ax" x="4" y="${Y(v)+5}">${v}</text>`).join('')+[1,20,40,60].map(d=>`<text class="ax" x="${X(d-1)}" y="368" text-anchor="middle">${d==1?'Night 1':d}</text>`).join('')+rows.map((r,i)=>`<path d="${line(r[1])}" fill="none" stroke="${r[2]}" stroke-width="${r[3]}" stroke-linejoin="round"/><text x="${W-R+8}" y="${ys[i]}" style="fill:${i==2?'#a02f0e':r[2]}">${r[0]}</text>`).join('')+`<text class="ax" x="34" y="14">Illustrative model: bears reaching the houses each night</text>`;
 const n=a=>Math.round(sum(a)),off=['vary','real','pick'].filter(k=>!o[k]).length;
 $('#res').innerHTML=`In our imaginary village, bears reach the houses <b>${n(me)} times</b> in 60 nights with ${off==3?'nothing but a loudspeaker':off?'this version of Rusuban':'all of Rusuban'}, ${n(wolf)} with one repeated sound and ${n(none)} in the dark. ${off?'Take a part away and the idea weakens.':'Now switch parts off.'}`}
for(const k of['vary','real','pick'])$('#'+k).onchange=chart;const ro=new ResizeObserver(chart);ro.observe($('#chart').parentElement);chart();

// sources --------------------------------------------------------------
const SRC=[['Environment Ministry, bear injuries and deaths by year, provisional, 4 December 2026 (in Japanese)','https://www.env.go.jp/nature/choju/effort/effort12/injury-qe.pdf'],
['The Star/Yomiuri, sightings and culls in fiscal 2025','https://www.thestar.com.my/aseanplus/aseanplus-news/2026/05/13/50000-bear-sightings-in-past-year'],
['The Nation, bear casualties and the public-safety designation','https://www.nationthailand.com/news/world/40067088'],
['Environment Ministry, bear sightings by prefecture, provisional (in Japanese)','https://www.env.go.jp/nature/choju/effort/effort12/syutubotu.pdf'],
['Land Ministry and Internal Affairs Ministry, survey of settlements in depopulated areas, 2025 (in Japanese)','https://www.mlit.go.jp/kokudoseisaku/content/001903319.pdf'],
['Statistics Bureau of Japan, 2023 Housing and Land Survey (in Japanese)','https://www.stat.go.jp/data/jyutaku/2023/pdf/g_kekka.pdf'],
['“The range of large terrestrial mammals has expanded into human-dominated landscapes in Japan”','https://library.kab.ac.ug/Record/doaj-art-7cd2fdd766f64c7eaa7c80c70de3af51/Description'],
['South China Morning Post, Shimane study of 651 bears','https://www.scmp.com/news/asia/east-asia/article/3342841/japan-bear-intrusions-driven-fruit-not-hunger-study-finds'],
['Ambio, “Human dimensions of Asiatic black bear presence in Akita City, Japan”, 2026','https://link.springer.com/article/10.1007/s13280-026-02497-6'],
['Asia News Network/Yomiuri, sightings, and hunter numbers from the ministry','https://asianews.network/?p=237069'],
['Nippon.com, “Understanding and Dealing with Japan’s Bear Crisis”','https://www.nippon.com/en/in-depth/d01186/'],
['NPR, troops deployed to Akita, November 2025','https://www.npr.org/2025/11/06/nx-s1-5600582/japan-bear-attacks'],
['CBS News, demand for Monster Wolf robots','https://www.cbsnews.com/amp/news/monster-wolf-robots-scare-bears-japan/'],
['Toyama TV, sound-barrier trial in Nanto (in Japanese)','https://news.yahoo.co.jp/articles/597b13b28eb33a2096b89fb05b19f5e89baf2479'],
['Yamanashi Prefecture, wildlife damage results (in Japanese)','https://www.pref.yamanashi.jp/documents/89105/h30chojugai3.pdf'],
['“Aversive conditioning increases short-term wariness but does not change habitat use in black bears”','https://www.ncbi.nlm.nih.gov/pmc/articles/PMC10760891/'],
['Manlick and others, “Fear of humans disrupts trophic interactions that underpin animal-mediated ecosystem functions”, Current Biology, June 2026','https://research.fs.usda.gov/download/treesearch/80689.pdf'],
['Iwate University, on Junpei Yamashita’s voice and bell study, 2025 (in Japanese)','https://www.iwate-u.ac.jp/info/news/2025/09/006937.html'],
['UC Santa Cruz, “landscape of fear” playback study, 2019','https://news.ucsc.edu/2019/07/landscape-of-fear/'],
['PLoS ONE, playback study on random timing and changed signals','https://doi.org/10.1371/journal.pone.0014549'],
['NZCity/ABC, bears moving close to town, July 2026','https://home.nzcity.co.nz/news/article.aspx?id=449677&fm=psp%2Ctsf'],
['ITmedia, on Zojirushi’s watch-over kettle service (in Japanese)','https://www.itmedia.co.jp/pcuser/spv/2304/20/news077.html']];
$('#srcl').innerHTML=SRC.map(([n,u],i)=>`<li id="s${i+1}"><a href="${esc(u)}">${n}</a>${[1,2,3,4,5,6,12,13,17,18].includes(i+1)?' <b>(read)</b>':''}</li>`).join('');

// start ----------------------------------------------------------------
const first=()=>{paint();if(!run||!nt)twice(calm?16.5:nt);dawn(3);if(!playing){film(fc,ft||1.2,kcap())}};
io.observe(hero);io.observe($('#off'));io.observe($('#on'));io.observe($('#dawnc'));first();document.fonts?.ready.then(first);requestAnimationFrame(loop);
}
