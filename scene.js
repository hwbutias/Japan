// Drawing code for the village, the characters and the film. Everything is drawn on a 1600x900 stage.
const TAU=Math.PI*2,clamp=(v,a=0,b=1)=>Math.max(a,Math.min(b,v)),lerp=(a,b,t)=>a+(b-a)*t;
const ease=(t,a,b)=>{t=clamp((t-a)/(b-a));return t*t*(3-2*t)};
const hex=h=>[1,3,5].map(i=>parseInt(h.slice(i,i+2),16));
const mix=(a,b,t)=>{a=hex(a);b=hex(b);return'#'+a.map((v,i)=>Math.round(lerp(v,b[i],clamp(t))).toString(16).padStart(2,'0')).join('')};
const rnd=s=>{const x=Math.sin(s*127.1+11.7)*43758.5453;return x-Math.floor(x)};
const DISPLAY='"Shippori Mincho B1","Hiragino Mincho ProN","Noto Serif CJK JP",Georgia,serif',BODY='"Zen Kaku Gothic New","Hiragino Sans","Noto Sans CJK JP",sans-serif';

const PAL={
 dusk:{s0:'#2d5f7d',s1:'#f2a27c',far:'#6f8fa0',mid:'#3f6b7a',tree:'#1f4a57',tree2:'#17404c',g0:'#6d8a72',g1:'#39615c',line:'#a5b48c',roof:'#5d7472',roofL:'#93a393',wood:'#2c2b2c',shut:'#33505a',moon:0,sun:0},
 night:{s0:'#0f3442',s1:'#3b8091',far:'#2c6576',mid:'#1c4c5c',tree:'#0f3441',tree2:'#0b2a36',g0:'#1f5159',g1:'#0e3440',line:'#3d7a7e',roof:'#28505c',roofL:'#5d8a90',wood:'#0c2029',shut:'#1a3e4b',moon:1,sun:0},
 dawn:{s0:'#f9cdb6',s1:'#ffe9c4',far:'#e3a99b',mid:'#a98f95',tree:'#4d6f6c',tree2:'#3a5f5e',g0:'#c9b877',g1:'#8d9a62',line:'#efe0a0',roof:'#8a7a66',roofL:'#c4ae8c',wood:'#54392c',shut:'#7d8f8c',moon:0,sun:1}};
const pal=(a,b,t)=>{const A=PAL[a],B=PAL[b],o={};for(const k in A)o[k]=typeof A[k]=='number'?lerp(A[k],B[k],t):mix(A[k],B[k],t);return o};

// x, y, scale
const HOUSES=[[330,590,.72],[630,602,.76],[930,592,.72],[1205,588,.74],[165,752,1.02],[520,770,1.08],[880,768,1.05],[1255,790,1.28]];
const PATH=[[455,520],[470,600],[690,650],[790,668],[1020,662],[1075,720],[1090,820],[1390,838]];
const TREE=[1470,812];
function onPath(p){p=clamp(p)*(PATH.length-1);const i=Math.min(PATH.length-2,Math.floor(p)),f=p-i,a=PATH[i],b=PATH[i+1];return[lerp(a[0],b[0],f),lerp(a[1],b[1],f),b[0]>=a[0]?1:-1]}

function lin(c,x0,y0,x1,y1,...st){const g=c.createLinearGradient(x0,y0,x1,y1);st.forEach((s,i)=>g.addColorStop(i/(st.length-1),s));return g}
function ridge(c,pts,fill){c.beginPath();c.moveTo(pts[0][0],1200);c.lineTo(...pts[0]);for(let i=1;i<pts.length-1;i++)c.quadraticCurveTo(...pts[i],(pts[i][0]+pts[i+1][0])/2,(pts[i][1]+pts[i+1][1])/2);c.lineTo(...pts.at(-1));c.lineTo(pts.at(-1)[0],1200);c.fillStyle=fill;c.fill()}
function cedar(c,x,y,h,col,lit){const w=h*.23;c.fillStyle=col;c.beginPath();c.moveTo(x,y-h);
 for(let i=1;i<=4;i++){c.quadraticCurveTo(x+w*i/4*.5,y-h+h*i/4.4-6,x+w*i/4,y-h+h*i/4.4);c.lineTo(x+w*i/4*.5,y-h+h*i/4.4-3)}
 c.lineTo(x+w*.12,y);c.lineTo(x-w*.12,y);
 for(let i=4;i>=1;i--){c.lineTo(x-w*i/4*.5,y-h+h*i/4.4-3);c.lineTo(x-w*i/4,y-h+h*i/4.4);c.quadraticCurveTo(x-w*i/4*.5,y-h+h*i/4.4-6,x-w*(i-1)/4*.4,y-h+h*(i-1)/4.4)}
 c.fill();if(lit){c.strokeStyle=lit;c.lineWidth=1.5;c.beginPath();c.moveTo(x+1,y-h);c.quadraticCurveTo(x+w*.3,y-h*.6,x+w*.7,y-h*.2);c.stroke()}}

