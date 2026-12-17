// WYR #7: fly 300 mph (1 h/day) vs teleport once a day / soulmate 1 week a month vs great partner every day / 30 days alone in an Arctic cabin vs 14 days on a raft with 5 strangers. No better answer.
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
function mini(x,y,r,col='#ffcf9e'){g.fillStyle=col;g.beginPath();g.arc(x,y,r,0,7);g.fill();stroke('#000',Math.max(4,r*.14));g.stroke();g.fillStyle='#000';g.beginPath();g.arc(x-r*.34,y-r*.12,r*.1,0,7);g.arc(x+r*.34,y-r*.12,r*.1,0,7);g.fill();g.lineWidth=Math.max(3,r*.09);g.beginPath();g.arc(x,y+r*.18,r*.3,.2,Math.PI-.2);g.stroke()}
function headIcon(x,y,s,t=0,dir=1,col='#ffd400'){g.save();g.translate(x,y);g.scale(s,s);stroke();
 g.fillStyle='#4a5a7a';g.beginPath();g.ellipse(0,118,92,46,0,Math.PI,0);g.fill();g.stroke();
 g.fillStyle='#ffcf9e';g.beginPath();g.arc(0,-8,74,0,7);g.fill();g.stroke();
 g.fillStyle='#000';g.beginPath();g.arc(-26,-18,8,0,7);g.arc(26,-18,8,0,7);g.fill();
 g.lineWidth=6;g.beginPath();g.arc(0,12,24,.2,Math.PI-.2);g.stroke();g.restore()}
function yearsIcon(n,ring,heads){return (x,y,s,t=0)=>{g.save();g.translate(x,y);g.scale(s,s);stroke();
 g.fillStyle='#1b1f2a';g.beginPath();g.arc(0,-40,112,0,7);g.fill();g.lineWidth=14;g.strokeStyle=ring;g.stroke();
 g.fillStyle='#fff';g.font='112px "Luckiest Guy"';g.textAlign='center';g.textBaseline='middle';g.fillText(n,0,-54);
 g.fillStyle=ring;g.font='54px "Luckiest Guy"';g.fillText('YEARS',0,20);
 const k=heads;for(let i=0;i<k;i++){const px=(i-(k-1)/2)*54,py=118+Math.sin(t*3+i)*4;mini(px,py,23,i===0&&k===1?'#8a8f9c':'#ffcf9e')}
 g.restore()}}
function moneyIcon(x,y,s,t=0,mood='bad'){g.save();g.translate(x,y+Math.sin(t*3)*5);g.scale(s,s);stroke();
 g.fillStyle='#c9a24a';g.beginPath();g.moveTo(-40,-100);g.lineTo(40,-100);g.lineTo(26,-62);g.lineTo(-26,-62);g.closePath();g.fill();g.stroke();
 g.fillStyle='#e0b95a';g.beginPath();g.ellipse(0,18,104,92,0,0,7);g.fill();g.stroke();
 g.fillStyle='#fff';g.font='130px "Luckiest Guy"';g.textAlign='center';g.textBaseline='middle';g.lineWidth=10;g.strokeText('$',0,24);g.fillText('$',0,24);g.restore()}
function heartIcon(x,y,s,t=0){g.save();g.translate(x,y);const p=1+.07*Math.sin(t*6);g.scale(s*p*1.5,s*p*1.5);stroke();
 g.fillStyle='#e8212e';g.lineWidth=7;g.beginPath();g.moveTo(0,70);g.bezierCurveTo(-110,-10,-70,-90,0,-34);g.bezierCurveTo(70,-90,110,-10,0,70);g.closePath();g.fill();g.stroke();g.restore()}
function friendIcon(x,y,s,t=0){g.save();g.translate(x,y);g.scale(s,s);mini(-62,Math.sin(t*3)*5,72);mini(62,Math.sin(t*3+1)*5,72,'#f3b98a');
 g.fillStyle='#ff7a7a';g.font='60px "Luckiest Guy"';g.textAlign='center';g.fillStyle='#fff';stroke();g.lineWidth=0;g.restore()}
