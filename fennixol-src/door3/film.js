const cv=document.getElementById('c'),g=cv.getContext('2d');
const T=window.TIMING,L=Object.fromEntries(T.lines.map(l=>[l.id,l]));
const cl=(x,a=0,b=1)=>Math.max(a,Math.min(b,x)),mix=(a,b,k)=>a+(b-a)*k,sm=k=>{k=cl(k);return k*k*(3-2*k)},out=k=>1-Math.pow(1-cl(k),3);
const back=k=>{k=cl(k);const c=1.9;return 1+(c+1)*Math.pow(k-1,3)+c*Math.pow(k-1,2)};
let seed=1;const rnd=()=>(seed=(seed*16807)%2147483647)/2147483647;
const BG='#07080c',WHITE='#f4f6fb',DIM='#8a90a6',RED='#ff3b53',GREEN='#2cf59a',GOLD='#ffd166';
const ACC=['#ff4d6d','#5b8cff','#b46cff'];
function rr(x,y,w,h,r){g.beginPath();g.roundRect(x,y,w,h,r)}
function text(s,x,y,size,col=WHITE,wt=900,ls=0,alpha=1){g.save();g.globalAlpha*=alpha;g.font=`${wt} ${size}px Montserrat`;g.textAlign='center';g.textBaseline='middle';g.letterSpacing=ls+'px';
 const w=g.measureText(s).width;if(w>980){g.translate(x,y);g.scale(980/w,980/w);x=y=0}g.fillStyle=col;g.fillText(s,x,y);g.restore()}
function pop(s,x,y,size,col,u,wt=900,ls=0){if(u<0)return;const k=back(u/.22);g.save();g.translate(x,y);g.scale(mix(.6,1,k),mix(.6,1,k));text(s,0,0,size,col,wt,ls,cl(u/.08));g.restore()}
function glow(col,blur,fn){g.save();g.shadowColor=col;g.shadowBlur=blur;fn();g.restore()}
function background(t,tint){g.fillStyle=BG;g.fillRect(0,0,1080,1920);
 const r=g.createRadialGradient(540,900,50,540,900,1100);r.addColorStop(0,tint+'2b');r.addColorStop(1,tint+'00');g.fillStyle=r;g.fillRect(0,0,1080,1920);
 g.strokeStyle='rgba(255,255,255,.035)';g.lineWidth=2;const o=(t*24)%90;for(let x=0;x<=1080;x+=90){g.beginPath();g.moveTo(x,0);g.lineTo(x,1920);g.stroke()}for(let y=o-90;y<1920;y+=90){g.beginPath();g.moveTo(0,y);g.lineTo(1080,y);g.stroke()}
 seed=11;for(let i=0;i<40;i++){const x=rnd()*1080,s=1.5+rnd()*3,y=((rnd()*1920-t*(20+rnd()*60))%1920+1920)%1920;g.fillStyle=`rgba(255,255,255,${.08+rnd()*.18})`;g.beginPath();g.arc(x,y,s,0,7);g.fill()}}
// ---------- flat figure (feet at x,y; height 300*s) ----------
function figure(x,y,s,o={}){const{col=WHITE,arms=.25,walk=0,lean=0,mood='calm',alpha=1}=o;g.save();g.translate(x,y);g.rotate(lean);g.scale(s,s);g.globalAlpha*=alpha;g.lineCap='round';g.strokeStyle=g.fillStyle=col;
 const leg=(sx,a)=>{g.lineWidth=34;g.beginPath();g.moveTo(sx*18,-105);g.lineTo(sx*24+Math.sin(a)*60,-18);g.stroke()};leg(-1,walk);leg(1,-walk);
 const arm=(sx)=>{const a=arms+(sx>0?walk:-walk)*.4;g.lineWidth=27;g.beginPath();g.moveTo(sx*40,-188);g.lineTo(sx*(40+Math.sin(a)*92),-188+Math.cos(a)*92);g.stroke()};arm(-1);arm(1);
 rr(-43,-212,86,128,40);g.fill();g.beginPath();g.arc(0,-264,46,0,7);g.fill();
 g.fillStyle=g.strokeStyle=BG;g.lineWidth=7;const e=(sx)=>{if(mood==='x'){for(const d of[-1,1]){g.beginPath();g.moveTo(sx*16-8,-272-8*d);g.lineTo(sx*16+8,-272+8*d);g.stroke()}}else{g.beginPath();g.arc(sx*16,-270,mood==='fear'?9:6.5,0,7);g.fill()}};e(-1);e(1);
 g.beginPath();if(mood==='fear'){g.ellipse(0,-243,9,13,0,0,7);g.fill()}else if(mood==='happy'){g.arc(0,-252,17,.15,3);g.stroke()}else{g.moveTo(-10,-242);g.lineTo(10,-242);g.stroke()}g.restore()}
