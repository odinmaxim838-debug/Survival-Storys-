// WYR #4 (time/superpowers): freeze time 1h/day vs never sleep (50y) / $1M now vs $1,000 a day 50y / run 60 mph vs fly 30 mph across 2,800 mi
const cv=document.getElementById('c'),g=cv.getContext('2d');
const cl=(x,a=0,b=1)=>Math.max(a,Math.min(b,x)),mix=(a,b,k)=>a+(b-a)*k,sm=k=>{k=cl(k);return k*k*(3-2*k)},out=k=>1-Math.pow(1-cl(k),3);
const back=k=>{k=cl(k);const c=1.9;return 1+(c+1)*Math.pow(k-1,3)+c*Math.pow(k-1,2)};
const RED='#d40f1a',BLUE='#1a72bd',YEL='#ffd400',GRN='#35ff7a';
const T={};TIMING.lines.forEach(l=>T[l.id]=l);const TOTAL=TIMING.total;window.TOTAL=TOTAL;
const PU=T.pun.start,OUT=T.pun.end+.5,fmtN=n=>Math.floor(n).toLocaleString('en-US');
function outlined(s,x,y,size,fill,font='Lilita One',lw=14,al='center'){g.save();g.font=`${size}px "${font}"`;g.textAlign=al;g.textBaseline='middle';g.lineJoin='round';g.lineWidth=lw;g.strokeStyle='#000';g.strokeText(s,x,y);g.fillStyle=fill;g.fillText(s,x,y);g.restore()}
function fit(s,max,font,w){g.font=`${max}px "${font}"`;const m=g.measureText(s).width;return Math.min(max,max*w/m)}
function pop(t0,t,d=.28){t0-=.3;return t<t0?0:back((t-t0)/d)}
function scaled(k,x,y,fn){if(k<=0)return;g.save();g.translate(x,y);g.scale(k,k);fn();g.restore()}
// ---------- icons (all drawn, ~200 px at s=1, centred) ----------
const stroke=(c='#000',w=8)=>{g.strokeStyle=c;g.lineWidth=w;g.lineJoin='round'};
function clock(x,y,s,t=0){g.save();g.translate(x,y);g.scale(s,s);stroke();
 g.fillStyle='#bfeaff';g.beginPath();g.arc(0,0,118,0,7);g.fill();g.stroke();
 g.fillStyle='#fff';g.beginPath();g.arc(0,0,96,0,7);g.fill();g.lineWidth=5;g.stroke();
 g.strokeStyle='#000';g.lineWidth=6;for(let i=0;i<12;i++){const a=i*Math.PI/6;g.beginPath();g.moveTo(Math.cos(a)*80,Math.sin(a)*80);g.lineTo(Math.cos(a)*92,Math.sin(a)*92);g.stroke()}
 g.lineWidth=10;g.beginPath();g.moveTo(0,0);g.lineTo(0,-62);g.stroke();g.beginPath();g.moveTo(0,0);g.lineTo(44,18);g.stroke();
 g.fillStyle='#000';g.beginPath();g.arc(0,0,9,0,7);g.fill();
 g.strokeStyle='#5ac8ff';g.lineWidth=7;for(let i=0;i<6;i++){const a=i*Math.PI/3+t*.6;g.beginPath();g.moveTo(Math.cos(a)*128,Math.sin(a)*128);g.lineTo(Math.cos(a)*150,Math.sin(a)*150);g.stroke()}
 g.restore()}
function moon(x,y,s,t=0){g.save();g.translate(x,y);g.scale(s,s);stroke();
 g.save();g.beginPath();g.arc(0,0,105,0,7);g.clip();g.fillStyle='#ffe27a';g.beginPath();g.arc(0,0,105,0,7);g.arc(52,-28,88,0,7);g.fill('evenodd');g.restore();
 g.beginPath();g.arc(-5,0,105,1.1,Math.PI*2-1.1,false);g.lineWidth=8;g.stroke();
 g.fillStyle='#fff';g.font='70px "Luckiest Guy"';g.textAlign='center';
 for(let i=0;i<3;i++){const k=(t*.8+i*.33)%1;g.globalAlpha=1-k;g.fillText('Z',70+i*22,-30-k*80-i*10)}g.globalAlpha=1;
 g.strokeStyle='#ff2a2a';g.lineWidth=18;g.beginPath();g.arc(0,0,128,0,7);g.stroke();g.beginPath();g.moveTo(-90,-90);g.lineTo(90,90);g.stroke();
 g.restore()}