function land(c,P,t=0){
 c.fillStyle=lin(c,0,0,0,560,P.s0,mix(P.s0,P.s1,.35),P.s1);c.fillRect(-400,-300,2400,1500);
 if(P.moon>.02){c.globalAlpha=P.moon;
  for(let i=0;i<60;i++){c.fillStyle='#dff0ec';c.globalAlpha=P.moon*(.25+.6*rnd(i+5));const r=.8+rnd(i)*1.5;c.beginPath();c.arc(rnd(i+90)*1600,rnd(i+300)*330,r,0,TAU);c.fill()}
  c.globalAlpha=P.moon*.35;let g=c.createRadialGradient(1290,150,40,1290,150,230);g.addColorStop(0,'#cfe9e2');g.addColorStop(1,'#cfe9e200');c.fillStyle=g;c.fillRect(1000,-120,600,560);
  c.globalAlpha=P.moon;c.fillStyle='#f6f3dd';c.beginPath();c.arc(1290,150,56,0,TAU);c.fill()}
 c.globalAlpha=1;
 if(P.sun>.02){c.globalAlpha=P.sun;c.fillStyle='#e4501f';c.beginPath();c.arc(1120,lerp(420,250,P.sun),92,0,TAU);c.fill();c.globalAlpha=1}
 // flat print-style clouds
 c.fillStyle=mix(P.s0,P.s1,.6);c.globalAlpha=.55;
 for(const[x,y,w]of[[1040,196,430],[1180,176,300],[620,300,380],[180,330,300],[1360,290,340]]){const X=x+Math.sin(t*.05+x)*18;c.beginPath();c.roundRect(X,y,w,12,6);c.roundRect(X+w*.2,y-11,w*.45,12,6);c.fill()}
 c.globalAlpha=1;
 ridge(c,[[-60,420],[120,330],[280,390],[470,300],[640,400],[830,330],[1010,240],[1130,330],[1290,300],[1460,210],[1640,360],[1700,380]],lin(c,0,220,0,520,P.far,mix(P.far,P.s1,.55)));
 ridge(c,[[-60,480],[140,410],[330,455],[540,390],[760,455],[960,400],[1190,440],[1400,350],[1560,400],[1700,420]],lin(c,0,360,0,560,P.mid,mix(P.mid,P.far,.5)));
 const L=P.moon>.5?mix(P.tree,P.roofL,.55):0;
 for(let i=0;i<74;i++){const x=i*23-30,h=70+rnd(i)*62;cedar(c,x,528+Math.sin(x*.006)*16,h,mix(P.tree,P.mid,.35*rnd(i+7)))}
 for(let i=0;i<60;i++){const x=i*28-20+rnd(i+40)*14,h=62+rnd(i+70)*58;if(Math.abs(x-455)<34)continue;cedar(c,x,552+Math.sin(x*.006)*16,h,P.tree2,L)}
 // terraces
 ridge(c,[[-60,540],[200,552],[500,528],[800,546],[1100,526],[1400,540],[1700,520]],lin(c,0,530,0,900,P.g0,P.g1));
 for(const[y,a]of[[628,.5],[676,.6],[812,.8],[862,.9]]){c.strokeStyle=P.line;c.globalAlpha=a*.6;c.lineWidth=2.5;c.beginPath();c.moveTo(-60,y);c.bezierCurveTo(400,y-26,900,y+30,1700,y-14);c.stroke()}
 c.globalAlpha=.5;c.strokeStyle=P.line;c.lineWidth=2;for(let i=0;i<150;i++){const x=rnd(i+400)*1600,y=640+rnd(i+800)*250,h=6+rnd(i)*8;c.beginPath();c.moveTo(x,y);c.lineTo(x-3,y-h);c.moveTo(x,y);c.lineTo(x+3,y-h);c.stroke()}
 c.globalAlpha=1;
 // rice drying on a rack
 for(const[x,y]of[[700,840],[300,650]]){c.strokeStyle=P.wood;c.lineWidth=4;c.beginPath();c.moveTo(x,y);c.lineTo(x,y-46);c.moveTo(x+120,y);c.lineTo(x+120,y-46);c.moveTo(x-8,y-42);c.lineTo(x+128,y-42);c.stroke();c.fillStyle=P.line;for(let i=0;i<11;i++){c.beginPath();c.moveTo(x+3+i*11,y-45);c.lineTo(x-2+i*11,y-13);c.lineTo(x+11+i*11,y-13);c.fill()}}}

function house(c,x,y,s,L,P,t,seed){
 c.save();c.translate(x,y);c.scale(s,s);
 if(L>.02){c.globalAlpha=L*.55;c.save();c.scale(1,.34);const g=c.createRadialGradient(0,0,20,0,0,210);g.addColorStop(0,'#ffc766');g.addColorStop(1,'#ffc76600');c.fillStyle=g;c.fillRect(-220,-210,440,420);c.restore();c.globalAlpha=1}
 else{c.globalAlpha=.3;c.fillStyle=P.wood;c.beginPath();c.ellipse(-14,2,125,13,0,0,TAU);c.fill();c.globalAlpha=1}
 c.fillStyle=P.wood;c.fillRect(-88,-66,176,68);
 c.fillStyle=mix(P.shut,'#ffd27a',L);c.fillRect(-72,-54,144,50);
 if(L>.5){// someone moving behind the paper screens
  const px=Math.sin(t*.35+seed*2)*44;c.save();c.beginPath();c.rect(-72,-54,144,50);c.clip();c.globalAlpha=(L-.5)*1.1;c.fillStyle='#a8662c';c.beginPath();c.arc(px,-36,8,0,TAU);c.fill();c.beginPath();c.roundRect(px-12,-29,24,34,9);c.fill();c.restore();c.globalAlpha=1}
 c.strokeStyle=P.wood;c.lineWidth=3.5;c.beginPath();for(const X of[-36,0,36]){c.moveTo(X,-56);c.lineTo(X,-4)}c.stroke();
 c.lineWidth=1.2;c.beginPath();for(let X=-60;X<72;X+=12){c.moveTo(X,-54);c.lineTo(X,-18)}for(const Y of[-42,-30,-18]){c.moveTo(-72,Y);c.lineTo(72,Y)}c.stroke();
 c.fillStyle=mix(P.wood,'#d98c43',L*.6);c.fillRect(-98,-4,196,7);
 // thatched roof
 const roof=()=>{c.beginPath();c.moveTo(-118,-56);c.quadraticCurveTo(-74,-84,-54,-146);c.lineTo(54,-146);c.quadraticCurveTo(74,-84,118,-56);c.quadraticCurveTo(0,-42,-118,-56);c.closePath()};
 roof();c.fillStyle=lin(c,0,-146,0,-50,P.roof,mix(P.roof,P.wood,.45));c.fill();
 c.save();roof();c.clip();c.fillStyle=P.roofL;c.globalAlpha=.75;c.beginPath();c.moveTo(38,-150);c.quadraticCurveTo(58,-88,84,-40);c.lineTo(130,-40);c.lineTo(130,-150);c.fill();
 c.globalAlpha=.25;c.strokeStyle=P.wood;c.lineWidth=1.5;for(let i=-9;i<10;i++){c.beginPath();c.moveTo(i*7,-146);c.quadraticCurveTo(i*9,-96,i*13,-46);c.stroke()}
 if(L>.02){c.globalAlpha=L*.6;c.strokeStyle='#ffb45a';c.lineWidth=6;c.beginPath();c.moveTo(-114,-54);c.quadraticCurveTo(0,-40,114,-54);c.stroke()}c.restore();
 c.fillStyle=mix(P.roof,P.wood,.6);c.beginPath();c.roundRect(-62,-155,124,13,5);c.fill();c.fillStyle=P.roofL;for(let i=-2;i<3;i++)c.fillRect(i*24-3,-160,6,19);
 if(L<.3&&seed<7){c.strokeStyle=P.line;c.globalAlpha=.6*(1-L);c.lineWidth=2;for(let i=0;i<12;i++){const X=-105+i*19;c.beginPath();c.moveTo(X,6);c.quadraticCurveTo(X+4,-10,X+rnd(i+seed)*16-6,-18-rnd(i*3+seed)*16);c.stroke()}}
 if(L>.3){c.lineCap='round';c.strokeStyle=P.sun>.5?'#ffffff':'#d8ebe6';for(let i=0;i<8;i++){const u=((t*.09+i/8)%1);c.globalAlpha=(L-.3)*.42*(1-u)*Math.min(1,u*6);c.beginPath();c.arc(-22+Math.sin(u*5+seed+t*.3)*18*u+u*34,-160-u*120,5+u*20,0,TAU);c.fillStyle=c.strokeStyle;c.fill()}}
 c.restore();c.globalAlpha=1}

