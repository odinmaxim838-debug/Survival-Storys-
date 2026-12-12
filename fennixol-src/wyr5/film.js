// WYR #3 (no money): pizza vs burgers 50 yrs / 100-room mansion vs 1 tiny room / box Tyson 3 min vs marry your #2 WhatsApp contact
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
function pizza(x,y,s,t=0){g.save();g.translate(x,y);g.scale(s,s);g.rotate(Math.sin(t*2)*.05);
 g.fillStyle='#c9772a';stroke();g.beginPath();g.arc(0,0,125,0,7);g.fill();g.stroke();
 g.fillStyle='#f4b13d';g.beginPath();g.arc(0,0,104,0,7);g.fill();
 stroke('#c9772a',5);for(let i=0;i<8;i++){g.beginPath();g.moveTo(0,0);g.lineTo(Math.cos(i*Math.PI/4)*104,Math.sin(i*Math.PI/4)*104);g.stroke()}
 g.fillStyle='#d1242c';[[-45,-40],[40,-55],[55,25],[-20,55],[-65,20],[5,-5],[-10,-85],[75,-10]].forEach(([a,b])=>{g.beginPath();g.arc(a,b,17,0,7);g.fill();g.strokeStyle='#7a1015';g.lineWidth=3;g.stroke()});
 g.restore()}
function burger(x,y,s,t=0){g.save();g.translate(x,y+Math.sin(t*3)*4);g.scale(s,s);stroke();
 g.fillStyle='#d98e3a';g.beginPath();g.moveTo(-120,-20);g.bezierCurveTo(-120,-120,120,-120,120,-20);g.closePath();g.fill();g.stroke();
 g.fillStyle='#fff3c4';[[-50,-70],[0,-85],[50,-68],[-20,-50],[30,-45]].forEach(([a,b])=>{g.beginPath();g.ellipse(a,b,8,4,.5,0,7);g.fill()});
 g.fillStyle='#46b94a';g.beginPath();g.moveTo(-130,-15);for(let i=0;i<=8;i++)g.lineTo(-130+i*32.5,-15+(i%2?14:-4));g.lineTo(130,0);g.lineTo(-130,0);g.fill();g.stroke();
 g.fillStyle='#ffc928';g.beginPath();g.moveTo(-118,2);g.lineTo(118,2);g.lineTo(60,42);g.lineTo(0,18);g.lineTo(-60,42);g.closePath();g.fill();g.stroke();
 g.fillStyle='#6b3a1d';g.beginPath();g.roundRect(-125,30,250,42,20);g.fill();g.stroke();
 g.fillStyle='#d98e3a';g.beginPath();g.roundRect(-120,72,240,40,20);g.fill();g.stroke();g.restore()}
function mansion(x,y,s,t=0){g.save();g.translate(x,y);g.scale(s,s);stroke();
 g.fillStyle='#e9e2d0';g.beginPath();g.rect(-150,-50,300,140);g.fill();g.stroke();
 g.fillStyle='#8c2b2b';g.beginPath();g.moveTo(-170,-50);g.lineTo(0,-130);g.lineTo(170,-50);g.closePath();g.fill();g.stroke();
 g.fillStyle='#8c2b2b';g.beginPath();g.rect(-35,-170,70,60);g.fill();g.stroke();
 for(let r=0;r<3;r++)for(let c=0;c<7;c++){const lit=((c*3+r*5+Math.floor(t*3))%4)!==0;g.fillStyle=lit?'#ffe27a':'#7aa8d6';g.beginPath();g.rect(-136+c*40,-36+r*42,28,28);g.fill();g.lineWidth=4;g.stroke()}
 g.fillStyle='#5a3b22';g.beginPath();g.rect(-18,52,36,38);g.fill();g.lineWidth=6;g.stroke();g.restore()}
