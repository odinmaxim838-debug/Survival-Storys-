// WYR #13 ABSURD-Format (~31.5 s, 2 Runden, Gag-Aufloesung, keine Zahlen-Auswertung): squeaky shoes vs swapped hands & feet / pet rain cloud vs spaghetti hair. No better answer.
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
function heartIcon(x,y,s,t=0){g.save();g.translate(x,y);const p=1+.07*Math.sin(t*6);g.scale(s*p*1.5,s*p*1.5);stroke();
 g.fillStyle='#e8212e';g.lineWidth=7;g.beginPath();g.moveTo(0,70);g.bezierCurveTo(-110,-10,-70,-90,0,-34);g.bezierCurveTo(70,-90,110,-10,0,70);g.closePath();g.fill();g.stroke();g.restore()}
function bubble(x,y,w,h,fill){g.fillStyle=fill;g.beginPath();g.roundRect(x,y,w,h,34);g.fill();g.stroke();g.beginPath();g.moveTo(x+w*.25,y+h-4);g.lineTo(x+w*.15,y+h+46);g.lineTo(x+w*.45,y+h-4);g.closePath();g.fill();g.stroke()}
function badge(x,y,r,txt,col='#ffd400'){g.save();g.fillStyle=col;g.beginPath();g.arc(x,y,r,0,7);g.fill();stroke('#000',7);g.stroke();g.fillStyle='#000';g.font=`${r*1.05}px "Luckiest Guy"`;g.textAlign='center';g.textBaseline='middle';g.fillText(txt,x,y+4);g.restore()}
// ---------- ABSURD icons (WYR #13) ----------
function limb(x1,y1,x2,y2,col,w=26){g.save();g.lineCap='round';g.strokeStyle='#000';g.lineWidth=w+10;g.beginPath();g.moveTo(x1,y1);g.lineTo(x2,y2);g.stroke();g.strokeStyle=col;g.lineWidth=w;g.stroke();g.restore()}
function sneaker(x,y,s,rot=0,col='#e8212e'){g.save();g.translate(x,y);g.rotate(rot);g.scale(s,s);stroke('#000',7);
 g.fillStyle='#fff';g.beginPath();g.roundRect(-92,22,196,34,17);g.fill();g.stroke();
 g.fillStyle=col;g.beginPath();g.moveTo(-88,24);g.lineTo(-88,-46);g.quadraticCurveTo(-40,-58,-8,-28);g.lineTo(30,-8);g.quadraticCurveTo(98,2,102,24);g.closePath();g.fill();g.stroke();
 g.fillStyle='#fff';g.beginPath();g.roundRect(-6,-22,34,10,5);g.roundRect(14,-8,30,10,5);g.fill();
 g.beginPath();g.ellipse(72,14,30,12,0,Math.PI,0);g.fill();g.restore()}
function hand(x,y,s,rot=0,col='#ffcf9e'){g.save();g.translate(x,y);g.rotate(rot);g.scale(s,s);stroke('#000',6);g.fillStyle=col;
 g.beginPath();g.roundRect(-30,-10,60,56,22);g.fill();g.stroke();
 [-24,-8,8,24].forEach(px=>{g.beginPath();g.roundRect(px-8,-50+Math.abs(px)*.4,16,48,8);g.fill();g.stroke()});
 g.beginPath();g.roundRect(24,6,40,16,8);g.fill();g.stroke();g.beginPath();g.roundRect(-26,-6,52,40,18);g.fill();g.restore()}
function shoesIcon(x,y,s,t=0){g.save();g.translate(x,y);g.scale(s,s);
 sneaker(-125,45+Math.max(0,Math.sin(t*8))*-16,1.15,-.06);sneaker(125,45+Math.max(0,-Math.sin(t*8))*-16,1.15,.06,'#1a72bd');
 g.save();g.translate(0,-105+Math.sin(t*9)*4);g.rotate(-.06+Math.sin(t*9)*.03);outlined('SQUEAK!',0,0,100,YEL,'Luckiest Guy',16);g.restore();
 g.strokeStyle='#fff';g.lineWidth=9;g.lineCap='round';for(let i=0;i<3;i++){const a=.35+i*.3,k=1+((t*2+i*.3)%1)*.35;g.beginPath();g.arc(-125,40,190*k,-Math.PI/2-a,-Math.PI/2-a+.2);g.stroke();g.beginPath();g.arc(125,40,190*k,-Math.PI/2+a-.2,-Math.PI/2+a);g.stroke()}
 g.lineCap='butt';g.restore()}