function kitIcon(x,y,s,t=0){g.save();g.translate(x,y+Math.sin(t*3)*5);g.scale(s,s);stroke();
 g.fillStyle='#8a8f9c';g.beginPath();g.roundRect(-36,-120,72,40,10);g.fill();g.stroke();
 g.fillStyle='#d4551a';g.beginPath();g.roundRect(-110,-86,220,160,22);g.fill();g.stroke();
 g.fillStyle='#ffd400';g.fillRect(-110,-20,220,16);g.strokeRect(-110,-20,220,16);
 g.fillStyle='#fff';g.fillRect(-14,-70,28,60);g.fillRect(-34,-54,68,28);g.restore()}
function flyIcon(x,y,s,t=0){g.save();g.translate(x,y+Math.sin(t*3)*8);g.scale(s,s);g.rotate(-.18);stroke();
 g.strokeStyle='#fff';g.lineWidth=9;g.lineCap='round';for(let i=0;i<4;i++){const yy=-60+i*42,l=60+((t*260+i*70)%90);g.beginPath();g.moveTo(-110-l,yy);g.lineTo(-110,yy);g.stroke()}g.lineCap='butt';stroke();
 g.fillStyle='#e8212e';g.beginPath();g.moveTo(-40,-10);g.lineTo(-170,-70+Math.sin(t*9)*12);g.lineTo(-150,60);g.lineTo(-40,50);g.closePath();g.fill();g.stroke();
 g.fillStyle='#4a5a7a';g.beginPath();g.roundRect(-60,10,120,76,26);g.fill();g.stroke();
 mini(30,-30,66);g.restore()}
function tpIcon(x,y,s,t=0){g.save();g.translate(x,y);g.scale(s,s);stroke();
 const cols=['#7b2dff','#2ee6ff','#c39bff','#ffffff'];for(let i=0;i<4;i++){g.save();g.rotate(t*(i%2?1.6:-1.6)+i);g.fillStyle=cols[i];g.beginPath();g.ellipse(0,0,120-i*22,150-i*28,0,0,7);g.fill();g.stroke();g.restore()}
 g.fillStyle='#fff';for(let i=0;i<6;i++){const a=t*2+i*1.05;g.beginPath();g.arc(Math.cos(a)*150,Math.sin(a)*170,7,0,7);g.fill()}g.restore()}
function soulIcon(x,y,s,t=0){g.save();g.translate(x,y);g.scale(s,s);mini(-62,40+Math.sin(t*3)*5,68);mini(62,40+Math.sin(t*3+1)*5,68,'#f3b98a');heartIcon(0,-92,.6,t);g.restore()}
function partnerIcon(x,y,s,t=0){g.save();g.translate(x,y);g.scale(s,s);stroke();
 g.fillStyle='#ffd400';g.beginPath();g.arc(0,-30,120,0,7);g.fill();g.stroke();
 g.fillStyle='#fff';g.strokeStyle='#000';g.lineWidth=8;g.beginPath();g.roundRect(-90,-110,180,140,18);g.fill();g.stroke();g.fillStyle='#e8212e';g.fillRect(-90,-110,180,36);
 g.fillStyle='#000';g.font='86px "Luckiest Guy"';g.textAlign='center';g.textBaseline='middle';g.fillText('365',0,-6);
 mini(-50,88+Math.sin(t*3)*4,46);mini(50,88+Math.sin(t*3+1)*4,46,'#f3b98a');g.restore()}