function kaki(c,x,y,s,fruit,P){c.save();c.translate(x,y);c.scale(s,s);c.strokeStyle=P.sun>.5?'#5b4032':'#0b2028';c.lineCap='round';
 const br=[];const go=(x,y,a,l,w)=>{const X=x+Math.cos(a)*l,Y=y+Math.sin(a)*l;c.lineWidth=w;c.beginPath();c.moveTo(x,y);c.quadraticCurveTo(x+Math.cos(a-.25)*l*.5,y+Math.sin(a-.25)*l*.5,X,Y);c.stroke();if(w<8)br.push([X,Y]);if(w<2.4)return;const k=X*7+Y;go(X,Y,a-.42-rnd(k)*.3,l*.74,w*.62);go(X,Y,a+.4+rnd(k+3)*.3,l*.76,w*.62)};
 go(0,0,-1.63,62,16);
 br.forEach(([X,Y],i)=>{if(rnd(i+3)<.72*fruit+.0001&&fruit>0){c.fillStyle='#e4501f';c.beginPath();c.ellipse(X,Y+7,8,7,0,0,TAU);c.fill();c.fillStyle='#ff9a5c';c.beginPath();c.arc(X+2.5,Y+4.5,2.4,0,TAU);c.fill()}});c.restore()}

function bear(c,x,y,s,dir,ph,o={}){c.save();c.translate(x,y);c.scale(s*dir,s);const col=o.col||'#07171d',rim=o.rim||'#5d8a90';
 c.strokeStyle=mix(col,'#16323c',.5);c.lineCap='round';c.lineWidth=19;const g=(X,k,far)=>{c.strokeStyle=far?mix(col,'#1d3f4b',.6):col;c.beginPath();c.moveTo(X,-26);c.quadraticCurveTo(X+Math.sin(ph+k)*4,-14,X+Math.sin(ph+k)*13,-7+Math.max(0,Math.cos(ph+k))*-5);c.stroke()};
 g(-30,2.2,1);g(44,.4,1);
 const hd=o.up?-10:Math.sin(ph*.5)*2;
 c.fillStyle=col;const body=()=>{c.beginPath();c.moveTo(-60,-22);c.bezierCurveTo(-72,-62,-36,-80,-2,-70);c.bezierCurveTo(18,-84,40,-80,54,-70+hd*.4);c.bezierCurveTo(60,-80+hd,80,-82+hd,90,-66+hd);c.lineTo(108,-54+hd);c.quadraticCurveTo(114,-44+hd,100,-43+hd);c.quadraticCurveTo(84,-38+hd,76,-32);c.quadraticCurveTo(64,-16,46,-16);c.quadraticCurveTo(0,-8,-46,-14);c.closePath()};
 body();c.fill();c.strokeStyle=rim;c.lineWidth=2.5;c.beginPath();c.moveTo(-62,-46);c.bezierCurveTo(-54,-76,-28,-78,-2,-70);c.bezierCurveTo(18,-84,40,-80,54,-70+hd*.4);c.stroke();
 for(const X of[62,76]){c.beginPath();c.arc(X,-79+hd,7.5,0,TAU);c.fillStyle=col;c.fill();c.stroke()}
 g(-46,0);g(56,2.6);
 c.strokeStyle='#f1efdc';c.lineWidth=5;c.beginPath();c.arc(68,-44,13,.5,2.1);c.stroke();
 c.fillStyle='#ffe9a8';c.beginPath();c.arc(88,-61+hd,2.6,0,TAU);c.fill();c.restore()}

function village(c,o){const P=o.pal,t=o.t||0;c.save();if(o.cam){const[x,y,z]=o.cam;c.translate(800,450);c.scale(z,z);c.translate(-x,-y)}
 land(c,P,t);HOUSES.slice(0,4).forEach((h,i)=>house(c,...h,o.lit[i],P,t,i));
 const b=o.bear,B=b!=null&&onPath(b.p),draw=()=>bear(c,B[0],B[1],lerp(.5,.95,clamp((B[1]-520)/320)),b.flee?-B[2]:B[2],b.ph,{up:b.up});
 if(b&&B[1]<700)draw();
 HOUSES.slice(4,7).forEach((h,i)=>house(c,...h,o.lit[i+4],P,t,i+4));
 kaki(c,...TREE,1,o.fruit??1,P);house(c,...HOUSES[7],o.lit[7],P,t,7);
 if(b&&B[1]>=700)draw();
 o.extra?.(c);c.restore()}

function rings(c,i,age){if(age<0||age>2.2)return;const[x,y,k]=HOUSES[i];c.lineWidth=5;c.strokeStyle='#ffd27a';for(let n=0;n<3;n++){const u=age/1.5-n*.22;if(u<=0||u>=1)continue;c.globalAlpha=(1-u)*.9;c.beginPath();c.ellipse(x,y-40*k,60*k+u*230,(60*k+u*230)*.5,0,0,TAU);c.stroke()}c.globalAlpha=1}
function track(c,p,o={}){// dotted trail, marker ring and, when it is scared, a burst above the head
 const[x,y]=onPath(p),k=lerp(.5,.95,clamp((y-520)/320));c.fillStyle='#ff9a5c';
 for(let q=(o.from??0);o.flee?q>=p:q<=p;q+=o.flee?-.022:.022){const[X,Y]=onPath(q);c.globalAlpha=.75;c.beginPath();c.arc(X,Y+4,4.5,0,TAU);c.fill()}
 c.globalAlpha=.95;c.strokeStyle='#ff9a5c';c.lineWidth=4;c.setLineDash([12,9]);c.beginPath();c.ellipse(x+6,y-38*k,118*k,74*k,0,0,TAU);c.stroke();c.setLineDash([]);
 if(o.scared){c.strokeStyle='#fff';c.lineWidth=6;c.lineCap='round';for(const A of[-2.2,-1.57,-.94]){c.beginPath();c.moveTo(x+Math.cos(A)*88*k,y-40*k+Math.sin(A)*92*k);c.lineTo(x+Math.cos(A)*122*k,y-40*k+Math.sin(A)*138*k);c.stroke()}}c.globalAlpha=1}