function swapIcon(x,y,s,t=0){g.save();g.translate(x,y-12);g.scale(s,s);const w=Math.sin(t*4)*6;
 limb(-24,40,-64,118,'#2b3a55');limb(24,40,64,118,'#2b3a55');limb(-40,-26,-150,30+w,'#35a0ff');limb(40,-26,150,30-w,'#35a0ff');
 hand(-64,136,.7,Math.PI);hand(64,136,.7,Math.PI);sneaker(-168,44+w,.5,.5);sneaker(168,44-w,.5,-.5,'#1a72bd');
 g.fillStyle='#35a0ff';stroke('#000',7);g.beginPath();g.roundRect(-46,-48,92,100,22);g.fill();g.stroke();
 mini(0,-98,50);g.restore()}
function noodles(x,y,r,t){g.save();g.translate(x,y);g.lineCap='round';
 for(let i=0;i<11;i++){const a=-Math.PI*(.95-i*.09),sx=Math.cos(a)*r*.8,sy=Math.sin(a)*r*.8,sw=Math.sin(t*3+i)*12,dir=sx<0?-1:1;
  const path=()=>{g.beginPath();g.moveTo(sx,sy);g.bezierCurveTo(sx*1.5+sw,sy*1.4-24,sx*1.9-sw,sy*.8,sx*1.6+dir*10+sw,sy+r*1.1)};
  g.strokeStyle='#000';g.lineWidth=20;path();g.stroke();g.strokeStyle=['#f6dc8a','#f0cd6a'][i%2];g.lineWidth=12;path();g.stroke()}
 g.restore()}
function sauce(x,y,r){g.save();g.translate(x,y);stroke('#000',6);g.fillStyle='#c0392b';g.beginPath();g.ellipse(0,-r*.86,r*.62,r*.26,0,0,7);g.fill();g.stroke();
 g.fillStyle='#6b3a1d';g.beginPath();g.arc(-r*.12,-r*1.04,r*.22,0,7);g.fill();g.stroke();g.restore()}
function spaghettiIcon(x,y,s,t=0){g.save();g.translate(x,y);g.scale(s,s);noodles(0,30,96,t);mini(0,44,96);sauce(0,44,96);g.restore()}
function sadCloud(x,y,s,t,rain=true){g.save();g.translate(x,y);g.scale(s,s);cloud(0,0,1);stroke('#000',6);g.fillStyle='#000';g.beginPath();g.arc(-40,6,9,0,7);g.arc(40,6,9,0,7);g.fill();
 g.lineWidth=7;g.beginPath();g.arc(0,56,26,Math.PI*1.15,Math.PI*1.85);g.stroke();
 if(rain){g.fillStyle='#4aa8ff';for(let i=0;i<7;i++){const px=-130+i*44,py=70+((t*190+i*61)%210);g.beginPath();g.ellipse(px,py,7,13,0,0,7);g.fill()}}g.restore()}
function cloud(x,y,s){g.save();g.translate(x,y);g.scale(s,s);const C=[[-110,0,64],[-30,-34,84],[66,-14,74],[130,14,52]];
 g.fillStyle='#d9dfec';g.strokeStyle='#000';g.lineWidth=8;C.forEach(c=>{g.beginPath();g.arc(c[0],c[1],c[2],0,7);g.fill();g.stroke()});
 g.beginPath();g.roundRect(-140,0,300,66,33);g.fill();g.stroke();C.forEach(c=>{g.beginPath();g.arc(c[0],c[1],c[2]-3,0,7);g.fill()});g.fillRect(-120,6,262,56);g.restore()}