function cabinIcon(x,y,s,t=0){g.save();g.translate(x,y);g.scale(s,s);stroke();
 g.fillStyle='#8a5a33';g.fillRect(-100,-30,200,120);g.strokeRect(-100,-30,200,120);
 g.fillStyle='#fff';g.beginPath();g.moveTo(-130,-30);g.lineTo(0,-130);g.lineTo(130,-30);g.closePath();g.fill();g.stroke();
 g.fillStyle='#ffd400';g.fillRect(30,10,44,44);g.strokeRect(30,10,44,44);g.fillStyle='#4a2d14';g.fillRect(-70,20,50,70);g.strokeRect(-70,20,50,70);
 g.fillStyle='#fff';for(let i=0;i<7;i++){const px=-150+i*50+Math.sin(t*2+i)*8,py=-150+((t*70+i*53)%300);g.beginPath();g.arc(px,py,7,0,7);g.fill()}g.restore()}
function raftIcon(x,y,s,t=0){g.save();g.translate(x,y+Math.sin(t*2.5)*6);g.rotate(Math.sin(t*2)*.04);g.scale(s,s);stroke();
 for(let i=0;i<3;i++){g.fillStyle='#8a5a33';g.beginPath();g.roundRect(-130,20+i*34,260,32,14);g.fill();g.stroke()}
 [-80,0,80].forEach((px,i)=>mini(px,-30+Math.sin(t*3+i)*4,38,i===1?'#f3b98a':'#ffcf9e'));
 g.fillStyle='#2e8bff';g.beginPath();g.moveTo(-170,120);for(let i=0;i<=8;i++)g.lineTo(-170+i*42.5,120+(i%2?-18:6));g.lineTo(170,160);g.lineTo(-170,160);g.closePath();g.fill();g.restore()}
// ---------- rounds ----------
const R=[
 {n:1,qs:0,q:'hook',w:'r1w',x:null,
  A:{icon:flyIcon,label:'FLY 300 MPH',sub:'1 HOUR A DAY · EVERYONE WATCHES'},B:{icon:tpIcon,label:'TELEPORT',sub:'1 JUMP A DAY · NEVER THE SAME PLACE'}},
 {n:2,qs:T.r2q.start-.05,q:'r2q',w:'r2w',x:null,
  A:{icon:soulIcon,label:'SOULMATE',sub:'ONLY 1 WEEK A MONTH'},B:{icon:partnerIcon,label:'GREAT PARTNER',sub:'EVERY SINGLE DAY'}},
 {n:3,qs:T.r3q.start-.05,q:'r3q',w:'r3w',x:null,
  A:{icon:cabinIcon,label:'30 DAYS ALONE',sub:'ARCTIC CABIN'},B:{icon:raftIcon,label:'14 DAYS ON A RAFT',sub:'WITH 5 STRANGERS'}}];