// people --------------------------------------------------------------
function person(c,x,y,s,o){c.save();c.translate(x,y);c.scale(s*(o.flip?-1:1),s);
 const skin=o.skin||'#f3cba8',sh=mix(skin,'#b5653a',.3);
 c.fillStyle=o.cloth;c.beginPath();c.moveTo(-62,150);c.bezierCurveTo(-68,70,-44,46,-14,42);c.lineTo(14,42);c.bezierCurveTo(44,46,68,70,62,150);c.fill();
 c.fillStyle=o.cloth2||mix(o.cloth,'#000000',.2);c.beginPath();c.moveTo(-16,42);c.lineTo(6,92);c.lineTo(16,42);c.lineTo(26,48);c.lineTo(6,112);c.lineTo(-28,48);c.fill();
 if(o.back){c.fillStyle=o.cloth;c.beginPath();c.moveTo(-30,48);c.lineTo(30,48);c.lineTo(24,120);c.lineTo(-24,120);c.fill();c.fillStyle=skin;c.fillRect(-10,28,20,18)}
 else{c.fillStyle=sh;c.fillRect(-10,28,20,20)}
 if(o.long){c.fillStyle=o.hair;c.beginPath();c.roundRect(-39,-24,78,72,24);c.fill()}
 c.fillStyle=skin;c.beginPath();c.moveTo(-33,-14);c.bezierCurveTo(-34,22,-16,38,0,40);c.bezierCurveTo(16,38,34,22,33,-14);c.bezierCurveTo(30,-46,-30,-46,-33,-14);c.fill();
 c.fillStyle=o.hair;c.beginPath();if(o.back){c.arc(0,-8,38,0,TAU)}else{c.moveTo(-37,4);c.bezierCurveTo(-46,-52,-14,-58,2,-54);c.bezierCurveTo(34,-56,44,-28,37,4);c.quadraticCurveTo(32,-20,14,-30);c.quadraticCurveTo(-8,-14,-28,-20);c.quadraticCurveTo(-34,-8,-37,4)}c.fill();
 if(o.bun){c.beginPath();c.arc(o.back?0:6,-56,16,0,TAU);c.fill();c.strokeStyle='#c9411a';c.lineWidth=4;c.beginPath();c.moveTo(-18,-62);c.lineTo(26,-50);c.stroke()}
 if(!o.back){c.strokeStyle='#2a2523';c.lineCap='round';c.lineWidth=2.8;
  for(const X of[-14,14]){c.beginPath();if(o.smile)c.arc(X,2,6.5,Math.PI*1.12,Math.PI*1.88);else{c.ellipse(X,0,3,4.6,0,0,TAU);c.fillStyle='#2a2523';c.fill()}c.stroke()}
  c.lineWidth=2.4;c.beginPath();c.arc(0,15,8,.35,Math.PI-.35);c.stroke();
  c.fillStyle='#e8805e';c.globalAlpha=.4;for(const X of[-21,21]){c.beginPath();c.ellipse(X,13,7,4.5,0,0,TAU);c.fill()}c.globalAlpha=1;
  if(o.old){c.strokeStyle=sh;c.lineWidth=1.6;for(const k of[-1,1]){c.beginPath();c.moveTo(k*25,-1);c.lineTo(k*30,-4);c.moveTo(k*25,3);c.lineTo(k*30,4);c.moveTo(k*13,14);c.quadraticCurveTo(k*18,20,k*14,26);c.stroke()}c.beginPath();c.moveTo(-12,-17);c.quadraticCurveTo(0,-20,12,-17);c.stroke()}}
 c.restore()}

function bubble(c,x,y,jp,en,a,k=1,tail=1){if(a<=0)return;c.save();c.globalAlpha=a;c.translate(x,y);c.scale(k*(.9+.1*a),k*(.9+.1*a));c.font=`800 42px ${DISPLAY}`;const w1=c.measureText(jp).width;c.font=`500 25px ${BODY}`;const w=Math.max(w1,c.measureText(en).width)+56;
 c.fillStyle='#fff';c.beginPath();c.roundRect(-w/2,-112,w,96,30);c.fill();c.beginPath();c.moveTo(-14*tail,-22);c.lineTo(20*tail,-22);c.lineTo(-10*tail,14);c.fill();
 c.fillStyle='#10303c';c.textAlign='center';c.font=`800 42px ${DISPLAY}`;c.fillText(jp,0,-66);c.font=`500 25px ${BODY}`;c.fillText(en,0,-32);c.restore()}

function chime(c,x,len,s,t,amp){c.save();c.translate(x,0);c.rotate(Math.sin(t*3.1)*.035*amp);c.strokeStyle='#f3dcb4';c.lineWidth=3;c.beginPath();c.moveTo(0,0);c.lineTo(0,len);c.stroke();c.translate(0,len);c.scale(s,s);
 c.fillStyle='#bfe3e2cc';c.beginPath();c.moveTo(-32,34);c.bezierCurveTo(-52,-24,-24,-46,0,-46);c.bezierCurveTo(24,-46,52,-24,32,34);c.quadraticCurveTo(0,44,-32,34);c.fill();c.strokeStyle='#fff';c.lineWidth=3;c.stroke();
 c.fillStyle='#e4501f';c.beginPath();c.ellipse(-4,0,14,8,-.3,0,TAU);c.moveTo(8,-4);c.lineTo(25,-15);c.lineTo(23,5);c.fill();
 c.rotate(Math.sin(t*3.1+.8)*.12*amp);c.strokeStyle='#fff';c.lineWidth=2;c.beginPath();c.moveTo(0,30);c.lineTo(0,74);c.stroke();c.fillStyle='#fff3d8';c.fillRect(-15,74,30,92);c.fillStyle='#c9411a';c.fillRect(-15,74,30,10);c.restore()}