function cloudPetIcon(x,y,s,t=0){g.save();g.translate(x,y);g.scale(s,s);sadCloud(0,-95+Math.sin(t*3)*8,.9,t);mini(0,120,66);
 g.strokeStyle='#000';g.lineWidth=5;g.beginPath();g.moveTo(-66,70);g.lineTo(-120,20);g.stroke();g.restore()}
function gagLibrary(x,y,s,t=0){g.save();g.translate(x,y);g.scale(s,s);stroke('#000',6);
 g.fillStyle='#8a5a33';g.fillRect(-300,-120,600,200);g.strokeRect(-300,-120,600,200);g.fillRect(-300,-22,600,10);
 const bc=['#e8212e','#35a0ff','#ffd400','#35ff7a','#c39bff','#ff8a00'];for(let r=0;r<2;r++)for(let i=0;i<14;i++){g.fillStyle=bc[(i+r*2)%6];g.fillRect(-290+i*42,-112+r*98,32,r?66:70);g.strokeRect(-290+i*42,-112+r*98,32,r?66:70)}
 mini(-120,40,46);g.fillStyle='#fff';g.beginPath();g.arc(-120,40,0,0,7);
 sneaker(-120,118,.42,Math.sin(t*14)*.1);
 g.save();g.translate(130,-10);bubble(-110,-62,220,92,'#fff');g.fillStyle='#e8212e';g.font='72px "Luckiest Guy"';g.textAlign='center';g.textBaseline='middle';g.fillText('SHHH!',0,-16);g.restore();
 mini(190,76,40);
 g.save();g.translate(-120,118);g.rotate(-.3+Math.sin(t*16)*.08);outlined('SQUEEEK!',60,-70,60,YEL,'Luckiest Guy',10);g.restore();g.restore()}
function gagHighFive(x,y,s,t=0){g.save();g.translate(x,y);g.scale(s,s);stroke('#000',6);const p=Math.sin(t*9)*8;
 limb(-120,-20,-30+p,-70,'#35a0ff',24);limb(120,-20,30-p,-70,'#e8212e',24);
 g.fillStyle='#35a0ff';g.beginPath();g.roundRect(-170,-30,100,130,22);g.fill();g.stroke();g.fillStyle='#e8212e';g.beginPath();g.roundRect(70,-30,100,130,22);g.fill();g.stroke();
 mini(-120,-90,48);mini(120,-90,48,'#f3b98a');
 sneaker(-26+p,-82,.4,-.5);hand(28-p,-82,.6,-.2+Math.PI/2*0);
 g.save();g.translate(0,-76);g.fillStyle=YEL;g.beginPath();for(let i=0;i<16;i++){const a=i*Math.PI/8,r=i%2?44:78;g.lineTo(Math.cos(a)*r,Math.sin(a)*r)}g.closePath();g.fill();g.stroke();g.restore();
 g.save();g.translate(0,-76);g.rotate(-.12);outlined('SMACK!',0,0,46,'#e8212e','Luckiest Guy',8);g.restore();
g.restore()}
function gagBirthday(x,y,s,t=0){g.save();g.translate(x,y);g.scale(s,s);stroke('#000',6);
 g.fillStyle='#ff8ab5';g.beginPath();g.roundRect(-150,10,300,100,18);g.fill();g.stroke();g.fillStyle='#fff';g.beginPath();g.roundRect(-150,10,300,32,16);g.fill();g.stroke();
 [-90,-30,30,90].forEach((px,i)=>{g.fillStyle=['#35a0ff','#ffd400','#35ff7a','#c39bff'][i];g.fillRect(px-8,-40,16,52);g.strokeRect(px-8,-40,16,52);g.fillStyle='#ff8a00';g.beginPath();g.ellipse(px,-50-Math.sin(t*10+i)*2,8,14,0,0,7);g.fill()});
 g.fillStyle='#4aa8ff';g.globalAlpha=.9;for(let i=0;i<8;i++){const px=-150+i*43,py=-120+((t*210+i*57)%210);g.beginPath();g.ellipse(px,py,8,15,0,0,7);g.fill()}g.globalAlpha=1;
 sadCloud(0,-170,.55,t,false);
 mini(-235,70,52);g.fillStyle='#ffd400';g.beginPath();g.moveTo(-285,28);g.lineTo(-235,-48);g.lineTo(-185,28);g.closePath();g.fill();g.stroke();
 g.save();g.translate(150,-215);g.rotate(.1);outlined('HAPPY...',0,0,56,'#fff','Luckiest Guy',10);g.restore();
g.restore()}
function dog(x,y,s,t=0){g.save();g.translate(x,y);g.scale(s,s);stroke('#000',7);g.fillStyle='#a0622d';
 g.beginPath();g.ellipse(-70,-20,30,60,.3,0,7);g.fill();g.stroke();g.beginPath();g.ellipse(70,-20,30,60,-.3,0,7);g.fill();g.stroke();
 g.beginPath();g.arc(0,0,72,0,7);g.fill();g.stroke();g.fillStyle='#e0b080';g.beginPath();g.ellipse(0,26,40,30,0,0,7);g.fill();
 g.fillStyle='#fff';[-26,26].forEach(px=>{g.beginPath();g.arc(px,-14,16,0,7);g.fill();g.stroke()});g.fillStyle='#000';[-26,26].forEach(px=>{g.beginPath();g.arc(px+Math.sin(t*5)*4,-14,8,0,7);g.fill()});
 g.beginPath();g.ellipse(0,14,16,11,0,0,7);g.fill();g.fillStyle='#ff7a8a';const tl=Math.abs(Math.sin(t*8))*14;g.beginPath();g.roundRect(-12,36,24,28+tl,12);g.fill();g.stroke();g.restore()}