// ---------- door ----------
// x = centre, y = floor, open 0..1
function door(x,y,w,h,n,o={}){const{open=0,hi=0,dim=0,dead=false,win=false}=o,col=win?GREEN:dead?'#4a4f60':ACC[n-1];g.save();g.globalAlpha*=1-dim*.65;
 if(open>0){const r=g.createLinearGradient(0,y-h,0,y);r.addColorStop(0,'#000');r.addColorStop(1,col+'88');g.fillStyle=r;rr(x-w/2,y-h,w,h,26);g.fill()}
 const lw=w*(1-open*.82);g.save();rr(x-w/2,y-h,w,h,26);g.clip();const f=g.createLinearGradient(x-w/2,y-h,x+w/2,y);f.addColorStop(0,'#1d2030');f.addColorStop(1,'#0e1018');g.fillStyle=f;rr(x-w/2,y-h,lw,h,26);g.fill();
 if(open<.4){g.strokeStyle=col+'55';g.lineWidth=3;rr(x-w/2+26,y-h+30,lw-52,h-60,16);g.stroke();text(String(n),x-(w-lw)/2,y-h*.6,w*.52,col,900);g.fillStyle=WHITE;rr(x-w/2+lw-52,y-h*.34,16,64,8);g.fill()}g.restore();
 glow(col,34+hi*50,()=>{g.strokeStyle=col;g.lineWidth=7+hi*6;rr(x-w/2,y-h,w,h,26);g.stroke()});
 g.fillStyle=col;g.globalAlpha*=.22;g.beginPath();g.ellipse(x,y+30,w*.62,22,0,0,7);g.fill();g.restore();
 if(dead){g.save();g.strokeStyle=RED;g.lineWidth=20;g.lineCap='round';glow(RED,30,()=>{g.beginPath();g.moveTo(x-70,y-h/2-70);g.lineTo(x+70,y-h/2+70);g.moveTo(x+70,y-h/2-70);g.lineTo(x-70,y-h/2+70);g.stroke()});g.restore()}}
const DX=[200,540,880];
function row(t,y,o=()=>({})){DX.forEach((x,i)=>door(x,y,280,560,i+1,o(i)))}
// ---------- captions ----------
const words=[];for(const l of T.lines){const w=l.text.split(/\s+/);const wt=w.map(s=>s.length+2+(/[.!?,]$/.test(s)?3:0)),sum=wt.reduce((a,b)=>a+b);let c=l.start;w.forEach((s,i)=>{const d=(l.end-l.start)*wt[i]/sum;words.push({s,a:c,b:c+d,line:l.id,i});c+=d})}
function captions(t){const line=T.lines.find(l=>t>=l.start-.05&&t<l.end+.25);if(!line||line.id==='a')return;const ws=words.filter(w=>w.line===line.id);let now=0;ws.forEach((w,i)=>{if(t>=w.a)now=i});
 const start=Math.floor(now/3)*3,part=ws.slice(start,start+3);g.save();g.font='900 62px Montserrat';const gap=22,wid=part.map(w=>g.measureText(w.s.toUpperCase()).width),tot=wid.reduce((a,b)=>a+b)+gap*(part.length-1),sc=Math.min(1,900/tot);
 g.translate(540,line.id==="g"?(t<G.start+.75?455:1590):({e:1700,f:1700}[line.id]||1470));g.scale(sc,sc);g.fillStyle='rgba(0,0,0,.62)';rr(-tot/2-34,-58,tot+68,116,30);g.fill();let x=-tot/2;g.textBaseline='middle';part.forEach((w,i)=>{g.fillStyle=start+i===now?GOLD:WHITE;g.fillText(w.s.toUpperCase(),x,3);x+=wid[i]+gap});g.restore()}