function moneybag(x,y,s,t=0){g.save();g.translate(x,y+Math.sin(t*3)*4);g.scale(s,s);stroke();
 g.fillStyle='#35b34a';g.beginPath();g.moveTo(-40,-85);g.quadraticCurveTo(-130,-10,-120,55);g.quadraticCurveTo(-110,115,0,115);g.quadraticCurveTo(110,115,120,55);g.quadraticCurveTo(130,-10,40,-85);g.closePath();g.fill();g.stroke();
 g.fillStyle='#f0c23b';g.beginPath();g.roundRect(-52,-112,104,34,14);g.fill();g.stroke();
 g.fillStyle='#fff';g.font='130px "Luckiest Guy"';g.textAlign='center';g.textBaseline='middle';g.lineWidth=10;g.strokeText('$',0,24);g.fillText('$',0,24);g.restore()}
function calendar(x,y,s,t=0){g.save();g.translate(x,y);g.scale(s,s);stroke();
 g.fillStyle='#fff';g.beginPath();g.roundRect(-115,-95,230,205,20);g.fill();g.stroke();
 g.fillStyle='#d40f1a';g.beginPath();g.roundRect(-115,-95,230,62,20);g.fill();g.stroke();
 g.fillStyle='#000';[-60,60].forEach(a=>{g.beginPath();g.roundRect(a-9,-115,18,44,8);g.fill()});
 g.fillStyle='#35b34a';g.font='84px "Luckiest Guy"';g.textAlign='center';g.textBaseline='middle';g.lineWidth=8;g.strokeText('$1K',0,48);g.fillText('$1K',0,48);
 g.fillStyle='#fff';g.font='38px "Lilita One"';g.fillText('DAILY',0,-64);g.restore()}
function speedo(x,y,s,t=0){g.save();g.translate(x,y);g.scale(s,s);stroke();
 g.fillStyle='#1b1f2a';g.beginPath();g.arc(0,0,118,0,7);g.fill();g.stroke();
 g.strokeStyle='#35ff7a';g.lineWidth=16;g.beginPath();g.arc(0,0,92,Math.PI*.75,Math.PI*1.6);g.stroke();
 g.strokeStyle='#ffd400';g.beginPath();g.arc(0,0,92,Math.PI*1.6,Math.PI*2.25);g.stroke();
 const a=Math.PI*1.45+Math.sin(t*14)*.05;g.strokeStyle='#fff';g.lineWidth=10;g.beginPath();g.moveTo(0,0);g.lineTo(Math.cos(a)*84,Math.sin(a)*84);g.stroke();
 g.fillStyle='#fff';g.beginPath();g.arc(0,0,12,0,7);g.fill();
 g.font='64px "Luckiest Guy"';g.textAlign='center';g.textBaseline='middle';g.fillStyle='#fff';g.fillText('60',0,62);
 g.fillStyle='#ffd400';g.font='28px "Lilita One"';g.fillText('MPH',0,100);g.restore()}
function plane(x,y,s,t=0){g.save();g.translate(x,y+Math.sin(t*3)*8);g.scale(s,s);g.rotate(-.12);stroke();
 g.fillStyle='#fff';g.beginPath();g.ellipse(0,0,130,34,0,0,7);g.fill();g.stroke();
 g.beginPath();g.moveTo(-20,-6);g.lineTo(-70,-100);g.lineTo(-30,-100);g.lineTo(50,-6);g.closePath();g.fill();g.stroke();
 g.beginPath();g.moveTo(-20,6);g.lineTo(-70,100);g.lineTo(-30,100);g.lineTo(50,6);g.closePath();g.fill();g.stroke();
 g.beginPath();g.moveTo(-115,-4);g.lineTo(-140,-62);g.lineTo(-100,-62);g.lineTo(-70,-4);g.closePath();g.fill();g.stroke();
 g.fillStyle='#4aa8ff';g.beginPath();g.ellipse(85,-6,26,14,0,0,7);g.fill();g.lineWidth=5;g.stroke();
 g.fillStyle='#d40f1a';g.font='44px "Luckiest Guy"';g.textAlign='center';g.textBaseline='middle';g.fillText('30',-20,6);g.restore()}