function gagDog(x,y,s,t=0){g.save();g.translate(x,y);g.scale(s,s);
 noodles(140,-10,66,t);mini(140,8,66);sauce(140,8,66);
 dog(-170,40,1.05,t);
 g.strokeStyle='#000';g.lineWidth=20;g.lineCap='round';g.beginPath();g.moveTo(-136,96);g.bezierCurveTo(-60,150+Math.sin(t*5)*10,40,120,96,70);g.stroke();g.strokeStyle='#f6dc8a';g.lineWidth=12;g.stroke();g.lineCap='butt';
 [[-40,-90,.5],[-110,-130,.4],[10,-130,.35]].forEach((h,i)=>heartIcon(h[0],h[1]+Math.sin(t*4+i)*6,h[2],t));
g.restore()}
// ---------- rounds ----------
const R=[
 {n:1,qs:0,q:'hook',w:'r1w',
  A:{sc:1.1,icon:shoesIcon,label:'SQUEAKY SHOES',sub:'EVERY STEP GOES SQUEAK',gag:gagLibrary,cap:'LIBRARY HATES YOU',at:0,gs:1.4},
  B:{sc:1.0,icon:swapIcon,label:'SWAPPED HANDS & FEET',sub:'HIGH-FIVE WITH YOUR TOES',gag:gagHighFive,cap:'HIGH-FIVE WITH A SNEAKER',at:5,gs:1.5}},
 {n:2,qs:T.br.start-.05,q:'br',w:'r2w',
  A:{sc:1.0,icon:cloudPetIcon,label:'PET RAIN CLOUD',sub:'FOLLOWS YOU EVERYWHERE',gag:gagBirthday,cap:'BIRTHDAY RAINED OUT',at:0,gs:1.3},
  B:{sc:1.1,icon:spaghettiIcon,label:'SPAGHETTI HAIR',sub:'FRESH EVERY MORNING',gag:gagDog,cap:'YOUR DOG LOVES IT',at:6,gs:1.3}}];