R.forEach(r=>{r.ws=T[r.w].start});R[0].we=R[1].qs;R[1].we=R[2].qs;R[2].we=PU-.05;
const roundAt=t=>t<R[1].qs?R[0]:t<R[2].qs?R[1]:R[2];
// ---------- subtitles from real word times ----------
const KEY=/^(fly|teleport|miles|places|soulmate|partner|week|month|raft|cabin|arctic|snow|strangers|silence|alone|hours|days|hundred|thousand|everyone|watching|twice|pick|comment|comments|round|flying|teleporting|day|eighty-four|sixty-five|thirty-six|thirty|fourteen)$/i;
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
function hud(t,r){g.save();g.fillStyle='rgba(0,0,0,.72)';g.beginPath();g.roundRect(28,38,236,84,42);g.fill();g.strokeStyle=YEL;g.lineWidth=5;g.stroke();g.restore();outlined('WYR #7',146,82,56,YEL,'Lilita One',8);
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
const nf=v=>Math.floor(v).toLocaleString('en-US');
function half(top,big,sub,col,f,barCol){const y=top?0:972;
 outlined(big,640,y+(top?400:410),fit(big,190,'Luckiest Guy',700),col,'Luckiest Guy',20);
 outlined(sub,540,y+(top?520:520),fit(sub,52,'Lilita One',960),'#fff','Lilita One',10);
 bar(80,y+575,920,56,f,barCol)}
function banner(t,t0,txt1,txt2){if(t<t0)return;const c=t-t0;scaled(back(c/.25),540,1805,()=>{g.fillStyle=GRN;g.beginPath();g.roundRect(-490,-78,980,156,34);g.fill();outlined(txt1,0,-24,fit(txt1,72,'Luckiest Guy',920),'#0b0e14','Luckiest Guy',0);outlined(txt2,0,40,fit(txt2,62,'Luckiest Guy',920),'#0b0e14','Luckiest Guy',0)});
 if(c<.4){g.fillStyle=`rgba(53,255,122,${.22*(1-c/.4)})`;g.fillRect(0,0,1080,1920)}}
// per round: [A:{from,to,target,big,sub}, B:{...}] counters synced to the spoken words
const CNT={
 1:{A:{w0:['r1w',11],w1:['r1w',16],tg:109500,sub:'MILES A YEAR · ABOUT 4.4 LAPS AROUND EARTH',col:YEL},B:{w0:['r1w',31],w1:['r1w',33],tg:365,sub:'NEW PLACES A YEAR · NEVER THE SAME TWICE',col:YEL},ban:['THE SKY','OR THE WORLD']},
 2:{A:{w0:['r2w',0],w1:['r2w',1],tg:84,sub:'DAYS A YEAR · THE ONE YOU CAN\'T LIVE WITHOUT',col:YEL},B:{w0:['r2w',12],w1:['r2w',14],tg:365,sub:'DAYS A YEAR · SOMEONE YOU\'RE HAPPY WITH',col:YEL},ban:['THE ONE','OR EVERY DAY']},
 3:{A:{w0:['r3w',0],w1:['r3w',2],tg:720,sub:'HOURS · ALONE · SILENCE AND SNOW',col:YEL},B:{w0:['r3w',9],w1:['r3w',11],tg:336,sub:'HOURS · AT SEA · 5 STRANGERS',col:YEL},ban:['SILENCE','OR STRANGERS']}};
function sceneReveal(t,r){split();
 tag(90,215,'A');tag(90,1095,'B');r.A.icon(190,430,.62,t);r.B.icon(190,1210,.62,t);
 const C=CNT[r.n];
 const side=(top,o)=>{const a=T[o.w0[0]].words[o.w0[1]].s,b=T[o.w1[0]].words[o.w1[1]].e,k=out((t-a)/(b-a));
  half(top,t<a?'...':(o.pre||'')+nf(o.tg*k),o.sub,o.col,k,top?'#ffd400':'#35ff7a')};
 side(true,C.A);side(false,C.B);
 banner(t,T[r.w].end-.45,C.ban[0],C.ban[1]);
 subtitle(t,1675);orc(t)}
// ---------- punchline: both options side by side, decision goes to the comments ----------
function two(txt,x,col){const w=txt.split(' ');let best=1,bd=1e9;for(let i=1;i<w.length;i++){const d=Math.abs(w.slice(0,i).join(' ').length-w.slice(i).join(' ').length);if(d<bd){bd=d;best=i}}
 const l1=w.slice(0,best).join(' '),l2=w.slice(best).join(' ');const sz=Math.min(fit(l1,80,'Luckiest Guy',420),fit(l2,80,'Luckiest Guy',420));
 outlined(l1,x,-38,sz,col,'Luckiest Guy',14);outlined(l2,x,38,sz,col,'Luckiest Guy',14)}
function scenePun(t){const p=t-PU+.05;
 g.fillStyle=RED;g.fillRect(0,0,540,1920);g.fillStyle=BLUE;g.fillRect(540,0,540,1920);g.fillStyle='#000';g.fillRect(529,0,22,1920);
 const rows=[[310,0,'ROUND 1','FLY 300 MPH','TELEPORT DAILY'],[590,W('pun',3).s-PU+.05,'ROUND 2','SOULMATE, 1 WEEK A MONTH','PARTNER, EVERY DAY'],[870,W('pun',7).s-PU+.05,'ROUND 3','30 DAYS ALONE','14 DAYS, 5 STRANGERS']];
 rows.forEach(([y,k0,lab,a,b])=>{scaled(back((p-k0)/.3),540,y,()=>{
  outlined(lab,0,-112,40,'#fff','Lilita One',8);
  two(a,-275,YEL);two(b,275,YEL);
  g.fillStyle='#000';g.beginPath();g.arc(0,0,48,0,7);g.fill();outlined('OR',0,3,50,'#fff','Lilita One',0)})});
 const k2=W('pun',10).s-PU+.05,k3=W('pun',14).s-PU+.05;
 scaled(back((p-k2)/.3),540,1180,()=>{outlined('WHICH WOULD',0,-75,fit('WHICH WOULD',130,'Luckiest Guy',980),'#fff','Luckiest Guy',20);outlined('YOU PICK?',0,70,fit('YOU PICK?',170,'Luckiest Guy',980),YEL,'Luckiest Guy',20)});
 scaled(back((p-k3)/.3),540,1500,()=>{g.fillStyle='rgba(0,0,0,.72)';g.beginPath();g.roundRect(-460,-70,920,140,50);g.fill();outlined('TELL US IN THE COMMENTS',0,-18,fit('TELL US IN THE COMMENTS',56,'Lilita One',860),'#fff','Lilita One',8);
  g.font='80px "Luckiest Guy"';outlined('A',-90,40,80,'#ff4b55','Luckiest Guy',10);outlined('OR',0,40,60,'#fff','Luckiest Guy',8);outlined('B',90,40,80,'#4aa8ff','Luckiest Guy',10)});
 subtitle(t,1790)}
function outro(t){const p=t-OUT;g.fillStyle='#000';g.fillRect(0,0,1080,1920);g.globalAlpha=sm(p/.15);
 scaled(back(p/.3),540,700,()=>outlined('@fennixol',0,0,170,'#fff','Luckiest Guy',20));
 scaled(back((p-.12)/.3),540,900,()=>outlined('SEND THIS TO',0,0,100,YEL,'Luckiest Guy',16));
 scaled(back((p-.2)/.3),540,1030,()=>outlined('A FRIEND',0,0,130,YEL,'Luckiest Guy',16));
 scaled(back((p-.28)/.3),540,1150,()=>outlined('SEE WHAT THEY PICK',0,0,fit('SEE WHAT THEY PICK',90,'Luckiest Guy',960),'#fff','Luckiest Guy',14));
 scaled(back((p-.5)/.3),540,1390,()=>headIcon(0,0,.9,t,-1));
 scaled(back((p-.6)/.3),540,1640,()=>{outlined('FOLLOW FOR MORE',0,0,80,'#fff')});
 scaled(back((p-.7)/.3),540,1740,()=>outlined('A NEW WOULD YOU RATHER EVERY DAY',0,0,fit('A NEW WOULD YOU RATHER EVERY DAY',46,'Lilita One',960),'#aaa','Lilita One',8));g.globalAlpha=1}
window.renderFrame=function(t){g.setTransform(1,0,0,1,0,0);g.globalAlpha=1;g.fillStyle='#000';g.fillRect(0,0,1080,1920);
 if(t>=OUT){outro(t);return}
 if(t>=PU-.05){scenePun(t);hud(t,null)}
 else{const r=roundAt(t);if(t<r.ws)sceneQ(t,r);else sceneReveal(t,r);hud(t,r);
  if(t>=r.ws&&t<r.ws+.18){g.fillStyle=`rgba(255,255,255,${.7*(1-(t-r.ws)/.18)})`;g.fillRect(0,0,1080,1920)}
  if(r.n>1&&t>=r.qs&&t<r.qs+.15){g.fillStyle=`rgba(255,255,255,${.6*(1-(t-r.qs)/.15)})`;g.fillRect(0,0,1080,1920)}}};
Promise.all([document.fonts.load('84px "Lilita One"'),document.fonts.load('128px "Luckiest Guy"')]).then(()=>window.ready=true);