// film scenes ---------------------------------------------------------
const FILM=92,N=PAL.night;
function engawa(c,t){// Kiyo from behind, looking out at the dark valley
 c.fillStyle='#3b2417';c.fillRect(0,0,1600,900);
 c.save();c.beginPath();c.rect(330,90,1000,560);c.clip();village(c,{pal:N,t,lit:[0,0,0,0,0,0,0,0],cam:[700,560,1.18]});c.restore();
 c.fillStyle='#ffd9a0';c.fillRect(0,90,330,560);c.fillRect(1330,90,270,560);
 c.strokeStyle='#5a3823';c.lineWidth=5;c.beginPath();for(let x=60;x<330;x+=66){c.moveTo(x,90);c.lineTo(x,650)}for(let x=1396;x<1600;x+=66){c.moveTo(x,90);c.lineTo(x,650)}for(let y=170;y<650;y+=80){c.moveTo(0,y);c.lineTo(330,y);c.moveTo(1330,y);c.lineTo(1600,y)}c.stroke();
 c.fillStyle='#2a180f';c.fillRect(0,62,1600,30);c.fillRect(318,90,22,570);c.fillRect(1320,90,22,570);
 c.fillStyle='#8a5a34';c.fillRect(0,650,1600,54);c.fillStyle='#b8a75f';c.fillRect(0,704,1600,196);c.strokeStyle='#3e4a2c';c.lineWidth=12;c.beginPath();c.moveTo(540,704);c.lineTo(400,900);c.moveTo(1130,704);c.lineTo(1260,900);c.stroke();
 const g=c.createRadialGradient(830,200,40,830,520,760);g.addColorStop(0,'#ffb75a00');g.addColorStop(1,'#1a0c0688');c.fillStyle=g;c.fillRect(0,0,1600,900);
 c.fillStyle='#4a2c1b';c.fillRect(1010,716,190,16);c.fillRect(1024,732,14,50);c.fillRect(1172,732,14,50);c.fillStyle='#dfe9e6';c.beginPath();c.roundRect(1080,682,46,34,[2,2,14,14]);c.fill();
 c.fillStyle='#ffffff';for(let i=0;i<4;i++){const u=(t*.22+i/4)%1;c.globalAlpha=.3*(1-u);c.beginPath();c.arc(1103+Math.sin(u*6+i)*9,672-u*70,5+u*10,0,TAU);c.fill()}c.globalAlpha=1;
 chime(c,1180,170,1,t,.4);
 person(c,760,560+Math.sin(t*1.4)*2,1.75,{back:1,hair:'#e9e6df',cloth:'#c9411a',bun:1});c.fillStyle='#8f2f13';c.beginPath();c.ellipse(760,826,140,40,0,Math.PI,TAU);c.fill()}
function bearFace(c,t){c.fillStyle=lin(c,0,0,0,900,'#0a2631','#1c4c5c');c.fillRect(0,0,1600,900);
 for(let i=0;i<9;i++){const x=i*205-30;c.fillStyle=i%2?'#0d2f3b':'#143f4d';c.fillRect(x,0,64+rnd(i)*36,900)}
 const k=ease(t,0,5),x=lerp(1080,900,k),y=500+Math.sin(t*1.1)*6;c.save();c.translate(x,y);c.scale(1.12,1.12);
 c.fillStyle='#07171d';c.beginPath();c.moveTo(-380,460);c.bezierCurveTo(-370,170,-230,70,-130,60);c.lineTo(130,60);c.bezierCurveTo(230,70,370,170,380,460);c.fill();
 c.strokeStyle='#f1efdc';c.lineWidth=34;c.lineCap='round';c.beginPath();c.moveTo(-150,226);c.quadraticCurveTo(0,344,150,226);c.stroke();
 c.fillStyle='#07171d';for(const k of[-1,1]){c.beginPath();c.arc(k*140,-168,58,0,TAU);c.fill()}
 c.beginPath();c.moveTo(-182,-40);c.bezierCurveTo(-196,-220,196,-220,182,-40);c.bezierCurveTo(180,70,100,142,0,146);c.bezierCurveTo(-100,142,-180,70,-182,-40);c.fill();
 c.strokeStyle='#4f8590';c.lineWidth=5;c.beginPath();c.moveTo(70,-172);c.bezierCurveTo(150,-160,186,-110,182,-40);c.moveTo(118,-216);c.arc(140,-168,54,-1.9,.9);c.stroke();
 c.fillStyle='#2a4048';c.beginPath();c.ellipse(0,56,78,66,0,0,TAU);c.fill();c.fillStyle='#050d11';c.beginPath();c.ellipse(0,26,36,24,0,0,TAU);c.fill();c.strokeStyle='#050d11';c.lineWidth=6;c.beginPath();c.moveTo(0,46);c.lineTo(0,80);c.quadraticCurveTo(-28,102,-48,86);c.moveTo(0,80);c.quadraticCurveTo(28,102,48,86);c.stroke();
 const bl=t%4<.14?.1:1;for(const k of[-1,1]){c.fillStyle='#ffd27a';c.beginPath();c.ellipse(k*84,-42,17,17*bl,0,0,TAU);c.fill();c.fillStyle='#050d11';c.beginPath();c.ellipse(k*84-5,-42,8,10*bl,0,0,TAU);c.fill()}
 c.fillStyle='#d8ebe6';for(let i=0;i<5;i++){const u=(t*.3+i/5)%1;c.globalAlpha=.16*(1-u);c.beginPath();c.arc(-40-u*170,60-u*46+i*5,18+u*52,0,TAU);c.fill()}c.restore();c.globalAlpha=1;
 c.fillStyle='#061920';c.fillRect(-20,0,210,900);c.fillRect(1390,0,240,900);c.fillStyle='#1c4c5c';c.fillRect(182,0,8,900)}