R.forEach(r=>{r.ws=T[r.w].start});R[0].we=R[1].qs;R[1].we=PU-.05;
const roundAt=t=>t<R[1].qs?R[0]:R[1];
// ---------- subtitles from real word times ----------
const KEY=/^(squeaky|shoes|squeaks|swapped|hands|feet|toes|round|dumber|wait|library|hates|sneaker|high-five|cloud|spaghetti|noodles|birthday|rained|dog|interested|pick|comment|side|really|tell|comments)$/i;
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
function hud(t,r){g.save();g.fillStyle='rgba(0,0,0,.72)';g.beginPath();g.roundRect(28,38,236,84,42);g.fill();g.strokeStyle=YEL;g.lineWidth=5;g.stroke();g.restore();outlined('WYR #13',146,82,56,YEL,'Lilita One',8);
 if(r&&t>=r.qs&&t<r.ws&&r.ws-t<=3){const rem=Math.max(0,r.ws-t);g.save();g.fillStyle='rgba(0,0,0,.72)';g.beginPath();g.roundRect(560,38,492,84,42);g.fill();g.strokeStyle=rem<2?'#ff3b3b':'#fff';g.lineWidth=5;g.stroke();g.restore();
  outlined('REVEAL IN '+rem.toFixed(1),806,82,52,rem<2?'#ff5a5a':'#fff','Lilita One',8)}
 if(r){g.save();g.fillStyle='rgba(0,0,0,.72)';g.beginPath();g.roundRect(816,136,236,64,32);g.fill();g.restore();outlined('ROUND '+r.n+'/2',934,168,40,'#fff','Lilita One',6)}}
function bar(x,y,w,h,f,col,lab){g.fillStyle='rgba(0,0,0,.45)';g.beginPath();g.roundRect(x,y,w,h,h/2);g.fill();if(f>0){g.fillStyle=col;g.beginPath();g.roundRect(x,y,Math.max(h,w*cl(f)),h,h/2);g.fill()}}

// ---------- re-hooks (sichtbar): RH1 nach CTA, Mikro-Hooks, RH2 Runden-Uebergang, RH3 vor der Pointe ----------
function band(t,t0,t1,l1,l2,col){if(t<t0||t>t1)return;const c=t-t0;g.save();g.globalAlpha=1-sm((t-(t1-.15))/.15);g.fillStyle='rgba(0,0,0,.86)';g.fillRect(0,790,1080,350);g.restore();
 g.save();g.globalAlpha=1-sm((t-(t1-.15))/.15);scaled(back(c/.22),540,905,()=>outlined(l1,0,0,fit(l1,140,'Luckiest Guy',980),'#fff','Luckiest Guy',18));
 scaled(back((c-.08)/.22),540,1042,()=>outlined(l2,0,0,fit(l2,150,'Luckiest Guy',980),col,'Luckiest Guy',18));g.restore()}
function stickersQ(t,r){
 if(r.n===1){band(t,T.rh1.start-.03,W('rh1',5).s-.05,'ROUND 2','IS EVEN DUMBER',YEL);
  banner(t<T.r1w.start-.05?t:-1,W('rh1',5).s-.05,'WAIT','FOR IT...')}
 else{const a=W('r2q',T.r2q.words.findIndex(x=>/^would$/i.test(x.w))).s-.05;banner(t>=a&&t<r.ws?t:-1,a,'WOULD YOU','REALLY?');
  if(t>=T.br.start&&t<T.r2q.start+.9){const c=t-T.br.start;g.save();g.globalAlpha=1-sm((t-T.r2q.start-.5)/.4);scaled(back(c/.22),540,1805,()=>{g.fillStyle=YEL;g.beginPath();g.roundRect(-490,-78,980,156,34);g.fill();outlined('WHAT DID YOU PICK',0,-22,fit('WHAT DID YOU PICK',76,'Luckiest Guy',920),'#0b0e14','Luckiest Guy',0);outlined('IN ROUND ONE?',0,42,fit('IN ROUND ONE?',62,'Luckiest Guy',920),'#0b0e14','Luckiest Guy',0)});g.restore()}}}