// ---------- rounds ----------
const R=[
 {n:1,qs:0,q:'hook',w:'r1w',x:'r1x',
  A:{icon:clock,label:'FREEZE TIME',sub:'1 HOUR EVERY DAY · 50 YEARS'},B:{icon:moon,label:'NEVER SLEEP',sub:'8 EXTRA HOURS EVERY DAY · 50 YEARS'}},
 {n:2,qs:T.r2q.start-.05,q:'r2q',w:'r2w',x:null,
  A:{icon:moneybag,label:'$1,000,000',sub:'RIGHT NOW'},B:{icon:calendar,label:'$1,000 A DAY',sub:'EVERY DAY FOR 50 YEARS'}},
 {n:3,qs:T.r3q.start-.05,q:'r3q',w:'r3w',x:'r3x',
  A:{icon:speedo,label:'RUN 60 MPH',sub:'NEVER TIRED'},B:{icon:plane,label:'FLY 30 MPH',sub:'RACE ACROSS AMERICA · 2,800 MILES'}}];
R.forEach(r=>{r.ws=T[r.w].start});R[0].we=R[1].qs;R[1].we=R[2].qs;R[2].we=PU-.05;
const roundAt=t=>t<R[1].qs?R[0]:t<R[2].qs?R[1]:R[2];
// ---------- subtitles from real word times ----------
const KEY=/^(freeze|freezing|time|sleep|sleeping|never|years|seventeen|million|thousand|eighteen|eight|fifty|sixty|thirty|run|running|fly|flying|forty-seven|ninety-three|hours|twice|faster|money|trip|half|right|dollars|miles|america|life|comment)$/i;
const SUBS=[];
TIMING.lines.forEach(l=>{if(l.id==='fin')return;let grp=[];const flush=()=>{if(grp.length){SUBS.push({words:grp.map(x=>x.w.replace(/[!?,.]/g,'')),s:grp[0].s,e:grp[grp.length-1].e});grp=[]}};
 l.words.forEach(o=>{grp.push(o);const ch=grp.map(x=>x.w).join(' ').length;if(grp.length>=3||ch>=15)flush()});flush()});
function subtitle(t,y){let cur=null;for(const s of SUBS){if(t>=s.s-.02)cur=s}if(!cur||t>cur.e+.3)return;
 const u=t-cur.s,k=back(u/.14);const words=cur.words.map(x=>x.toUpperCase());let ki=words.findIndex(x=>KEY.test(x));if(ki<0)ki=words.reduce((b,x,i)=>x.length>words[b].length?i:b,0);
 g.save();g.translate(540,y);g.scale(k,k);g.font='96px "Lilita One"';let widths=words.map(x=>g.measureText(x+' ').width),tot=widths.reduce((a,b)=>a+b,0);let sc=Math.min(1,980/tot);g.scale(sc,sc);let x=-tot/2;
 words.forEach((w,i)=>{outlined(w,x+widths[i]/2,0,96,i===ki?YEL:'#fff','Lilita One',16);x+=widths[i]});g.restore()}
// ---------- shared UI ----------
function split(){g.fillStyle=RED;g.fillRect(0,0,1080,950);g.fillStyle='#000';g.fillRect(0,950,1080,22);g.fillStyle=BLUE;g.fillRect(0,972,1080,948)}
function tag(x,y,l,k=1){scaled(k,x,y,()=>{g.fillStyle='#000';g.beginPath();g.arc(0,0,68,0,7);g.fill();g.font='96px "Luckiest Guy"';g.fillStyle='#fff';g.textAlign='center';g.textBaseline='middle';g.fillText(l,0,6)})}
function orc(t,rem){g.save();g.translate(540,960);const p=1+.03*Math.sin(t*8);g.scale(p,p);g.fillStyle='#000';g.beginPath();g.arc(0,0,104,0,7);g.fill();g.textAlign='center';g.textBaseline='middle';
 if(rem!==undefined&&rem<=3&&rem>0){const n=Math.ceil(rem),f=1-(rem-(n-1));g.font='130px "Luckiest Guy"';g.fillStyle=YEL;g.save();g.scale(1+.25*(1-f),1+.25*(1-f));g.fillText(String(n),0,8);g.restore()}else{g.font='110px "Lilita One"';g.fillStyle='#fff';g.fillText('OR',0,8)}g.restore()}
