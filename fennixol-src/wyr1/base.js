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