function tokyo(c,t){const on=ease(t,2.6,2.9),z=lerp(1,1.3,ease(t,0,9));c.save();c.translate(800,430);c.scale(z,z);c.translate(-800,-430);
 c.fillStyle='#3a5b70';c.fillRect(-100,-100,1800,1100);
 for(let r=-1;r<5;r++)for(let k=-1;k<6;k++){const x=k*300+50,y=r*220+90,me=k==2&&r==1,L=me?on:(rnd(k*9+r*31)>.6?.75:0);
  c.fillStyle=mix('#122c39',me?'#ffd27a':['#e9c98c','#a9cfd6','#e8b28a'][(k+r+9)%3],L);c.fillRect(x,y,216,130);
  if(me&&on>.2){c.fillStyle='#fff0c8';c.fillRect(x+150,y+18,46,60);c.fillStyle='#7c4c2a';c.fillRect(x+10,y+88,60,42)}
  if(me){c.save();c.beginPath();c.rect(x,y,216,130);c.clip();c.globalAlpha=.35+.65*on;person(c,x+112,y+72,.78,{hair:'#2a2523',long:1,cloth:'#e6efee',cloth2:'#c9411a',smile:on>.5});c.restore()}
  c.strokeStyle='#20404f';c.lineWidth=7;c.strokeRect(x,y,216,130);if(!me){c.beginPath();c.moveTo(x+108,y);c.lineTo(x+108,y+130);c.stroke()}
  c.fillStyle='#6d8c9b';c.fillRect(x-22,y+118,260,44);c.fillStyle='#54788a';c.fillRect(x-22,y+154,260,8);if(rnd(k+r*5)>.5&&!me){c.fillStyle=['#dfe9e6','#c9411a','#e9c98c'][(k+r+6)%3];c.fillRect(x+24,y+96,34,34);c.fillRect(x+66,y+96,26,28)}}
 c.restore();bubble(c,940,238,'ただいま','“Tadaima.” I’m home.',ease(t,3.6,4.1)*(1-ease(t,9,9.6)))}
function panels(c,t){c.fillStyle='#fff';c.fillRect(0,0,1600,900);
 const a=ease(t,0,.6),b=ease(t,2.2,2.8);
 c.save();c.translate(-(1-a)*900,0);c.beginPath();c.moveTo(24,24);c.lineTo(850,24);c.lineTo(710,876);c.lineTo(24,876);c.clip();
 c.fillStyle='#e07a43';c.fillRect(0,0,900,900);c.fillStyle='#ffd27a';c.beginPath();c.arc(390,150,310,0,TAU);c.fill();c.fillStyle='#7a2f16';c.beginPath();c.moveTo(300,60);c.lineTo(480,60);c.lineTo(530,140);c.lineTo(250,140);c.fill();c.fillRect(386,0,8,60);
 person(c,190,470+Math.sin(t*5)*5,1.5,{hair:'#2a2523',cloth:'#2c6576',smile:1});person(c,400,500+Math.sin(t*6+1)*8,1.15,{hair:'#3a2a20',cloth:'#fff3d8',cloth2:'#c9411a',smile:1});person(c,600,470+Math.sin(t*5+2)*5,1.5,{hair:'#2a2523',long:1,cloth:'#8f2f13',smile:1});
 c.fillStyle='#5a3823';c.fillRect(0,690,900,210);c.fillStyle='#1b2c33';c.beginPath();c.roundRect(270,610,270,100,[10,10,46,46]);c.fill();c.fillStyle='#f3dcb4';c.beginPath();c.ellipse(405,612,128,20,0,0,TAU);c.fill();c.fillStyle='#e4501f';c.beginPath();c.arc(370,610,13,0,TAU);c.arc(440,613,13,0,TAU);c.fill();
 c.fillStyle='#fff';for(let i=0;i<6;i++){const u=(t*.35+i/6)%1;c.globalAlpha=.4*(1-u);c.beginPath();c.arc(405+Math.sin(u*5+i*2)*40,590-u*150,14+u*24,0,TAU);c.fill()}c.globalAlpha=1;c.restore();
 c.save();c.translate((1-b)*900,0);c.beginPath();c.moveTo(886,24);c.lineTo(1576,24);c.lineTo(1576,876);c.lineTo(746,876);c.clip();
 c.fillStyle='#f6e7a8';c.fillRect(700,0,900,900);c.fillStyle='#7fc4cf';c.fillRect(1000,90,470,330);c.fillStyle='#fff7d0';c.beginPath();c.arc(1370,180,56,0,TAU);c.fill();c.fillStyle='#5f9a6b';c.beginPath();c.ellipse(1080,430,150,90,0,Math.PI,TAU);c.ellipse(1330,430,180,60,0,Math.PI,TAU);c.fill();c.strokeStyle='#fff';c.lineWidth=16;c.strokeRect(1000,90,470,330);c.beginPath();c.moveTo(1235,90);c.lineTo(1235,420);c.stroke();
 person(c,1110,500,1.65,{hair:'#8d8a86',cloth:'#2f7f8f',smile:1,old:1});
 c.fillStyle='#b5653a';c.fillRect(700,700,900,200);c.fillStyle='#c9411a';c.beginPath();c.roundRect(1290,588,210,120,14);c.fill();c.fillStyle='#fff3d8';c.beginPath();c.arc(1346,648,36,0,TAU);c.fill();c.fillRect(1400,620,80,14);c.fillStyle='#7a2f16';c.fillRect(1400,650,80,6);c.fillRect(1400,668,80,6);c.strokeStyle='#1b2c33';c.lineWidth=5;c.beginPath();c.moveTo(1470,590);c.lineTo(1530,490);c.stroke();
 c.fillStyle='#e4501f';c.font=`800 54px ${DISPLAY}`;for(let i=0;i<3;i++)c.fillText('♪',1260+i*70,570-((t*50+i*46)%150));c.restore();
 const tag=(x,y,s,al)=>{c.globalAlpha=al;c.font=`700 34px ${BODY}`;const w=c.measureText(s).width+36;c.fillStyle='#10303c';c.fillRect(x,y,w,58);c.fillStyle='#fff';c.fillText(s,x+18,y+41);c.globalAlpha=1};tag(48,48,'Osaka, 21:15',a);tag(1300,48,'São Paulo, 9:15',b)}