function hud(t,r){g.save();g.fillStyle='rgba(0,0,0,.72)';g.beginPath();g.roundRect(28,38,236,84,42);g.fill();g.strokeStyle=YEL;g.lineWidth=5;g.stroke();g.restore();outlined('WYR #4',146,82,56,YEL,'Lilita One',8);
 if(r&&t>=r.qs&&t<r.ws){const rem=Math.max(0,r.ws-t);g.save();g.fillStyle='rgba(0,0,0,.72)';g.beginPath();g.roundRect(560,38,492,84,42);g.fill();g.strokeStyle=rem<2?'#ff3b3b':'#fff';g.lineWidth=5;g.stroke();g.restore();
  outlined('REVEAL IN '+rem.toFixed(1),806,82,52,rem<2?'#ff5a5a':'#fff','Lilita One',8)}
 if(r){g.save();g.fillStyle='rgba(0,0,0,.72)';g.beginPath();g.roundRect(816,136,236,64,32);g.fill();g.restore();outlined('ROUND '+r.n+'/3',934,168,40,'#fff','Lilita One',6)}}
function bar(x,y,w,h,f,col,lab){g.fillStyle='rgba(0,0,0,.45)';g.beginPath();g.roundRect(x,y,w,h,h/2);g.fill();if(f>0){g.fillStyle=col;g.beginPath();g.roundRect(x,y,Math.max(h,w*cl(f)),h,h/2);g.fill()}}
// ---------- question scene ----------
function sceneQ(t,r){const u=t-r.qs;const z=1+.012*u;g.save();g.translate(540,960);g.scale(z,z);g.translate(-540,-960);split();
 const side=(S,top,col)=>{const y0=top?0:972,k0=pop(r.qs+(top?0:.12),t),bob=Math.sin(t*3+(top?0:1.5))*6;
  scaled(k0,540,y0+(top?285:290)+bob,()=>S.icon(0,0,1.05,u));
  scaled(pop(r.qs+(top?.08:.2),t),540,y0+(top?520:520),()=>outlined(S.label,0,0,fit(S.label,124,'Luckiest Guy',940),YEL,'Luckiest Guy',20));
  scaled(pop(r.qs+(top?.14:.26),t),540,y0+(top?625:625),()=>outlined(S.sub,0,0,fit(S.sub,64,'Lilita One',960),'#fff','Lilita One',12));
  tag(100,top?215:1095,top?'A':'B',pop(r.qs+(top?.1:.2),t))};
 side(r.A,true);side(r.B,false);g.restore();
 if(r.n===1&&t>=T.cta.start-.05&&t<T.cta.end+.9){const uu=t-T.cta.start;g.save();g.fillStyle='rgba(0,0,0,.84)';g.fillRect(0,790,1080,350);g.restore();
  scaled(back(uu/.25),540,905,()=>outlined('COMMENT',0,0,150,'#fff','Luckiest Guy',18));
  scaled(back((uu-.1)/.25),540,1040,()=>{g.font='170px "Luckiest Guy"';const w1=g.measureText('A ').width,w2=g.measureText('OR ').width,w3=g.measureText('B').width,tot=w1+w2+w3;let x=-tot/2;outlined('A',x+w1/2-30,0,170,'#ff4b55','Luckiest Guy',18);outlined('OR',x+w1+w2/2,0,120,'#fff','Luckiest Guy',16);outlined('B',x+w1+w2+w3/2+30,0,170,'#4aa8ff','Luckiest Guy',18)})}
 else subtitle(t,770);
 if(!(r.n===1&&t>=T.cta.start-.05&&t<T.cta.end+.9))orc(t,r.ws-t);
 if(r.n>1&&u<1.1){const k=back(u/.22);g.save();g.globalAlpha=1-sm((u-.8)/.3);scaled(k,540,960,()=>{g.rotate(-.05);g.fillStyle='rgba(0,0,0,.8)';g.fillRect(-540,-120,1080,240);outlined('ROUND '+r.n,0,0,190,YEL,'Luckiest Guy',22)});g.restore()}}