function rh3(t){const a=T.rh3.start-.03,b=T.rh3.end+.1;if(t<a||t>b)return;const c=t-a;g.save();g.fillStyle='rgba(0,0,0,.88)';g.fillRect(0,720,1080,470);g.restore();
 scaled(back(c/.22),540,840,()=>outlined('NOW PICK',0,0,150,'#fff','Luckiest Guy',18));
 scaled(back((c-.1)/.22),540,985,()=>outlined('YOUR SIDE',0,0,170,YEL,'Luckiest Guy',18));
 if(t>=W('rh3',4).s-.05)scaled(back((t-W('rh3',4).s+.05)/.22),540,1120,()=>{outlined('COMMENT',-250,0,70,'#fff','Luckiest Guy',10);outlined('A',20,0,100,'#ff4b55','Luckiest Guy',12);outlined('OR',100,0,60,'#fff','Luckiest Guy',8);outlined('B',190,0,100,'#4aa8ff','Luckiest Guy',12)})}
// ---------- question scene ----------
function sceneQ(t,r){const u=t-r.qs;const z=1+.012*u+(r.n>1?.16*Math.max(0,1-u/.3)**2:0);g.save();g.translate(540,960);g.scale(z,z);g.translate(-540,-960);split();
 const side=(S,top,col)=>{const y0=top?0:972,k0=pop(r.qs+(top?0:.12),t),bob=Math.sin(t*3+(top?0:1.5))*6;
  scaled(k0,540,y0+(top?285:290)+bob,()=>S.icon(0,0,(S.sc||1.05),u));
  scaled(pop(r.qs+(top?.08:.2),t),540,y0+(top?520:520),()=>outlined(S.label,0,0,fit(S.label,124,'Luckiest Guy',940),YEL,'Luckiest Guy',20));
  scaled(pop(r.qs+(top?.14:.26),t),540,y0+(top?625:625),()=>outlined(S.sub,0,0,fit(S.sub,64,'Lilita One',960),'#fff','Lilita One',12));
  tag(100,top?215:1095,top?'A':'B',pop(r.qs+(top?.1:.2),t))};
 side(r.A,true);side(r.B,false);g.restore();
 if(r.n===1&&t>=T.cta.start-.05&&t<T.cta.start+1.05){const uu=t-T.cta.start;g.save();g.fillStyle='rgba(0,0,0,.84)';g.fillRect(0,790,1080,350);g.restore();
  scaled(back(uu/.25),540,905,()=>outlined('COMMENT',0,0,150,'#fff','Luckiest Guy',18));
  scaled(back((uu-.1)/.25),540,1040,()=>{g.font='170px "Luckiest Guy"';const w1=g.measureText('A ').width,w2=g.measureText('OR ').width,w3=g.measureText('B').width,tot=w1+w2+w3;let x=-tot/2;outlined('A',x+w1/2-30,0,170,'#ff4b55','Luckiest Guy',18);outlined('OR',x+w1+w2/2,0,120,'#fff','Luckiest Guy',16);outlined('B',x+w1+w2+w3/2+30,0,170,'#4aa8ff','Luckiest Guy',18)})}
 else subtitle(t,770);
 if(!(r.n===1&&t>=T.cta.start-.05&&t<T.cta.start+1.05))orc(t,r.ws-t);stickersQ(t,r);
 if(r.n>1&&u<1.1){const k=back(u/.22);g.save();g.globalAlpha=1-sm((u-.8)/.3);scaled(k,540,960,()=>{g.rotate(-.05);g.fillStyle='rgba(0,0,0,.8)';g.fillRect(-540,-120,1080,240);outlined('ROUND '+r.n,0,0,190,YEL,'Luckiest Guy',22)});g.restore()}}
function head(top,s1,s2,col=YEL){const y=top?360:1160;outlined(s1,640,y,fit(s1,150,'Luckiest Guy',700),col,'Luckiest Guy',18);if(s2)outlined(s2,640,y+125,fit(s2,58,'Lilita One',700),'#fff','Lilita One',10)}
function banner(t,t0,txt1,txt2){if(t<t0)return;const c=t-t0;scaled(back(c/.25),540,1805,()=>{g.fillStyle=GRN;g.beginPath();g.roundRect(-490,-78,980,156,34);g.fill();outlined(txt1,0,-24,fit(txt1,72,'Luckiest Guy',920),'#0b0e14','Luckiest Guy',0);outlined(txt2,0,40,fit(txt2,62,'Luckiest Guy',920),'#0b0e14','Luckiest Guy',0)});
 if(c<.4){g.fillStyle=`rgba(53,255,122,${.22*(1-c/.4)})`;g.fillRect(0,0,1080,1920)}}
