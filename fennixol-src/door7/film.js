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
 g.translate(540,line.id==="g"?(t<G.start+.75?455:1590):1195);g.scale(sc,sc);g.fillStyle='rgba(0,0,0,.62)';rr(-tot/2-34,-58,tot+68,116,30);g.fill();let x=-tot/2;g.textBaseline='middle';part.forEach((w,i)=>{g.fillStyle=start+i===now?GOLD:WHITE;g.fillText(w.s.toUpperCase(),x,3);x+=wid[i]+gap});g.restore()}
// ---------- effects ----------
function shards(x,y,u,col){if(u<0)return;seed=91;for(let i=0;i<90;i++){const a=rnd()*6.283,v=200+rnd()*900,px=x+(rnd()-.5)*90+Math.cos(a)*v*(1-Math.exp(-u*3))/1.6,py=y+(rnd()-.5)*220+Math.sin(a)*v*(1-Math.exp(-u*3))/1.6+u*u*420,s=8+rnd()*22;g.save();g.translate(px,py);g.rotate(u*(rnd()-.5)*14);g.globalAlpha=cl(1.5-u);g.fillStyle=col;g.fillRect(-s/2,-s/2,s,s);g.restore()}}
function stamp(s,u,y=640){if(u<0)return;const k=out(u/.16);g.save();g.translate(540,y);g.rotate(-.09);g.scale(mix(2.4,1,k),mix(2.4,1,k));g.globalAlpha=k;g.fillStyle='rgba(7,8,12,.88)';rr(-430,-92,860,184,22);g.fill();glow(RED,40,()=>{g.strokeStyle=RED;g.lineWidth=12;rr(-430,-92,860,184,22);g.stroke()});text(s,0,5,98,RED,900,4);g.restore()}
function lock(x,y,u){const k=back(u/.25);g.save();g.translate(x,y);g.scale(k,k);g.strokeStyle=RED;g.fillStyle=RED;g.lineWidth=16;glow(RED,24,()=>{g.beginPath();g.arc(0,-24,32,Math.PI,0);g.lineTo(32,6);g.moveTo(-32,-24);g.lineTo(-32,6);g.stroke();rr(-54,0,108,84,16);g.fill()});g.restore()}
// room shell, figure inside, door shuts behind
function room(t,col,n,u){background(t,col);g.save();g.strokeStyle=col+'66';g.lineWidth=4;g.strokeRect(90,420,900,960);for(const[a,b,c,d]of[[90,420,0,260],[990,420,1080,260],[90,1380,0,1660],[990,1380,1080,1660]]){g.beginPath();g.moveTo(a,b);g.lineTo(c,d);g.stroke()}g.restore();
 // the entrance behind the figure
 const shut=sm((u-.25)/.35);g.save();g.fillStyle='#c9d4ff';g.globalAlpha=.16*(1-shut);rr(400,830,280,550,20);g.fill();g.restore();door(540,1380,280,550,n,{open:1-shut});if(u>.65){lock(540,560,u-.65);pop('LOCKED',540,715,48,RED,u-.7,700,10)}}