function kiyoFace(c,t){c.fillStyle=lin(c,0,0,1600,0,'#0f3442','#1c4c5c');c.fillRect(0,0,1600,900);
 for(let i=0;i<16;i++){c.globalAlpha=.35+.35*Math.sin(t*1.3+i);c.fillStyle='#ffd27a';c.beginPath();c.arc(60+rnd(i)*800,180+rnd(i+20)*420,14+rnd(i+9)*46,0,TAU);c.fill()}c.globalAlpha=1;
 c.fillStyle='#ffd9a0';c.fillRect(1240,0,360,900);c.strokeStyle='#5a3823';c.lineWidth=9;c.beginPath();for(let x=1330;x<1600;x+=95){c.moveTo(x,0);c.lineTo(x,900)}for(let y=110;y<900;y+=130){c.moveTo(1240,y);c.lineTo(1600,y)}c.stroke();c.fillStyle='#2a180f';c.fillRect(1206,0,44,900);
 chime(c,170,250,1.5,t,2);person(c,960,430+Math.sin(t*1.3)*3,3.5,{hair:'#e9e6df',cloth:'#c9411a',cloth2:'#fff3d8',bun:1,old:1,smile:t>1.6,skin:'#f0c39c'});
 bubble(c,500,330,'おかえり','“Okaeri.” Welcome home.',ease(t,2,2.6),1.35,-1)}
function pickers(c,t){const[x,y]=TREE;c.strokeStyle='#f3dcb4';c.lineWidth=6;c.beginPath();c.moveTo(x-94,y+26);c.lineTo(x-30,y-150);c.moveTo(x-58,y+26);c.lineTo(x-6,y-150);for(let i=1;i<7;i++){const f=i/7;c.moveTo(x-94+64*f,y+26-176*f);c.lineTo(x-58+52*f,y+26-176*f)}c.stroke();
 person(c,x-52,y-112,.4,{hair:'#2a2523',long:1,cloth:'#2c6576',cloth2:'#fff3d8',smile:1});c.strokeStyle='#2c6576';c.lineWidth=9;c.lineCap='round';c.beginPath();c.moveTo(x-34,y-84);c.lineTo(x-4,y-118+Math.sin(t*2)*5);c.stroke();
 person(c,x-150,y-26,.42,{hair:'#e9e6df',cloth:'#c9411a',cloth2:'#fff3d8',bun:1,old:1,smile:1});person(c,x+60,y-14,.4,{hair:'#2a2523',cloth:'#fff3d8',smile:1});person(c,x+100,y+6,.29,{hair:'#3a2a20',cloth:'#e4501f',smile:1});
 c.fillStyle='#8a5a34';c.beginPath();c.moveTo(x-20,y+14);c.lineTo(x+36,y+14);c.lineTo(x+28,y+50);c.lineTo(x-12,y+50);c.fill();c.fillStyle='#e4501f';for(let i=0;i<6;i++){c.beginPath();c.arc(x-12+i*8,y+12-(i%2)*7,7,0,TAU);c.fill()}}

const YEARS=[1971,1979,1986,1993,1998,2007,2019];
const CAPS=[[.8,4.2,'There were eight houses in Yatsuya.'],[4.6,11.6,'One by one, the families left for the cities.'],[13,18.6,'Kiyo is 84. She is the last light.'],[20.2,24.6,'The mountain noticed.'],[25,28.6,'No voices. No smoke. And the fruit still on the trees.'],[37,40,'Tokyo, 21:14. Hana gets home from work.'],[47,50.2,'Far away, so does the house she grew up in.'],[50.4,53.6,'The bear hears a girl come home.'],[55,58,'Then a dinner in Osaka.'],[58.2,62.6,'A breakfast radio in São Paulo.'],[63.6,67.4,'Not a recording on a loop. Real evenings, being lived.'],[67.6,71.6,'It’s a village again. So the bear goes home.'],[72.4,75.6,'Her wind chime rings. Someone is home.'],[82,86,'Fall down seven times.'],[86.2,91.4,'Stand up eight.']];
function caption(c,t,k){for(const[a,b,s]of CAPS)if(t>a&&t<b){const o=Math.min(ease(t,a,a+.5),1-ease(t,b-.4,b)),f=Math.round(46*k);c.save();c.globalAlpha=o;c.font=`600 ${f}px ${DISPLAY}`;const L=[''];for(const w of s.split(' ')){if(c.measureText(L.at(-1)+w).width>1420)L.push('');L[L.length-1]+=w+' '}
 const W=Math.max(...L.map(l=>c.measureText(l.trim()).width)),h=f*1.3;c.fillStyle='#061920e0';c.fillRect(800-W/2-34,850-L.length*h,W+68,L.length*h+18);c.fillStyle='#fff';c.textAlign='center';L.forEach((l,i)=>c.fillText(l.trim(),800,850-(L.length-1-i)*h-f*.12));c.restore()}}
const ORDER=[4,0,2,5,1,3,6]; // the order families left
function film(c,t,k=1){c.save();c.setTransform(c.canvas.width/1600,0,0,c.canvas.height/900,0,0);c.globalAlpha=1;
 const off=[0,0,0,0,0,0,0,1];
 if(t<12.4){const lit=off.map(()=>1);let yr='';ORDER.forEach((h,i)=>{const a=4.4+i*.95;lit[h]=1-ease(t,a,a+.35);if(t>a)yr=YEARS[i]});village(c,{pal:pal('dusk','night',ease(t,3,11)),t,lit,cam:[800,450,lerp(1,1.05,t/12)]});if(yr){c.fillStyle='#fff';c.font=`800 110px ${DISPLAY}`;c.fillText(yr,90,170)}}
 else if(t<19.4)engawa(c,t);
 else if(t<28.9)bearFace(c,t-19.4);
 else if(t<36.4){const u=t-28.9;const B=onPath(lerp(.02,.3,u/7.5));village(c,{pal:N,t,lit:off,bear:{p:lerp(.02,.3,u/7.5),ph:t*5},cam:[lerp(620,B[0]+90,.6),lerp(560,B[1],.5),1.5]})}
 else if(t<46.2)tokyo(c,t-36.4);
 else if(t<54.2){const u=t-46.2,l=[...off];l[1]=ease(u,1,1.3);const p=lerp(.27,.3,ease(u,0,1.4));village(c,{pal:N,t,lit:l,bear:{p,ph:u<1.4?t*5:1,up:u>1.4},cam:[720,590,1.75]});bubble(c,800,330,'ただいま','“Tadaima.” I’m home.',ease(u,1.8,2.2)*(1-ease(u,5,5.6)))}
 else if(t<62.8)panels(c,t-54.2);
 else if(t<72){const u=t-62.8,l=off.map((v,i)=>i==7?1:i==1?1:ease(u,.5+[2,0,.5,1.4,2.6,1,0.9][i],.8+[2,0,.5,1.4,2.6,1,.9][i])),p=lerp(.3,.0,ease(u,2.8,8.6));village(c,{pal:N,t,lit:l,bear:{p,ph:u>2.8?t*8:1,up:u<2.8,flee:u>2.8},cam:[800,lerp(560,450,ease(u,0,5)),lerp(1.35,1,ease(u,0,5))]})}
 else if(t<80)kiyoFace(c,t-72);
 else{const u=t-80,z=lerp(2.3,1,ease(u,1,9));village(c,{pal:pal('night','dawn',ease(u,-1.5,1.5)),t,lit:Array(8).fill(1),fruit:.6,extra:c=>pickers(c,t),cam:[lerp(1360,800,ease(u,1,9)),lerp(730,450,ease(u,1,9)),z]})}
 for(const x of[12.4,19.4,28.9,36.4,46.2,54.2,62.8,72,80]){const d=Math.abs(t-x);if(d<.3){c.globalAlpha=1-d/.3;c.fillStyle='#061920';c.fillRect(0,0,1600,900);c.globalAlpha=1}}
 caption(c,t,k);
 if(t>91.4){c.globalAlpha=0}c.restore()}