// ---------- effects ----------
function shards(x,y,u,col){if(u<0)return;seed=91;for(let i=0;i<90;i++){const a=rnd()*6.283,v=200+rnd()*900,px=x+(rnd()-.5)*90+Math.cos(a)*v*(1-Math.exp(-u*3))/1.6,py=y+(rnd()-.5)*220+Math.sin(a)*v*(1-Math.exp(-u*3))/1.6+u*u*420,s=8+rnd()*22;g.save();g.translate(px,py);g.rotate(u*(rnd()-.5)*14);g.globalAlpha=cl(1.5-u);g.fillStyle=col;g.fillRect(-s/2,-s/2,s,s);g.restore()}}
function stamp(s,u,y=640){if(u<0)return;const k=out(u/.16);g.save();g.translate(540,y);g.rotate(-.09);g.scale(mix(2.4,1,k),mix(2.4,1,k));g.globalAlpha=k;g.fillStyle='rgba(7,8,12,.88)';rr(-430,-92,860,184,22);g.fill();glow(RED,40,()=>{g.strokeStyle=RED;g.lineWidth=12;rr(-430,-92,860,184,22);g.stroke()});text(s,0,5,98,RED,900,4);g.restore()}
function lock(x,y,u){const k=back(u/.25);g.save();g.translate(x,y);g.scale(k,k);g.strokeStyle=RED;g.fillStyle=RED;g.lineWidth=16;glow(RED,24,()=>{g.beginPath();g.arc(0,-24,32,Math.PI,0);g.lineTo(32,6);g.moveTo(-32,-24);g.lineTo(-32,6);g.stroke();rr(-54,0,108,84,16);g.fill()});g.restore()}
// room shell, figure inside, door shuts behind
function room(t,col,n,u){background(t,col);g.save();g.strokeStyle=col+'66';g.lineWidth=4;g.strokeRect(90,420,900,960);for(const[a,b,c,d]of[[90,420,0,260],[990,420,1080,260],[90,1380,0,1660],[990,1380,1080,1660]]){g.beginPath();g.moveTo(a,b);g.lineTo(c,d);g.stroke()}g.restore();
 // the entrance behind the figure
 const shut=sm((u-.25)/.35);g.save();g.fillStyle='#c9d4ff';g.globalAlpha=.16*(1-shut);rr(400,830,280,550,20);g.fill();g.restore();door(540,1380,280,550,n,{open:1-shut});if(u>.65){lock(540,560,u-.65);pop('LOCKED',540,715,48,RED,u-.7,700,10)}}
// ---------- timeline ----------
const A=L.a,B=L.b,C=L.c,D=L.d,E=L.e,F=L.f,G=L.g,H=L.h;
const CD0=B.end+.1,CD1=C.start-.15,R2=C.start-.15,FROZE=D.end+.25,R1=E.start-.15,DROP=E.start+1.15,SINK=F.start-.05,R3=G.start-.2,WIN=G.start+.75,END=H.start-.2;
const ICE='#8fe3ff',LAVA='#ff7a1a';
function pickScreen(t){background(t,'#5b8cff');
 const counting=t>=CD0;const n=Math.max(1,Math.ceil((CD1-t)/(CD1-CD0)*3));
 pop('PICK YOUR DOOR',540,330,84,WHITE,t-B.start,900,1);
 g.save();const k=back((t-B.start-1)/.3);if(t>B.start+1){g.translate(540,455);g.scale(k*(1+.035*Math.sin(t*10)),k*(1+.035*Math.sin(t*10)));glow(GOLD,34,()=>{g.fillStyle=GOLD;rr(-390,-52,780,104,52);g.fill()});text('COMMENT 1, 2 OR 3',0,3,52,BG,900)}g.restore();
 row(t,1320,i=>({hi:.5+.5*Math.sin(t*6-i*2.1)}));
 figure(540,1750,.7,{mood:'fear',arms:.35+.08*Math.sin(t*8)});
 if(counting){const left=cl((CD1-t)/(CD1-CD0)),u=((t-CD0)%((CD1-CD0)/3));g.lineWidth=18;g.lineCap='round';g.strokeStyle='rgba(255,255,255,.12)';g.beginPath();g.arc(540,625,92,0,7);g.stroke();const c=left<.34?RED:WHITE;glow(c,26,()=>{g.strokeStyle=c;g.beginPath();g.arc(540,625,92,-1.5708,-1.5708+6.2832*left);g.stroke()});pop(String(n),540,630,112,c,u+.05)}}