function tiny(x,y,s,t=0){g.save();g.translate(x,y);g.scale(s,s);stroke();
 g.fillStyle='#f1e6c8';g.beginPath();g.rect(-75,-10,150,110);g.fill();g.stroke();
 g.fillStyle='#3a8f5a';g.beginPath();g.moveTo(-95,-10);g.lineTo(0,-85);g.lineTo(95,-10);g.closePath();g.fill();g.stroke();
 g.fillStyle='#ffe27a';g.beginPath();g.rect(-55,15,40,40);g.fill();g.stroke();
 g.fillStyle='#5a3b22';g.beginPath();g.rect(15,35,40,65);g.fill();g.stroke();
 g.fillStyle='#fff';g.font='44px "Luckiest Guy"';g.textAlign='center';g.fillText('1',0,-20+0);
 g.restore();const k=(Math.sin(t*5)+1)/2;g.save();g.translate(x,y);g.scale(s,s);g.fillStyle='#fff';for(const [a,b] of [[-110,-70],[115,-20],[-120,20]]){g.globalAlpha=k;g.beginPath();g.arc(a,b,6+k*4,0,7);g.fill();g.globalAlpha=1-k;g.beginPath();g.arc(a+20,b-18,5,0,7);g.fill()}g.restore()}
function glove(x,y,s,t=0){g.save();g.translate(x,y);g.scale(s,s);g.rotate(-.35+Math.sin(t*9)*.06);stroke();
 g.fillStyle='#e0242c';g.beginPath();g.roundRect(-85,-110,170,170,70);g.fill();g.stroke();
 g.beginPath();g.ellipse(-82,-5,34,50,.3,0,7);g.fill();g.stroke();
 g.fillStyle='#fff';g.beginPath();g.roundRect(-70,50,140,64,14);g.fill();g.stroke();
 g.strokeStyle='#9d1218';g.lineWidth=6;g.beginPath();g.moveTo(-40,-70);g.quadraticCurveTo(0,-95,45,-70);g.stroke();g.restore()}
function chatring(x,y,s,t=0){g.save();g.translate(x,y);g.scale(s,s);stroke();
 g.fillStyle='#25c25e';g.beginPath();g.roundRect(-130,-110,230,160,40);g.fill();g.stroke();
 g.beginPath();g.moveTo(-80,45);g.lineTo(-110,100);g.lineTo(-30,50);g.closePath();g.fill();g.stroke();
 g.fillStyle='#fff';[[-70,-30],[-15,-30],[40,-30]].forEach(([a,b],i)=>{g.beginPath();g.arc(a,b+Math.sin(t*6+i)*6,13,0,7);g.fill()});
 g.save();g.translate(95,65);g.rotate(Math.sin(t*3)*.12);g.strokeStyle='#ffd400';g.lineWidth=14;g.beginPath();g.arc(0,12,38,0,7);g.stroke();g.strokeStyle='#000';g.lineWidth=4;g.beginPath();g.arc(0,12,48,0,7);g.stroke();g.beginPath();g.arc(0,12,29,0,7);g.stroke();
 g.fillStyle='#9fe8ff';g.beginPath();g.moveTo(0,-54);g.lineTo(18,-34);g.lineTo(0,-14);g.lineTo(-18,-34);g.closePath();g.fill();g.lineWidth=5;g.stroke();g.restore();g.restore()}
// ---------- rounds ----------
const R=[
 {n:1,qs:0,q:'hook',w:'r1w',x:'r1x',
  A:{icon:pizza,label:'ONLY PIZZA',sub:'EVERY MEAL · FOR LIFE'},B:{icon:burger,label:'ONLY BURGERS',sub:'EVERY MEAL · FOR LIFE'}},
 {n:2,qs:T.r2q.start-.05,q:'r2q',w:'r2w',x:null,
  A:{icon:mansion,label:'GIANT MANSION',sub:'COMPLETELY ALONE'},B:{icon:tiny,label:'TINY ROOM',sub:'EVERYONE YOU LOVE NEXT DOOR'}},
 {n:3,qs:T.r3q.start-.05,q:'r3q',w:'r3w',x:'r3x',
  A:{icon:glove,label:'BOX MIKE TYSON',sub:'3 MINUTES · ONE ROUND'},B:{icon:chatring,label:'MARRY YOUR #2',sub:'2ND IN YOUR WHATSAPP SHARE LIST'}}];