// soundtrack: scheduled on any AudioContext, live or offline -----------
function score(ac,from=0){const t0=ac.currentTime+.05,out=ac.createGain();out.gain.value=1.35;out.connect(ac.destination);
 const buf=ac.createBuffer(1,ac.sampleRate*2,ac.sampleRate),d=buf.getChannelData(0);let l=0;for(let i=0;i<d.length;i++){l=(l+.02*(Math.random()*2-1))/1.02;d[i]=l*3.5}
 const wind=ac.createBufferSource(),wg=ac.createGain(),wf=ac.createBiquadFilter();wind.buffer=buf;wind.loop=true;wf.type='lowpass';wf.frequency.value=480;wg.gain.value=.16;wind.connect(wf).connect(wg).connect(out);wind.start(t0);wind.stop(t0+FILM-from);wg.gain.setValueAtTime(.16,t0);wg.gain.linearRampToValueAtTime(0,t0+FILM-from);
 const tone=(t,f,o={})=>{if(t<from)return;const T=t0+t-from,os=ac.createOscillator(),g=ac.createGain();os.type=o.w||'triangle';os.frequency.setValueAtTime(f,T);if(o.to)os.frequency.exponentialRampToValueAtTime(o.to,T+o.d);g.gain.setValueAtTime(0,T);g.gain.linearRampToValueAtTime(o.g||.16,T+(o.a||.006));g.gain.exponentialRampToValueAtTime(.0005,T+(o.d||2));os.connect(g).connect(out);os.start(T);os.stop(T+(o.d||2)+.05)};
 const pluck=(t,f,g=.15)=>{tone(t,f,{g,d:2.4});tone(t,f*2.003,{g:g*.4,d:1.1,w:'sine'});tone(t,f*3.01,{g:g*.16,d:.4,w:'sine'})};
 const S=[220,233.1,293.7,329.6,349.2,440,466.2,587.3,659.3,698.5]; // in-scale, A
 [[.6,5],[1.6,6],[2.6,5],[3.6,3]].forEach(([t,n])=>pluck(t,S[n]));ORDER.forEach((_,i)=>{pluck(4.4+i*.95,S[6-i]);tone(4.4+i*.95,110,{g:.08,d:1.4,w:'sine'})});
 [[13.2,5],[14.4,4],[15.6,2],[17.4,0]].forEach(([t,n])=>pluck(t,S[n],.12));
 for(const t of[19.8,23,26.2,30,33.2]){tone(t,62,{w:'sawtooth',to:44,g:.13,d:2.6,a:.6});tone(t,310,{w:'sawtooth',to:205,g:.05,d:2.4,a:.5});tone(t+.05,328,{w:'triangle',to:214,g:.07,d:2.4,a:.5})}
 for(const[t,n]of[[20.6,1],[21.8,0],[24.2,4],[25.4,1],[27.4,0],[28.4,1],[31.2,4],[32.4,1],[34.4,0],[35.4,1]])pluck(t,S[n]*2,.1);for(let t=29.4;t<36;t+=.62){tone(t,70,{w:'sine',to:45,g:.3,d:.28});tone(t,420,{w:'triangle',to:230,g:.11,d:.14})}
 for(let t=12.6;t<72;t+=1.7)if(t<19||t>29&&t<36||t>46&&t<48||t>63)for(let i=0;i<4;i++)tone(t+i*.07,4300+i*40,{g:.012,d:.06,w:'sine'});
 tone(39,1800,{w:'square',g:.05,d:.04});[[39.1,5],[39.35,7],[40.3,8],[41.4,7],[43,5]].forEach(([t,n])=>pluck(t,S[n],.17));
 tone(47.2,1800,{w:'square',g:.05,d:.04});[[47.3,5],[47.55,7],[48.5,8],[50,9]].forEach(([t,n])=>pluck(t,S[n],.17));
 const maj=[293.7,329.6,370,440,493.9,587.3,659.3,740,880];[2,4,5,4,3,5,7,5,6,7,8,7,5,7,8].forEach((n,i)=>pluck(54.6+i*.55,maj[n],.15));
 [0,2,3,4,5,6,7].forEach((n,i)=>pluck(63.3+i*.42,maj[n],.17));[[67,8],[68,7],[69,5],[70,4],[71,3]].forEach(([t,n])=>pluck(t,maj[n],.13));
 for(const t of[47.6,64,72.2,72.7,73.5,75.1,77.7,78.9])[[2637,.05],[3951,.03],[5274,.012]].forEach(([f,g])=>tone(t,f,{w:'sine',g,d:2.2}));
 [[72.6,3],[73.4,5],[74.2,7],[75.6,5],[76.5,7],[77.3,5],[78.1,4],[78.8,2],[79.5,3]].forEach(([t,n])=>pluck(t,maj[n],.14));
 [0,3,5,7,8,7,5,7,3,5,7,8,5,4,3,5].forEach((n,i)=>{pluck(80.4+i*.6,maj[n],.17);if(i%4==0)tone(80.4+i*.6,146.8,{g:.14,d:2.6,w:'sine'})});[0,3,5,8].forEach(n=>pluck(90,maj[n],.13))}