// ---------- 10 doors ----------
const TR0=[['lasers','LASERS','#ff3b53'],['floor','FLOOR GONE','#b46cff'],['gas','TOXIC GAS','#7dff4f'],['lava','LAVA','#ff7a1a'],['flood','FLOOD','#4fc3ff'],['crush','CRUSHER','#ff4d6d'],['ice','FREEZER','#8fe3ff'],['saws','SAW BLADES','#ffd166']];
const TR=[['spikes','SPIKES','#ff3b53'],['walls','CLOSING WALLS','#b46cff'],['boulder','BOULDERS','#ff7a1a'],['sand','QUICKSAND','#ffd166'],['storm','LIGHTNING','#5b8cff'],['hole','BLACK HOLE','#b46cff'],['cage','IRON CAGE','#8fe3ff'],['tornado','TORNADO','#7dff4f']];
const ORDER=[4,8,1,6,3,10,2,9],DOLLAR=5,JACK=7;
const ids=['t0','t1','t2','t3','t4','t5','t6','t7'];
const A=L.a,B=L.b,D1=L.d,G=L.g,H=L.h;
const REV=ids.map((id,i)=>({door:ORDER[i],tr:TR[i],s:L[id].start-.12,e:(i<7?L[ids[i+1]].start:D1.start)-.12,k:i}));
const CD0=B.end+.1,CD1=REV[0].s-.1,WIN=G.start+.7,END=H.start-.2;
const GX=i=>150+195*(i%5),GY=i=>i<5?1520:1820;
function grid(t,state,hl){for(let i=0;i<10;i++){const n=i+1;const st=state(n);door(GX(i),GY(i),150,230,n,{dead:st==='dead',win:st==='win',hi:hl===n?1:(st?0:.3+.3*Math.sin(t*5+i)),dim:st==='dead'?.2:0})}}
function panel(t,col,n,u,label){g.save();g.fillStyle='rgba(12,14,22,.9)';rr(90,300,900,780,36);g.fill();glow(col,28,()=>{g.strokeStyle=col;g.lineWidth=7;rr(90,300,900,780,36);g.stroke()});g.restore();pop('DOOR '+n,540,262,84,col,u,900,6)}
function trap(kind,p,t,col){ // p 0..1, death at .62
 const dead=p>=.62,d=(p-.62)/.38,FY=1050,s=.8;g.save();g.beginPath();rr(92,302,896,776,34);g.clip();
 const k=sm(p/.62);
 let fo={mood:dead?'x':p>.2?'fear':'calm',arms:dead?1.4:p>.2?1.6+.3*Math.sin(t*20):.25,col:WHITE,lean:0};let fy=FY,fx=540;
 g.fillStyle='#3a4054';g.fillRect(92,FY,896,40);
 if(kind==='lasers'){for(let i=0;i<7;i++){const y=380+i*95+Math.sin(t*3+i)*0;const on=(i%2?k:1-k*.5);g.save();g.globalAlpha=.25+.75*(p>.15);glow(RED,26,()=>{g.strokeStyle='#ff3b53';g.lineWidth=8;g.beginPath();g.moveTo(92,y+(p>.15?sm((p-.15)/.47)*(i%2?160:-160)+((i%2)?-160:160)*0:0));g.lineTo(988,y+(p>.15?sm((p-.15)/.47)*(i%2?160:-160):0));g.stroke()});g.restore()}}
 else if(kind==='floor'){const gap=450*sm((p-.15)/.3);g.fillStyle='#000';g.fillRect(92,FY,896,60);g.fillStyle='#3a4054';g.fillRect(92,FY,450-gap,40);g.fillRect(540+gap,FY,450-gap,40);const vg=g.createLinearGradient(0,FY,0,1080);vg.addColorStop(0,col);vg.addColorStop(1,'#000');g.globalAlpha=sm((p-.15)/.3);g.fillStyle=vg;g.fillRect(540-gap,FY+40,gap*2,40);g.globalAlpha=1;const f=Math.max(0,p-.35);fy=FY+f*f*5200;fo.lean=f*2.4}
 else if(kind==='gas'){seed=7;for(let i=0;i<30;i++){const bx=92+rnd()*896,r=90+rnd()*110,a=cl(k*1.6-rnd()*.4)*.4;if(a<=0)continue;const px=bx+Math.sin(t*(.5+rnd())+i)*60,py=330+rnd()*700-k*80;const rg=g.createRadialGradient(px,py,0,px,py,r);rg.addColorStop(0,`rgba(125,255,79,${a})`);rg.addColorStop(1,'rgba(125,255,79,0)');g.fillStyle=rg;g.fillRect(px-r,py-r,r*2,r*2)}if(dead)fo.lean=sm(d*2)*1.45}

 else if(kind==='spikes'){const h=mix(0,330,sm((p-.1)/.5));g.fillStyle='#c9d4ff';for(let x=92;x<988;x+=56){g.beginPath();g.moveTo(x,FY);g.lineTo(x+28,FY-h);g.lineTo(x+56,FY);g.fill()}if(p>.1)fy=FY-h*.9*sm((p-.1)/.5);if(dead)fo.lean=.5}
 else if(kind==='walls'){const w=mix(0,400,sm((p-.1)/.52));const wg=g.createLinearGradient(92,0,92+w,0);wg.addColorStop(0,'#5a6078');wg.addColorStop(1,'#2a2f3f');g.fillStyle=wg;g.fillRect(92,302,w,776);g.fillRect(988-w,302,w,776);g.fillStyle='#c9d4ff';for(let y=330;y<1060;y+=70){g.beginPath();g.moveTo(92+w,y);g.lineTo(92+w+36,y+20);g.lineTo(92+w,y+40);g.fill();g.beginPath();g.moveTo(988-w,y);g.lineTo(988-w-36,y+20);g.lineTo(988-w,y+40);g.fill()}}
 else if(kind==='boulder'){seed=21;for(let i=0;i<7;i++){const bx=150+rnd()*780,r=40+rnd()*45,st=.05+i*.07,q=cl((p-st)/.35);if(q<=0||q>=1&&false)continue;const by=mix(240,FY-r,q*q);g.fillStyle='#6b7088';g.beginPath();g.arc(bx,by,r,0,7);g.fill();g.fillStyle='#4a4f60';g.beginPath();g.arc(bx-r*.3,by-r*.2,r*.35,0,7);g.fill()}if(dead)fo.lean=1.2}
 else if(kind==='sand'){const sy=mix(FY+40,FY-170,k);g.fillStyle=col;g.fillRect(92,sy,896,1080-sy);g.fillStyle='#b8902a';for(let i=0;i<20;i++){g.fillRect(92+i*46+((t*40)%46),sy+10+(i%4)*30,24,5)}fy=FY+k*190}
 else if(kind==='storm'){g.fillStyle=`rgba(20,30,70,${.7*k})`;g.fillRect(92,302,896,776);const on=p>.2&&Math.sin(t*38)>-.2;if(on||dead){g.save();glow('#5b8cff',40,()=>{g.strokeStyle='#e6edff';g.lineWidth=14;g.beginPath();let x=300+((t*9)%1)*480,y=302;g.moveTo(x,y);while(y<FY-200){y+=90;x+=Math.sin(y*12+t*40)*60;g.lineTo(x,y)}g.lineTo(540,FY-250);g.stroke()});g.restore()}if(dead)fo.col='#5b8cff'}
 else if(kind==='hole'){const rr0=mix(10,300,k),hx=540,hy=640;const hg=g.createRadialGradient(hx,hy,rr0*.2,hx,hy,rr0*1.4);hg.addColorStop(0,'#000');hg.addColorStop(.6,'#000');hg.addColorStop(1,'rgba(180,108,255,0)');g.fillStyle=hg;g.beginPath();g.arc(hx,hy,rr0*1.4,0,7);g.fill();g.strokeStyle='#b46cff';g.lineWidth=8;for(let i=0;i<3;i++){g.beginPath();g.arc(hx,hy,rr0*(1+i*.14),t*3+i,t*3+i+2.4);g.stroke()}const q=Math.max(0,p-.25)/.5;fx=mix(540,hx,sm(q));fy=mix(FY,hy,sm(q));fo.lean=q*7;if(q>=1){fx=-999}}
 else if(kind==='cage'){const by=mix(300,FY,sm((p-.1)/.5));g.strokeStyle='#8fe3ff';g.lineWidth=14;for(let x=130;x<988;x+=95){g.beginPath();g.moveTo(x,300);g.lineTo(x,by);g.stroke()}g.fillStyle='#8fe3ff';g.fillRect(92,by-14,896,18);g.fillRect(92,300,896,18);if(p>.62){lock(540,1010,p-.62)}}
 else if(kind==='tornado'){const cx=540+Math.sin(t*3)*30;for(let i=0;i<26;i++){const y=320+i*30,w=mix(40,300,i/26)*sm(p/.5),x=cx+Math.sin(t*9+i*.5)*w*.6;g.strokeStyle=`rgba(125,255,79,${.15+.5*(i/26)})`;g.lineWidth=12;g.beginPath();g.moveTo(x-w,y);g.lineTo(x+w,y);g.stroke()}const q=Math.max(0,p-.2);fy=mix(FY,420,sm(q/.45));fx=cx+Math.sin(t*14)*80*sm(q/.3);fo.lean=q*14}
 else if(kind==='lava'||kind==='flood'||kind==='ice'){const c=kind==='lava'?'#ff7a1a':kind==='flood'?'rgba(79,195,255,.5)':'rgba(143,227,255,.5)';
  if(kind==='ice'){g.fillStyle=`rgba(143,227,255,${.45*k})`;g.fillRect(92,302,896,776);fo.col=dead?'#c8f0ff':WHITE;g.strokeStyle='rgba(220,250,255,.8)';g.lineWidth=4;seed=3;for(let i=0;i<14;i++){const x=rnd()*1080,y=rnd()*1080;g.beginPath();g.moveTo(x,y);g.lineTo(x+(rnd()-.5)*200*k,y+(rnd()-.5)*200*k);g.stroke()}}
  else{const wl=mix(1050,420,k);g.fillStyle=c;g.beginPath();g.moveTo(92,1080);g.lineTo(92,wl);for(let x=92;x<=988;x+=24)g.lineTo(x,wl+Math.sin(x*.03+t*5)*12);g.lineTo(988,1080);g.fill();if(kind==='lava'){g.strokeStyle='#ffd166';g.lineWidth=6;g.beginPath();for(let x=92;x<=988;x+=24){const y=wl+Math.sin(x*.03+t*5)*12;x===92?g.moveTo(x,y):g.lineTo(x,y)}g.stroke()}}}
 else if(kind==='crush'){const by=mix(300,FY,sm((p-.15)/.47));const cg=g.createLinearGradient(0,300,0,by);cg.addColorStop(0,'#2a2f3f');cg.addColorStop(1,'#5a6078');g.fillStyle=cg;g.fillRect(92,300,896,by-300);g.fillStyle='#8a90a6';for(let x=92;x<988;x+=60){g.beginPath();g.moveTo(x,by);g.lineTo(x+30,by+50);g.lineTo(x+60,by);g.fill()}if(dead)fy=FY+20}
 else if(kind==='saws'){for(let i=0;i<3;i++){const sx=mix(i%2?1000:80,540+(i-1)*90,sm((p-.1)/.5)),sy=640+i*140;g.save();g.translate(sx,sy);g.rotate(t*18*(i%2?-1:1));g.fillStyle='#c9d4ff';g.beginPath();for(let a=0;a<16;a++){const r=a%2?62:84;g.lineTo(Math.cos(a*.3927)*r,Math.sin(a*.3927)*r)}g.fill();g.fillStyle='#07080c';g.beginPath();g.arc(0,0,16,0,7);g.fill();g.restore()}}
 figure(fx,fy,s,Object.assign({},fo,{alpha:dead&&kind==='ice'?1:1}));
 g.restore();
 if(!dead&&p>.15){g.save();g.fillStyle='rgba(7,8,12,.82)';rr(300,330,480,72,36);g.fill();text(label_of(kind),540,369,40,col,900,2);g.restore()}
 if(dead){stamp('ELIMINATED',(p-.62)*1.1,720)}}