R.forEach(r=>{r.ws=T[r.w].start});R[0].we=R[1].qs;R[1].we=R[2].qs;R[2].we=PU-.05;
const roundAt=t=>t<R[1].qs?R[0]:t<R[2].qs?R[1]:R[2];
// ---------- subtitles from real word times ----------
const KEY=/^(ruined|forever|echoes|laughter|alone|heaven|sick|favourite|survive|knockout|empty|house|lifetime|million|billion|thousand|hundred|twenty-six|forty-four|thirty|fifty|fifty-four|five|three|minutes|pizza|burgers|meal|meals|days|mansion|tiny|tyson|tyson's|knockout|knockouts|marry|whatsapp|round|hurts|seconds|wins|cleaning|food|years|one|two)$/i;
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
function hud(t,r){g.save();g.fillStyle='rgba(0,0,0,.72)';g.beginPath();g.roundRect(28,38,236,84,42);g.fill();g.strokeStyle=YEL;g.lineWidth=5;g.stroke();g.restore();outlined('WYR #3',146,82,56,YEL,'Lilita One',8);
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
// ---------- reveal scenes (no numbers, just feeling) ----------
function face(x,y,r,sick,t){g.save();g.translate(x,y);if(sick)g.rotate(Math.sin(t*9)*.07);stroke('#000',8);
 g.fillStyle=sick?'#9be564':'#ffd400';g.beginPath();g.arc(0,0,r,0,7);g.fill();g.stroke();g.fillStyle='#000';
 if(!sick){g.beginPath();g.arc(-r*.35,-r*.2,r*.1,0,7);g.arc(r*.35,-r*.2,r*.1,0,7);g.fill();g.lineWidth=9;g.beginPath();g.arc(0,r*.05,r*.5,.15,Math.PI-.15);g.stroke()}
 else{g.lineWidth=8;for(const sx of[-1,1]){g.beginPath();g.moveTo(sx*r*.35-r*.14,-r*.32);g.lineTo(sx*r*.35+r*.14,-r*.08);g.moveTo(sx*r*.35+r*.14,-r*.32);g.lineTo(sx*r*.35-r*.14,-r*.08);g.stroke()}
  g.beginPath();g.moveTo(-r*.5,r*.5);for(let i=1;i<=6;i++)g.lineTo(-r*.5+i*r/6,r*.5+(i%2?-1:1)*r*.1);g.stroke();
  g.fillStyle='#7fd4ff';g.beginPath();g.moveTo(r*.85,-r*.4);g.quadraticCurveTo(r*1.05,-r*.1,r*.85,r*.05);g.quadraticCurveTo(r*.65,-r*.1,r*.85,-r*.4);g.fill()}
 g.restore()}
function person(x,y,s,col,t,wave){g.save();g.translate(x,y);g.scale(s,s);stroke('#000',7);g.fillStyle=col;g.beginPath();g.arc(0,-60,30,0,7);g.fill();g.stroke();
 g.beginPath();g.roundRect(-30,-25,60,85,22);g.fill();g.stroke();if(wave){g.beginPath();g.moveTo(28,-10);g.lineTo(55,-45+Math.sin(t*10)*10);g.stroke()}g.restore()}
function head(top,s1,s2,col=YEL){const y=top?360:1160;outlined(s1,640,y,fit(s1,150,'Luckiest Guy',700),col,'Luckiest Guy',18);if(s2)outlined(s2,640,y+125,fit(s2,58,'Lilita One',700),'#fff','Lilita One',10)}
function banner(t,t0,txt1,txt2){if(t<t0)return;const c=t-t0;scaled(back(c/.25),540,1805,()=>{g.fillStyle=GRN;g.beginPath();g.roundRect(-490,-78,980,156,34);g.fill();outlined(txt1,0,-24,fit(txt1,72,'Luckiest Guy',920),'#0b0e14','Luckiest Guy',0);outlined(txt2,0,40,fit(txt2,62,'Luckiest Guy',920),'#0b0e14','Luckiest Guy',0)});
 if(c<.4){g.fillStyle=`rgba(53,255,122,${.22*(1-c/.4)})`;g.fillRect(0,0,1080,1920)}}
function sceneReveal(t,r){split();const u=t-r.ws;
 tag(90,215,'A');tag(90,1095,'B');r.A.icon(190,430,.62,t);r.B.icon(190,1210,.62,t);
 if(r.n===1){const sick=u>2.6,k=back((u-2.6)/.3);
  for(const top of[true,false]){const y0=top?0:972;head(top,sick?'YEAR TEN':'DAY ONE',sick?'YOU SMELL IT. YOU FEEL SICK.':'PURE HEAVEN');
   scaled(sick?k:back(u/.3),540,top?700:1450,()=>face(0,0,105,sick,t))}
  banner(t,T.r1x.start+1.9,'RUINED FOREVER','YOUR FAVOURITE FOOD')}
 else if(r.n===2){const e=T.r2w.start+1.35;
  head(true,u<1.3?'SILENCE':'ECHOES','NOBODY ELSE HOME');
  person(540,730,1.35,'#e9e2d0',t,false);
  for(let i=0;i<3;i++){const c=t-e-i*.35;if(c>0){g.save();g.globalAlpha=Math.max(0,1-c/1.2);g.strokeStyle='#fff';g.lineWidth=6;g.beginPath();g.arc(540,700,60+c*230,0,7);g.stroke();g.restore()}}
  head(false,u<2.6?'SO CLOSE':'LAUGHTER','EVERYONE YOU LOVE, NEXT DOOR');
  [[300,'#ffd400'],[470,'#ff7a7a'],[640,'#7ad0ff'],[810,'#9be564']].forEach(([x,c],i)=>person(x,1510-(Math.sin(t*7+i*1.7)>.6?14:0),1.0,c,t,true));
  if(u>3.55){for(let i=0;i<5;i++){const c=(u-3.55-i*.12);if(c>0){const f=cl(c/.9);g.save();g.globalAlpha=1-f;outlined('HA',250+i*140,1400-f*60,60,'#fff','Luckiest Guy',8);g.restore()}}}
  banner(t,T.r2w.start+4.1,'BIGGER ISN\'T HAPPIER','WHO WOULD BE WITH YOU?')}
 else{const w=T.r3w,x=T.r3x,hit=w.start+2.7;
  head(true,t<hit?'ONE PUNCH':'KNOCKOUT',t<hit?'TYSON HITS HARD':'LIGHTS OUT');
  if(t>=hit){const c=t-hit;for(let i=0;i<3;i++){const d=c-i*.12;if(d>0){g.save();g.globalAlpha=Math.max(0,1-d/.7);g.strokeStyle='#fff';g.lineWidth=14;g.beginPath();g.arc(540,740,40+d*520,0,7);g.stroke();g.restore()}}
   if(c<.35){g.save();g.translate((Math.random()-.5)*26,(Math.random()-.5)*26)}else g.save();g.restore()}
  glove(540,740,1.1+(t>=hit?Math.max(0,.3-(t-hit))*1.6:0),t);
  if(t<x.start){head(false,'AND THEN...','???');chatring(540,1480,.9,t)}
  else{const c=t-x.start,p=1+.04*Math.sin(c*9);head(false,'EVERY DAY','NO TAKE-BACKS');g.save();g.translate(540,1500);g.scale(p,p);outlined('FOREVER',0,0,170,'#fff','Luckiest Guy',16);g.restore()}
  banner(t,x.start+2.9,'PAIN ENDS','FOREVER DOESN\'T')}
 subtitle(t,1650);orc(t)}
// ---------- punchline ----------
function scenePun(t){const p=t-PU+.05;split();
 const row=(y,k0,icon,big,small,col)=>{scaled(back((p-k0)/.3),540,y,()=>{icon(-330,0,.5,t);outlined(big,110,-28,fit(big,120,'Luckiest Guy',640),col,'Luckiest Guy',18);outlined(small,110,62,fit(small,52,'Lilita One',640),'#fff','Lilita One',10)})};
 row(200,0.1,pizza,'RUINED FOOD','EVERY MEAL, FOR LIFE',YEL);
 row(420,1.5,mansion,'EMPTY HOUSE','AND NOBODY THERE',YEL);
 row(640,2.9,glove,'A KNOCKOUT','TYSON, 3 MINUTES',YEL);
 row(860,4.2,chatring,'OR FOREVER','WITH YOUR #2',YEL);
 scaled(back((p-7.0)/.3),540,1280,()=>{outlined('WHICH ONE WOULD',0,-75,fit('WHICH ONE WOULD',120,'Luckiest Guy',980),'#fff','Luckiest Guy',20);outlined('YOU SURVIVE?',0,70,150,YEL,'Luckiest Guy',20)});
 scaled(back((p-7.6)/.3),540,1590,()=>{g.fillStyle='rgba(0,0,0,.6)';g.beginPath();g.roundRect(-440,-60,880,120,40);g.fill();outlined('COMMENT A OR B  +  YOUR PICK',0,0,fit('COMMENT A OR B  +  YOUR PICK',60,'Lilita One',820),'#fff','Lilita One',8)});
 subtitle(t,1800)}
function outro(t){const p=t-OUT;g.fillStyle='#000';g.fillRect(0,0,1080,1920);g.globalAlpha=sm(p/.15);
 scaled(back(p/.3),540,700,()=>outlined('@fennixol',0,0,170,'#fff','Luckiest Guy',20));
 scaled(back((p-.12)/.3),540,900,()=>outlined('SEND THIS TO',0,0,100,YEL,'Luckiest Guy',16));
 scaled(back((p-.2)/.3),540,1030,()=>outlined('YOUR #2 CONTACT',0,0,100,YEL,'Luckiest Guy',16));
 scaled(back((p-.5)/.3),540,1230,()=>chatring(0,0,.8,t));
 scaled(back((p-.6)/.3),540,1470,()=>{outlined('FOLLOW FOR MORE',0,0,80,'#fff')});
 scaled(back((p-.7)/.3),540,1570,()=>outlined('A NEW WOULD YOU RATHER EVERY DAY',0,0,fit('A NEW WOULD YOU RATHER EVERY DAY',46,'Lilita One',960),'#aaa','Lilita One',8));g.globalAlpha=1}
window.renderFrame=function(t){g.setTransform(1,0,0,1,0,0);g.globalAlpha=1;g.fillStyle='#000';g.fillRect(0,0,1080,1920);
 if(t>=OUT){outro(t);return}
 if(t>=PU-.05){scenePun(t);hud(t,null)}
 else{const r=roundAt(t);if(t<r.ws)sceneQ(t,r);else sceneReveal(t,r);hud(t,r);
  if(t>=r.ws&&t<r.ws+.18){g.fillStyle=`rgba(255,255,255,${.7*(1-(t-r.ws)/.18)})`;g.fillRect(0,0,1080,1920)}
  if(r.n>1&&t>=r.qs&&t<r.qs+.15){g.fillStyle=`rgba(255,255,255,${.6*(1-(t-r.qs)/.15)})`;g.fillRect(0,0,1080,1920)}}};
Promise.all([document.fonts.load('84px "Lilita One"'),document.fonts.load('128px "Luckiest Guy"')]).then(()=>window.ready=true);