function head(top,s1,s2,col=YEL){const y=top?360:1160;outlined(s1,640,y,fit(s1,150,'Luckiest Guy',700),col,'Luckiest Guy',18);if(s2)outlined(s2,640,y+125,fit(s2,58,'Lilita One',700),'#fff','Lilita One',10)}
function banner(t,t0,txt1,txt2){if(t<t0)return;const c=t-t0;scaled(back(c/.25),540,1805,()=>{g.fillStyle=GRN;g.beginPath();g.roundRect(-490,-78,980,156,34);g.fill();outlined(txt1,0,-24,fit(txt1,72,'Luckiest Guy',920),'#0b0e14','Luckiest Guy',0);outlined(txt2,0,40,fit(txt2,62,'Luckiest Guy',920),'#0b0e14','Luckiest Guy',0)});
 if(c<.4){g.fillStyle=`rgba(53,255,122,${.22*(1-c/.4)})`;g.fillRect(0,0,1080,1920)}}
// ---------- reveal scenes ----------
const W=(id,i)=>T[id].words[i];
const f1=v=>v.toFixed(1);
function half(top,big,sub,col,f,barCol){const y=top?0:972;
 outlined(big,640,y+(top?400:410),fit(big,190,'Luckiest Guy',700),col,'Luckiest Guy',20);
 outlined(sub,540,y+(top?520:520),fit(sub,52,'Lilita One',960),'#fff','Lilita One',10);
 bar(80,y+575,920,56,f,barCol)}
function sceneReveal(t,r){split();const u=t-r.ws;
 tag(90,215,'A');tag(90,1095,'B');r.A.icon(190,430,.62,t);r.B.icon(190,1210,.62,t);
 if(r.n===1){const a0=W('r1w',3).s,a1=W('r1w',8).e,b0=W('r1w',9).s,b1=W('r1w',14).e;
  const ka=out((t-a0)/(a1-a0)),kb=out((t-b0)/(b1-b0));
  half(true,t<a0?'...':f1(2.083*ka)+' YEARS','760 DAYS OF FROZEN TIME',YEL,2.083/16.667*ka,'#ffd400');
  half(false,t<b0?'...':f1(16.667*kb)+' YEARS','6,083 EXTRA DAYS AWAKE',YEL,kb,'#35ff7a');
  banner(t,T.r1x.start,'8x MORE LIFE','16.7 YEARS vs 2.1 YEARS')}
 else if(r.n===2){const a=W('r2w',0).s,b=W('r2w',15).e,k=1-Math.pow(1-cl((t-a)/(b-a)),2);
  half(true,'$1,000,000','TAKEN RIGHT NOW',YEL,Math.min(1,u/.5)*(1/18.25),'#ffd400');
  half(false,'$'+fmtN(18250000*k),'$1,000 x 365 x 50 YEARS',YEL,k,'#35ff7a');
  banner(t,T.r2w.end-.25,'18x MORE MONEY','IF YOU CAN WAIT 50 YEARS')}
 else{const w=T.r3w.words,t0=w[0].s,tA=w[3].e,tB=w[6].e;
  const h=t<t0?0:t<tA?46.667*(t-t0)/(tA-t0):t<tB?46.667+46.667*(t-tA)/(tB-tA):93.333;
  const pa=Math.min(1,h/46.667),pb=Math.min(1,h/93.333);
  const track=(y,p,icon,done,lab)=>{g.fillStyle='rgba(0,0,0,.45)';g.beginPath();g.roundRect(100,y-14,880,28,14);g.fill();
   g.fillStyle='#fff';g.beginPath();g.roundRect(100,y-14,Math.max(28,880*p),28,14);g.fill();
   outlined('0 MI',130,y+50,40,'#fff','Lilita One',8);outlined('2,800 MI',930,y+50,40,'#fff','Lilita One',8);
   icon(100+880*p,y-70,.4,t)};
  outlined(h<46.667?Math.floor(h)+' HOURS':'47 HOURS',640,400,fit('47 HOURS',190,'Luckiest Guy',700),h<46.667?'#fff':YEL,'Luckiest Guy',20);
  outlined('RUNNING 60 MPH',540,520,52,'#fff','Lilita One',10);track(690,pa,speedo);
  outlined(h<93.333?Math.floor(h)+' HOURS':'93 HOURS',640,1330,fit('93 HOURS',190,'Luckiest Guy',700),h<93.333?'#fff':YEL,'Luckiest Guy',20);
  outlined('FLYING 30 MPH',540,1440,52,'#fff','Lilita One',10);track(1590,pb,plane);
  banner(t,T.r3x.start,'TWICE AS FAST','JUST BY RUNNING');}
 if(r.n<3)subtitle(t,1675);else if(t<T.r3x.start)subtitle(t,1790);orc(t)}