function label_of(k){return TR.find(x=>x[0]===k)[1]}
window.renderFrame=function(t){
 g.setTransform(1,0,0,1,0,0);g.globalAlpha=1;g.save();let shake=0,flash=null;
 const sh=(a,b,d=.45)=>{if(t>=a&&t<a+d)shake=Math.max(shake,b*(1-(t-a)/d))};
 sh(0,34,.55);REV.forEach(r=>sh(r.s+(r.e-r.s)*.62,34,.35));sh(WIN,24,.4);
 if(shake)g.translate(Math.sin(t*97)*shake,Math.sin(t*83+1)*shake);
 const doneAt=n=>{const r=REV.find(x=>x.door===n);return r&&t>=r.s+(r.e-r.s)*.62};
 const state=n=>doneAt(n)?'dead':(n===DOLLAR&&t>=D1.start+.7)?'dead':null;
 if(t<B.start-.15){background(t,'#ff3b53');const z=1+.06*(1-out(t/.5));g.translate(540,960);g.scale(z,z);g.translate(-540,-960);
  const w2=A.start+(A.end-A.start)*.4;
  pop('8 DOORS',540,330,150,WHITE,t+.2);pop('KILL YOU',540,490,140,RED,t+.1,900,0);
  const m=t-w2;if(m>0){pop('1 GIVES YOU',540,650,70,WHITE,m,700,2);glow(GREEN,40,()=>pop('$5,000,000',540,780,140,GREEN,m-.15))}
  grid(t,()=>null);figure(540,1090,.0001,{});if(t<.14)flash=['#ff3b53',.28*(1-t/.14)]}
 else if(t<REV[0].s){background(t,'#5b8cff');
  const n=Math.max(1,Math.ceil((CD1-t)/(CD1-CD0)*3));
  pop('PICK YOUR DOOR',540,330,84,WHITE,t-B.start,900,1);
  g.save();const k=back((t-B.start-.9)/.3);if(t>B.start+.9){g.translate(540,455);g.scale(k*(1+.035*Math.sin(t*10)),k*(1+.035*Math.sin(t*10)));glow(GOLD,34,()=>{g.fillStyle=GOLD;rr(-390,-52,780,104,52);g.fill()});text('COMMENT 1 TO 10',0,3,52,BG,900)}g.restore();
  const counting=t>=CD0;if(counting){const left=cl((CD1-t)/(CD1-CD0)),u=((t-CD0)%((CD1-CD0)/3));g.lineWidth=18;g.lineCap='round';g.strokeStyle='rgba(255,255,255,.12)';g.beginPath();g.arc(540,780,110,0,7);g.stroke();const c=left<.34?RED:WHITE;glow(c,26,()=>{g.strokeStyle=c;g.beginPath();g.arc(540,780,110,-1.5708,-1.5708+6.2832*left);g.stroke()});pop(String(n),540,786,130,c,u+.05)}
  else figure(540,1150,.9,{mood:'fear',arms:.35+.08*Math.sin(t*8)});
  grid(t,()=>null)}
 else if(t<D1.start-.12){const r=REV.find(x=>t>=r_s(x)&&t<r_e(x))||REV[7];const u=t-r.s,p=cl(u/(r.e-r.s));
  background(t,r.tr[2]);panel(t,r.tr[2],r.door,u,r.tr[1]);trap(r.tr[0],p,t,r.tr[2]);
  grid(t,state,r.door);
  if(p>=.62&&p<.62+.3/(r.e-r.s))flash=[r.tr[2],.6*(1-(p-.62)/(.3/(r.e-r.s)))]}
 else if(t<G.start-.2){const u=t-D1.start,w=u>.7;background(t,'#ffd166');panel(t,GOLD,DOLLAR,u,'');
  g.save();g.beginPath();rr(92,302,896,776,34);g.clip();const o=sm(u/.5);g.fillStyle='rgba(255,209,102,.12)';g.fillRect(92,302,896,776);
  if(u>.45){const k=back((u-.45)/.3);g.translate(540,640);g.scale(k,k);glow(GOLD,40,()=>{g.fillStyle=GOLD;g.beginPath();g.arc(0,0,150,0,7);g.fill()});text('$1',0,8,150,'#8a5a00',900)}g.restore();
  figure(540,1050,.0001,{});
  if(u>.7){g.save();const k=back((u-.7)/.3);g.translate(540,900);g.scale(k,k);g.fillStyle='rgba(7,8,12,.86)';rr(-260,-50,520,100,30);g.fill();text('JUST $1 ...',0,4,60,GOLD,900,2);g.restore()}
  grid(t,state,DOLLAR)}
 else if(t<END){const u=t-(G.start-.2),won=t>=WIN,w=t-WIN;
  if(!won){background(t,'#2cf59a');pop('DOOR '+JACK,540,300,100,'#2cf59a',u,900,6);const o=sm((u-.35)/.6);const z=1+sm(u/.9)*.28;g.translate(540,1050);g.scale(z,z);g.translate(-540,-1050);door(540,1380,360,720,JACK,{open:o,hi:1,win:true});figure(540,mix(1760,1380,sm(u/.9)),mix(.9,.6,sm(u/.9)),{walk:Math.sin(t*16)*.6})}
  else{background(t,'#2cf59a');g.save();g.translate(540,900);g.rotate(w*.25);for(let i=0;i<14;i++){g.rotate(6.2832/14);g.fillStyle='rgba(44,245,154,.075)';g.beginPath();g.moveTo(0,0);g.lineTo(1400,-110);g.lineTo(1400,110);g.fill()}g.restore();
   seed=5;for(let i=0;i<70;i++){const x=rnd()*1080,sp=260+rnd()*420,y=((rnd()*2100+w*sp)%2100)-100,r=rnd()*6;g.save();g.translate(x,y);g.rotate(Math.sin(w*3+r)*.9);g.scale(1,.35+.65*Math.abs(Math.cos(w*4+r)));if(i%3){g.fillStyle='#17b877';rr(-48,-25,96,50,8);g.fill();g.strokeStyle='#8dffcc';g.lineWidth=3;rr(-40,-17,80,34,5);g.stroke();text('$',0,2,32,'#d9ffee')}else{g.fillStyle=GOLD;g.beginPath();g.arc(0,0,22,0,7);g.fill();text('$',0,2,26,'#8a5a00')}g.restore()}
   g.fillStyle='rgba(7,8,12,.86)';rr(60,300,960,320,44);g.fill();const j=Math.abs(Math.sin(w*7));figure(540,1330-j*80,1.5,{mood:'happy',arms:2.5+.25*Math.sin(w*14),walk:j*.25});
   const val=Math.round(mix(0,5000000,out(w/.9))/1000)*1000;pop('YOU WIN',540,380,100,WHITE,w,900,8);glow(GREEN,46,()=>pop('$'+val.toLocaleString('en-US'),540,530,144,GREEN,w-.05));if(w<.35)flash=['#ffffff',.85*(1-w/.35)]}}
 else{const u=t-END;background(t,'#5b8cff');pop('DID YOU',540,320,116,WHITE,u);pop('SURVIVE?',540,450,132,GOLD,u-.1);
  grid(t,n=>n===JACK?'win':'dead');
  g.save();const k=back((u-.35)/.3);if(u>.35){g.translate(540,1010);g.scale(k*(1+.03*Math.sin(t*10)),k*(1+.03*Math.sin(t*10)));glow(WHITE,24,()=>{g.fillStyle=WHITE;rr(-380,-52,760,104,52);g.fill()});text('COMMENT YOUR DOOR',0,3,50,BG,900)}g.restore()}
 g.restore();
 captions(t);
 if(t>=0){const rem=Math.max(0,T.total-t);g.save();glow(rem<5?RED:WHITE,18,()=>{g.fillStyle='rgba(7,8,12,.7)';rr(396,90,288,84,42);g.fill()});g.font='900 56px Montserrat';g.textAlign='center';g.textBaseline='middle';g.fillStyle=rem<5?RED:WHITE;g.fillText('0:'+String(Math.ceil(rem)).padStart(2,'0'),540,134);g.fillStyle=GOLD;rr(60,92,200,80,24);g.fill();g.font='900 42px Montserrat';g.fillStyle=BG;g.fillText('PART 12',160,134);g.restore()}
 const OU=T.total-1.4;if(t>=OU){const o=sm((t-OU)/.25),k=back((t-OU)/.4);g.save();g.globalAlpha=o;g.fillStyle=BG;g.fillRect(0,0,1080,1920);const rg=g.createRadialGradient(540,900,40,540,900,900);rg.addColorStop(0,'#5b8cff44');rg.addColorStop(1,'#5b8cff00');g.fillStyle=rg;g.fillRect(0,0,1080,1920);g.translate(540,880);g.scale(k,k);glow(GOLD,40,()=>text('@fennixol',0,0,130,GOLD,900,2));text('PART 13 NEXT',0,150,64,WHITE,900,4);text('FOLLOW',0,250,50,DIM,700,8);g.restore()}
 if(flash){g.globalAlpha=cl(flash[1]);g.fillStyle=flash[0];g.fillRect(0,0,1080,1920);g.globalAlpha=1}
};
const r_s=x=>x.s,r_e=x=>x.e;
document.fonts.load('900 100px Montserrat').then(()=>Promise.all([document.fonts.load('700 60px Montserrat'),document.fonts.load('500 40px Montserrat')])).then(()=>window.ready=true);