window.renderFrame=function(t){
 g.setTransform(1,0,0,1,0,0);g.globalAlpha=1;g.save();let shake=0,flash=null;
 const sh=(a,b,d=.45)=>{if(t>=a&&t<a+d)shake=Math.max(shake,b*(1-(t-a)/d))};
 sh(0,34,.55);sh(FROZE,40,.55);sh(DROP,48,.6);sh(SINK,36,.5);sh(WIN,24,.4);sh(R2+.55,18,.25);sh(R1+.55,18,.25);
 if(shake)g.translate(Math.sin(t*97)*shake,Math.sin(t*83+1)*shake);
 if(t<B.start-.15){ // HOOK
  background(t,'#ff3b53');const z=1+.12*(1-out(t/.5))+t*.012;g.translate(540,960);g.scale(z,z);g.translate(-540,-960);
  const w2=A.start+(A.end-A.start)*.36;
  pop('2 DOORS',540,325,150,WHITE,t+.2);pop('KILL YOU',540,475,150,RED,t+.12);
  const money=t-w2;if(money>0){pop('1 GIVES YOU',540,640,72,WHITE,money,700,2);glow(GREEN,40,()=>pop('$3,000,000',540,760,134,GREEN,money-.18))}
  row(t,1420,i=>({hi:.5+.5*Math.sin(t*13-i*2),open:.1+.07*Math.sin(t*15+i*2)}));
  figure(540,1745,.8,{mood:'fear',arms:1.2+.25*Math.sin(t*17)});
  if(t<.14)flash=['#ff3b53',.28*(1-t/.14)]}
 else if(t<R2){pickScreen(t)}
 else if(t<R1){ // door 2: deep freeze
  const u=t-R2;room(t,'#5b8cff',2,u);const dead=t>=FROZE;
  const k=sm((t-C.end+.3)/(FROZE-C.end+.3));
  g.save();const fr=g.createLinearGradient(0,1380,0,1380-960);fr.addColorStop(0,'rgba(143,227,255,.42)');fr.addColorStop(1,'rgba(143,227,255,0)');g.globalAlpha=k;g.fillStyle=fr;g.fillRect(90,420,900,960);
  // icicles grow from the ceiling, frost climbs the walls
  g.fillStyle='rgba(205,244,255,.85)';seed=23;for(let i=0;i<14;i++){const x=95+i*64,h=(50+rnd()*130)*k;g.beginPath();g.moveTo(x,420);g.lineTo(x+30,420+h);g.lineTo(x+60,420);g.fill()}
  seed=41;for(let i=0;i<150;i++){const side=rnd()<.5,yy=1380-rnd()*960*k,x=side?90+rnd()*170*k:990-rnd()*170*k,s=5+rnd()*16;g.globalAlpha=k*(.25+rnd()*.5);g.beginPath();g.moveTo(x,yy-s);g.lineTo(x+s*.6,yy);g.lineTo(x,yy+s);g.lineTo(x-s*.6,yy);g.fill()}g.restore();
  seed=77;for(let i=0;i<110;i++){const sp=500+rnd()*700,x=90+((rnd()*900+u*sp*.5)%900),y=420+((rnd()*960+u*sp)%960);g.fillStyle=`rgba(255,255,255,${(.3+rnd()*.6)*sm(u-.5)})`;g.beginPath();g.arc(x,y,2+rnd()*5,0,7);g.fill()}
  const shiver=(!dead&&u>.8)?Math.sin(t*55)*10*(1-k*.8):0;
  figure(540+shiver,1368,1.15,{col:dead?'#bdeeff':WHITE,mood:dead?'x':u>.6?'fear':'calm',walk:u<.3?Math.sin(t*20)*.5:0,arms:dead?1.5:u>.6?mix(.7,1.5,k):.25});
  const ih=dead?470:470*k*.8;if(ih>5){g.save();g.beginPath();g.moveTo(360,1380);g.lineTo(380,1380-ih*.86);g.lineTo(450,1380-ih);g.lineTo(560,1380-ih*.93);g.lineTo(660,1380-ih*1.02);g.lineTo(710,1380-ih*.8);g.lineTo(725,1380);g.closePath();g.fillStyle=dead?'rgba(143,227,255,.42)':'rgba(143,227,255,.3)';g.fill();glow(ICE,30,()=>{g.strokeStyle=ICE;g.lineWidth=7;g.stroke()});g.strokeStyle='rgba(255,255,255,.6)';g.lineWidth=6;g.beginPath();g.moveTo(405,1340);g.lineTo(415,1380-ih*.75);g.moveTo(660,1300);g.lineTo(665,1380-ih*.6);g.stroke();g.restore()}
  if(u>.9){const temp=Math.round(mix(20,-196,k));g.save();g.globalAlpha*=sm((u-.9)/.2);g.fillStyle='rgba(7,8,12,.82)';rr(400,751,280,72,36);g.fill();text(temp+'°C',540,790,56,ICE,900,2);g.restore()}
  if(dead){const d=t-FROZE;shards(540,1100,d,ICE);stamp('ELIMINATED',d-.1,960);if(d<.3)flash=['#cdf4ff',.85*(1-d/.3)]}
  pop('DOOR 2',540,300,100,'#5b8cff',u,900,6)}
 else if(t<R3){ // door 1: the floor opens over lava
  const u=t-R1;room(t,'#ff4d6d',1,u);const open=sm((t-DROP)/.22),dead=t>=SINK;
  const crack=cl((t-E.start-.45)/(DROP-E.start-.45));
  const lavaTop=1560;
  g.save();const lg=g.createLinearGradient(0,lavaTop-60,0,1920);lg.addColorStop(0,'#ffd166');lg.addColorStop(.18,LAVA);lg.addColorStop(1,'#7a0f12');
  g.globalAlpha=.25+.75*open;glow(LAVA,70,()=>{g.fillStyle=lg;g.beginPath();g.moveTo(90,1920);for(let x=90;x<=990;x+=30)g.lineTo(x,lavaTop+Math.sin(x*.025+t*6)*18+Math.sin(x*.061-t*9)*9);g.lineTo(990,1920);g.fill()});
  seed=13;for(let i=0;i<16;i++){const x=120+rnd()*840,p=(t*(.5+rnd())+rnd())%1;g.fillStyle=`rgba(255,209,102,${1-p})`;g.beginPath();g.arc(x,lavaTop+30-p*(open?420:90),4+rnd()*9,0,7);g.fill()}g.restore();
  // figure drops into the lava and is gone
  if(!dead){const f=cl((t-DROP-.12)/(SINK-DROP-.12)),fy=mix(1368,1850,f*f);g.save();g.beginPath();g.rect(0,0,1080,lavaTop+20);g.clip();figure(540+(crack>0&&!open?Math.sin(t*40)*9:0),fy,1.15,{mood:u>.5?'fear':'calm',walk:u<.3?Math.sin(t*20)*.5:open?Math.sin(t*30)*.4:0,arms:open?2.8:u>.5?1.7:.25,lean:Math.sin(f*3)*.25});g.restore()}
  // two floor hatches
  for(const sx of[-1,1]){g.save();g.translate(540+sx*450,1380);g.rotate(-sx*open*1.45);g.fillStyle='#1d2030';const x0=sx<0?0:-450;g.fillRect(x0,0,450,46);glow('#ff4d6d',22,()=>{g.fillStyle='#ff4d6d';g.fillRect(x0,0,450,9)});g.restore()}
  if(crack>0&&open<.05){g.save();g.lineCap='round';glow(LAVA,26,()=>{g.strokeStyle='#ffb347';g.lineWidth=7;seed=57;for(let i=0;i<7;i++){let x=540,y=1386;g.beginPath();g.moveTo(x,y);for(let j=0;j<5;j++){x+=(i-3)*30*crack+(rnd()-.5)*40*crack;y+=(rnd()-.5)*34;g.lineTo(x,y)}g.stroke()}});g.restore()}
  if(dead){const d=t-SINK;shards(540,lavaTop,d,LAVA);stamp('ELIMINATED',d-.08,960);if(d<.3)flash=['#ff7a1a',.8*(1-d/.3)]}
  pop('DOOR 1',540,300,100,'#ff4d6d',u,900,6)}
 else if(t<END){ // door 3: money
  const u=t-R3,won=t>=WIN,w=t-WIN;
  if(!won){background(t,'#b46cff');pop('DOOR 3',540,300,100,'#b46cff',u,900,6);const o=sm((u-.35)/.6);const z=1+sm(u/.95)*.28;g.translate(540,1050);g.scale(z,z);g.translate(-540,-1050);door(540,1380,360,720,3,{open:o,hi:1});figure(540,mix(1760,1380,sm(u/.95)),mix(.9,.6,sm(u/.95)),{walk:Math.sin(t*16)*.6})}
  else{background(t,'#2cf59a');g.save();g.translate(540,900);g.rotate(w*.25);for(let i=0;i<14;i++){g.rotate(6.2832/14);g.fillStyle='rgba(44,245,154,.075)';g.beginPath();g.moveTo(0,0);g.lineTo(1400,-110);g.lineTo(1400,110);g.fill()}g.restore();
   seed=5;for(let i=0;i<70;i++){const x=rnd()*1080,sp=260+rnd()*420,y=((rnd()*2100+w*sp)%2100)-100,r=rnd()*6;g.save();g.translate(x,y);g.rotate(Math.sin(w*3+r)*.9);g.scale(1,.35+.65*Math.abs(Math.cos(w*4+r)));if(i%3){g.fillStyle='#17b877';rr(-48,-25,96,50,8);g.fill();g.strokeStyle='#8dffcc';g.lineWidth=3;rr(-40,-17,80,34,5);g.stroke();text('$',0,2,32,'#d9ffee')}else{g.fillStyle=GOLD;g.beginPath();g.arc(0,0,22,0,7);g.fill();text('$',0,2,26,'#8a5a00')}g.restore()}
   g.fillStyle='rgba(7,8,12,.86)';rr(60,300,960,320,44);g.fill();const j=Math.abs(Math.sin(w*7));figure(540,1330-j*80,1.5,{mood:'happy',arms:2.5+.25*Math.sin(w*14),walk:j*.25});
   const val=Math.round(mix(0,3000000,out(w/.9))/1000)*1000;pop('YOU WIN',540,380,100,WHITE,w,900,8);glow(GREEN,46,()=>pop('$'+val.toLocaleString('en-US'),540,530,144,GREEN,w-.05));if(w<.35)flash=['#ffffff',.85*(1-w/.35)]}}
 else{ // verdict + loop
  const u=t-END;background(t,'#5b8cff');pop('DID YOU',540,320,116,WHITE,u);pop('SURVIVE?',540,450,132,GOLD,u-.1);
  const back2=sm((t-(T.total-.7))/.6);
  row(t,1330,i=>({dead:i!==2&&back2<.5,win:i===2&&back2<.5,hi:i===2?.8:back2,open:back2*.1}));
  if(u>.3&&back2<.5){text('DEAD',200,680,44,RED,900,3);text('DEAD',540,680,44,RED,900,3);text('$3M',880,680,50,GREEN,900,3)}
  g.save();const k=back((u-.35)/.3);if(u>.35){g.translate(540,1620);g.scale(k*(1+.03*Math.sin(t*10)),k*(1+.03*Math.sin(t*10)));glow(WHITE,24,()=>{g.fillStyle=WHITE;rr(-380,-52,760,104,52);g.fill()});text('COMMENT YOUR DOOR',0,3,50,BG,900)}g.restore()}
 g.restore();
 captions(t);
 if(flash){g.globalAlpha=cl(flash[1]);g.fillStyle=flash[0];g.fillRect(0,0,1080,1920);g.globalAlpha=1}
};
document.fonts.load('900 100px Montserrat').then(()=>Promise.all([document.fonts.load('700 60px Montserrat'),document.fonts.load('500 40px Montserrat')])).then(()=>window.ready=true);