// ---------- punchline ----------
function scenePun(t){const p=t-PU+.05;split();
 const row=(y,k0,icon,big,small)=>{scaled(back((p-k0)/.3),540,y,()=>{icon(-330,0,.62,t);outlined(big,110,-28,fit(big,120,'Luckiest Guy',640),YEL,'Luckiest Guy',18);outlined(small,110,62,fit(small,52,'Lilita One',640),'#fff','Lilita One',10)})};
 row(270,0.1,clock,'8x MORE TIME','16.7 YEARS vs 2.1');
 row(540,2.0,moneybag,'18x MORE MONEY','$18.25M vs $1M');
 row(810,3.9,speedo,'HALF THE TRIP','47 HOURS vs 93');
 scaled(back((p-5.3)/.3),540,1290,()=>{outlined('HOW MANY DID',0,-75,fit('HOW MANY DID',120,'Luckiest Guy',980),'#fff','Luckiest Guy',20);outlined('YOU GET RIGHT?',0,70,fit('YOU GET RIGHT?',150,'Luckiest Guy',980),YEL,'Luckiest Guy',20)});
 scaled(back((p-6.0)/.3),540,1600,()=>{g.fillStyle='rgba(0,0,0,.6)';g.beginPath();g.roundRect(-440,-60,880,120,40);g.fill();outlined('COMMENT A OR B  +  YOUR SCORE',0,0,fit('COMMENT A OR B  +  YOUR SCORE',60,'Lilita One',820),'#fff','Lilita One',8)});
 subtitle(t,1790)}
function outro(t){const p=t-OUT;g.fillStyle='#000';g.fillRect(0,0,1080,1920);g.globalAlpha=sm(p/.15);
 scaled(back(p/.3),540,700,()=>outlined('@fennixol',0,0,170,'#fff','Luckiest Guy',20));
 scaled(back((p-.12)/.3),540,900,()=>outlined('SEND THIS TO',0,0,100,YEL,'Luckiest Guy',16));
 scaled(back((p-.2)/.3),540,1030,()=>outlined('SOMEONE WHO SLEEPS',0,0,fit('SOMEONE WHO SLEEPS',100,'Luckiest Guy',960),YEL,'Luckiest Guy',16));
 scaled(back((p-.28)/.3),540,1150,()=>outlined('TOO MUCH',0,0,100,YEL,'Luckiest Guy',16));
 scaled(back((p-.5)/.3),540,1370,()=>moon(0,0,.9,t));
 scaled(back((p-.6)/.3),540,1600,()=>{outlined('FOLLOW FOR MORE',0,0,80,'#fff')});
 scaled(back((p-.7)/.3),540,1700,()=>outlined('A NEW WOULD YOU RATHER EVERY DAY',0,0,fit('A NEW WOULD YOU RATHER EVERY DAY',46,'Lilita One',960),'#aaa','Lilita One',8));g.globalAlpha=1}
window.renderFrame=function(t){g.setTransform(1,0,0,1,0,0);g.globalAlpha=1;g.fillStyle='#000';g.fillRect(0,0,1080,1920);
 if(t>=OUT){outro(t);return}
 if(t>=PU-.05){scenePun(t);hud(t,null)}
 else{const r=roundAt(t);if(t<r.ws)sceneQ(t,r);else sceneReveal(t,r);hud(t,r);
  if(t>=r.ws&&t<r.ws+.18){g.fillStyle=`rgba(255,255,255,${.7*(1-(t-r.ws)/.18)})`;g.fillRect(0,0,1080,1920)}
  if(r.n>1&&t>=r.qs&&t<r.qs+.15){g.fillStyle=`rgba(255,255,255,${.6*(1-(t-r.qs)/.15)})`;g.fillRect(0,0,1080,1920)}}};
Promise.all([document.fonts.load('84px "Lilita One"'),document.fonts.load('128px "Luckiest Guy"')]).then(()=>window.ready=true);