// ---------- reveal scenes ----------
const W=(id,i)=>T[id].words[i];
const nf=v=>Math.floor(v).toLocaleString('en-US');
function sparkle(x,y,k,col=YEL){if(k<=0||k>=1)return;g.save();g.translate(x,y);g.strokeStyle=col;g.lineWidth=10;g.lineCap='round';g.globalAlpha=1-k;for(let i=0;i<12;i++){const a=i*Math.PI/6,r0=190+k*40,r1=r0+50+k*60;g.beginPath();g.moveTo(Math.cos(a)*r0,Math.sin(a)*r0);g.lineTo(Math.cos(a)*r1,Math.sin(a)*r1);g.stroke()}g.restore()}
function sceneReveal(t,r){split();tag(90,215,'A');tag(90,1095,'B');
 const side=(top,o)=>{const y0=top?0:972,a=T[r.w].words[o.at].s-.05,cx=540,cy=y0+390;
  if(t<a){o.icon(cx,cy,(o.sc||1.05)*.85,t)}
  else{const u=t-a;scaled(back(u/.26),cx,cy,()=>o.gag(0,0,o.gs||1.2,t));sparkle(cx,cy,u/.5);
   scaled(back((u-.08)/.26),540,y0+640,()=>outlined(o.cap,0,0,fit(o.cap,92,'Luckiest Guy',960),YEL,'Luckiest Guy',18))}};
 side(true,r.A);side(false,r.B);subtitle(t,1735);orc(t);if(r.n===2)rh3(t)}
// ---------- punchline: both options side by side, decision goes to the comments ----------
function two(txt,x,col){const w=txt.split(' ');let best=1,bd=1e9;for(let i=1;i<w.length;i++){const d=Math.abs(w.slice(0,i).join(' ').length-w.slice(i).join(' ').length);if(d<bd){bd=d;best=i}}
 const l1=w.slice(0,best).join(' '),l2=w.slice(best).join(' ');const sz=Math.min(fit(l1,80,'Luckiest Guy',420),fit(l2,80,'Luckiest Guy',420));
 outlined(l1,x,-38,sz,col,'Luckiest Guy',14);outlined(l2,x,38,sz,col,'Luckiest Guy',14)}
function scenePun(t){const p=t-PU+.05;
 g.fillStyle=RED;g.fillRect(0,0,540,1920);g.fillStyle=BLUE;g.fillRect(540,0,540,1920);g.fillStyle='#000';g.fillRect(529,0,22,1920);
 const rows=[[360,0,'ROUND 1','SQUEAKY SHOES','SWAPPED HANDS & FEET'],[700,W('pun',3).s-PU+.05,'ROUND 2','PET RAIN CLOUD','SPAGHETTI HAIR']];
 rows.forEach(([y,k0,lab,a,b])=>{scaled(back((p-k0)/.3),540,y,()=>{
  outlined(lab,0,-112,40,'#fff','Lilita One',8);
  two(a,-275,YEL);two(b,275,YEL);
  g.fillStyle='#000';g.beginPath();g.arc(0,0,48,0,7);g.fill();outlined('OR',0,3,50,'#fff','Lilita One',0)})});
 const k2=W('pun',6).s-PU+.05,k3=W('pun',10).s-PU+.05;
 scaled(back((p-k2)/.3),540,1130,()=>{outlined('WHICH WOULD',0,-75,fit('WHICH WOULD',130,'Luckiest Guy',980),'#fff','Luckiest Guy',20);outlined('YOU PICK?',0,70,fit('YOU PICK?',170,'Luckiest Guy',980),YEL,'Luckiest Guy',20)});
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
