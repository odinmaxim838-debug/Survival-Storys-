const cv=document.getElementById('c'),g=cv.getContext('2d');
const T=window.TIMING,L=Object.fromEntries(T.lines.map(l=>[l.id,l]));
const cl=(x,a=0,b=1)=>Math.max(a,Math.min(b,x)),mix=(a,b,k)=>a+(b-a)*k,sm=k=>{k=cl(k);return k*k*(3-2*k)},out=k=>1-Math.pow(1-cl(k),3);
const back=k=>{k=cl(k);const c=1.9;return 1+(c+1)*Math.pow(k-1,3)+c*Math.pow(k-1,2)};
let seed=1;const rnd=()=>(seed=(seed*16807)%2147483647)/2147483647;
const BG='#07080c',WHITE='#f4f6fb',DIM='#8a90a6',RED='#ff3b53',GREEN='#2cf59a',GOLD='#ffd166';
const ACC=['#ff4d6d','#5b8cff','#b46cff','#2cf59a','#ffd166','#ff7a1a'];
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
const TR=[['axes','SWINGING AXES','#ff4d6d'],['meteors','METEORS','#ff7a1a'],['electric','ELECTRIC FLOOR','#ffe14a'],['acid','ACID RAIN','#b6ff2c'],['shred','SHREDDER','#8fe3ff']];
const ORDER=[3,6,1,5,2],JACK=4,NDOORS=6;
const ids=['t0','t1','t2','t3','t4'];
const A=L.a,B=L.b,G=L.g,H=L.h;
const REV=ids.map((id,i)=>({door:ORDER[i],tr:TR[i],s:L[id].start-.12,e:(i<4?L[ids[i+1]].start-.12:G.start-.2),k:i}));
const CD0=B.end+.1,CD1=REV[0].s-.1,WIN=G.start+.7,END=H.start-.2;
const GX=i=>140+160*i,GY=i=>1600;
function grid(t,state,hl){for(let i=0;i<NDOORS;i++){const n=i+1;const st=state(n);door(GX(i),GY(i),150,230,n,{dead:st==='dead',win:st==='win',hi:hl===n?1:(st?0:.3+.3*Math.sin(t*5+i)),dim:st==='dead'?.2:0})}}
function panel(t,col,n,u,label){g.save();g.fillStyle='rgba(12,14,22,.9)';rr(90,300,900,780,36);g.fill();glow(col,28,()=>{g.strokeStyle=col;g.lineWidth=7;rr(90,300,900,780,36);g.stroke()});g.restore();pop('DOOR '+n,540,262,84,col,u,900,6)}
function trap(kind,p,t,col){ // p 0..1, death at .62
 const dead=p>=.62,d=(p-.62)/.38,FY=1050,s=.8;g.save();g.beginPath();rr(92,302,896,776,34);g.clip();
 const k=sm(p/.62);
 let fo={mood:dead?'x':p>.2?'fear':'calm',arms:dead?1.4:p>.2?1.6+.3*Math.sin(t*20):.25,col:WHITE,lean:0};let fy=FY,fx=540;
 g.fillStyle='#3a4054';g.fillRect(92,FY,896,40);
 if(kind==='axes'){const amp=1.05*sm(p/.4);[330,750].forEach((px,q)=>{const a=amp*Math.sin(t*7+q*Math.PI*.9)*(q?-1:1)+(dead?(q?.5:-.5):0),L0=700,ex=px+Math.sin(a)*L0,ey=302+Math.cos(a)*L0;g.strokeStyle='#8a90a6';g.lineWidth=14;g.beginPath();g.moveTo(px,302);g.lineTo(ex,ey);g.stroke();g.save();g.translate(ex,ey);g.rotate(-a);g.fillStyle='#e6edff';glow('#ff4d6d',26,()=>{g.beginPath();g.arc(0,0,92,0,Math.PI);g.lineTo(-92,0);g.fill()});g.fillStyle=BG;g.beginPath();g.arc(0,8,26,0,7);g.fill();g.restore()});if(dead)fo.lean=1.3}
 else if(kind==='meteors'){seed=33;for(let i=0;i<9;i++){const bx=150+rnd()*780,r=34+rnd()*34,st=.04+i*.075,q=cl((p-st)/.3);if(q<=0)continue;const ex=bx,ey=FY-r,sx=bx+300,sy=240,cx=mix(sx,ex,q),cy=mix(sy,ey,q*q);const tg=g.createLinearGradient(cx,cy,cx+300*.45,cy-(ey-sy)*.2);tg.addColorStop(0,'#ff7a1a');tg.addColorStop(1,'rgba(255,122,26,0)');g.strokeStyle=tg;g.lineWidth=r*1.2;g.lineCap='round';g.beginPath();g.moveTo(cx,cy);g.lineTo(cx+130,cy-(ey-sy)*.1-60);g.stroke();glow('#ff7a1a',40,()=>{g.fillStyle='#ffd166';g.beginPath();g.arc(cx,cy,r,0,7);g.fill();g.fillStyle='#ff7a1a';g.beginPath();g.arc(cx+r*.2,cy+r*.2,r*.6,0,7);g.fill()});if(q>=1){const u2=cl((p-st-.3)/.12);g.strokeStyle=`rgba(255,160,60,${1-u2})`;g.lineWidth=10;g.beginPath();g.arc(ex,FY,r+u2*120,Math.PI,0);g.stroke()}}if(dead)fo.lean=1.2}
 else if(kind==='electric'){g.fillStyle=`rgba(255,225,74,${.15+.25*k})`;g.fillRect(92,FY-6,896,46);seed=Math.floor(t*30)+7;if(p>.1){for(let i=0;i<5;i++){g.save();glow('#ffe14a',34,()=>{g.strokeStyle=i%2?'#fff6b0':'#ffe14a';g.lineWidth=8;g.beginPath();let x=92;g.moveTo(x,FY);while(x<988){x+=40+rnd()*30;g.lineTo(x,FY-(rnd()*(60+120*k)))}g.stroke()});g.restore()}for(let i=0;i<3;i++){g.save();glow('#ffe14a',30,()=>{g.strokeStyle='#fff6b0';g.lineWidth=7;g.beginPath();let y=FY,x=mix(300,780,rnd());g.moveTo(x,y);while(y>FY-260){y-=45;g.lineTo(x+(rnd()-.5)*90,y)}g.stroke()});g.restore()}}if(p>.15&&Math.sin(t*50)>0)fo.col='#ffe14a';fx=540+(p>.15?(rnd()-.5)*14:0);if(dead)fo.lean=1.35}
 else if(kind==='acid'){seed=5;for(let i=0;i<70;i++){const x=92+rnd()*896,sp=700+rnd()*500,y=((rnd()*900+t*sp)%900)+302;g.strokeStyle=`rgba(182,255,44,${.2+.5*k})`;g.lineWidth=5;g.beginPath();g.moveTo(x,y);g.lineTo(x-6,y+34);g.stroke()}const wl=mix(1050,880,k);g.fillStyle='rgba(182,255,44,.55)';g.beginPath();g.moveTo(92,1080);g.lineTo(92,wl);for(let x=92;x<=988;x+=24)g.lineTo(x,wl+Math.sin(x*.04+t*6)*10);g.lineTo(988,1080);g.fill();for(let i=0;i<8;i++){const bx=130+i*110,by=wl+30-((t*80+i*37)%90);g.strokeStyle='#e6ffa6';g.lineWidth=4;g.beginPath();g.arc(bx,by,10,0,7);g.stroke()}fo.alpha=1-.85*sm((p-.25)/.37);fo.arms=1.5+.2*Math.sin(t*20);if(dead)fo.mood='x'}
 else if(kind==='shred'){const mv=sm(p/.62);g.fillStyle='#2a2f3f';g.fillRect(92,FY,896,40);g.strokeStyle='#8a90a6';g.lineWidth=6;for(let x=((-t*160)%60);x<896;x+=60){g.beginPath();g.moveTo(92+x,FY+8);g.lineTo(92+x+22,FY+32);g.stroke()}[[820,1],[950,-1]].forEach(([gx,dr])=>{g.save();g.translate(gx,FY-56);g.rotate(t*9*dr);g.fillStyle='#c9d4ff';glow('#8fe3ff',24,()=>{g.beginPath();for(let a=0;a<20;a++){const r=a%2?72:104;g.lineTo(Math.cos(a*Math.PI/10)*r,Math.sin(a*Math.PI/10)*r)}g.fill()});g.fillStyle=BG;g.beginPath();g.arc(0,0,22,0,7);g.fill();g.restore()});fx=mix(260,760,mv);fo.walk=Math.sin(t*14)*.7;fo.lean=-.12;fo.mood=p>.15?'fear':'calm';if(dead)fx=-999}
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
 const state=n=>doneAt(n)?'dead':null;
 if(t<B.start-.15){background(t,'#ff3b53');const z=1+.06*(1-out(t/.5));g.translate(540,960);g.scale(z,z);g.translate(-540,-960);
  const w2=A.start+(A.end-A.start)*.4;
  pop('5 DOORS',540,330,150,WHITE,t+.2);pop('KILL YOU',540,490,140,RED,t+.1,900,0);
  const m=t-w2;if(m>0){pop('1 GIVES YOU',540,650,70,WHITE,m,700,2);glow(GREEN,40,()=>pop('$10,000,000',540,780,140,GREEN,m-.15))}
  grid(t,()=>null);figure(540,1090,.0001,{});if(t<.14)flash=['#ff3b53',.28*(1-t/.14)]}
 else if(t<REV[0].s){background(t,'#5b8cff');
  const n=Math.max(1,Math.ceil((CD1-t)/(CD1-CD0)*3));
  pop('PICK YOUR DOOR',540,330,84,WHITE,t-B.start,900,1);
  g.save();const k=back((t-B.start-.9)/.3);if(t>B.start+.9){g.translate(540,455);g.scale(k*(1+.035*Math.sin(t*10)),k*(1+.035*Math.sin(t*10)));glow(GOLD,34,()=>{g.fillStyle=GOLD;rr(-390,-52,780,104,52);g.fill()});text('COMMENT 1 TO 6',0,3,52,BG,900)}g.restore();
  const counting=t>=CD0;if(counting){const left=cl((CD1-t)/(CD1-CD0)),u=((t-CD0)%((CD1-CD0)/3));g.lineWidth=18;g.lineCap='round';g.strokeStyle='rgba(255,255,255,.12)';g.beginPath();g.arc(540,780,110,0,7);g.stroke();const c=left<.34?RED:WHITE;glow(c,26,()=>{g.strokeStyle=c;g.beginPath();g.arc(540,780,110,-1.5708,-1.5708+6.2832*left);g.stroke()});pop(String(n),540,786,130,c,u+.05)}
  else figure(540,1150,.9,{mood:'fear',arms:.35+.08*Math.sin(t*8)});
  grid(t,()=>null)}
 else if(t<G.start-.2){const r=REV.find(x=>t>=r_s(x)&&t<r_e(x))||REV[4];const u=t-r.s,p=cl(u/(r.e-r.s));
  background(t,r.tr[2]);panel(t,r.tr[2],r.door,u,r.tr[1]);trap(r.tr[0],p,t,r.tr[2]);
  grid(t,state,r.door);
  if(p>=.62&&p<.62+.3/(r.e-r.s))flash=[r.tr[2],.6*(1-(p-.62)/(.3/(r.e-r.s)))]}
 else if(t<END){const u=t-(G.start-.2),won=t>=WIN,w=t-WIN;
  if(!won){background(t,'#2cf59a');pop('DOOR '+JACK,540,300,100,'#2cf59a',u,900,6);const o=sm((u-.35)/.6);const z=1+sm(u/.9)*.28;g.translate(540,1050);g.scale(z,z);g.translate(-540,-1050);door(540,1380,360,720,JACK,{open:o,hi:1,win:true});figure(540,mix(1760,1380,sm(u/.9)),mix(.9,.6,sm(u/.9)),{walk:Math.sin(t*16)*.6})}
  else{background(t,'#2cf59a');g.save();g.translate(540,900);g.rotate(w*.25);for(let i=0;i<14;i++){g.rotate(6.2832/14);g.fillStyle='rgba(44,245,154,.075)';g.beginPath();g.moveTo(0,0);g.lineTo(1400,-110);g.lineTo(1400,110);g.fill()}g.restore();
   seed=5;for(let i=0;i<70;i++){const x=rnd()*1080,sp=260+rnd()*420,y=((rnd()*2100+w*sp)%2100)-100,r=rnd()*6;g.save();g.translate(x,y);g.rotate(Math.sin(w*3+r)*.9);g.scale(1,.35+.65*Math.abs(Math.cos(w*4+r)));if(i%3){g.fillStyle='#17b877';rr(-48,-25,96,50,8);g.fill();g.strokeStyle='#8dffcc';g.lineWidth=3;rr(-40,-17,80,34,5);g.stroke();text('$',0,2,32,'#d9ffee')}else{g.fillStyle=GOLD;g.beginPath();g.arc(0,0,22,0,7);g.fill();text('$',0,2,26,'#8a5a00')}g.restore()}
   g.fillStyle='rgba(7,8,12,.86)';rr(60,300,960,320,44);g.fill();const j=Math.abs(Math.sin(w*7));figure(540,1330-j*80,1.5,{mood:'happy',arms:2.5+.25*Math.sin(w*14),walk:j*.25});
   const val=Math.round(mix(0,10000000,out(w/.9))/1000)*1000;pop('YOU WIN',540,380,100,WHITE,w,900,8);glow(GREEN,46,()=>pop('$'+val.toLocaleString('en-US'),540,530,144,GREEN,w-.05));if(w<.35)flash=['#ffffff',.85*(1-w/.35)]}}
 else{const u=t-END;background(t,'#5b8cff');pop('DID YOU',540,320,116,WHITE,u);pop('SURVIVE?',540,450,132,GOLD,u-.1);
  grid(t,n=>n===JACK?'win':'dead');
  g.save();const k=back((u-.35)/.3);if(u>.35){g.translate(540,1010);g.scale(k*(1+.03*Math.sin(t*10)),k*(1+.03*Math.sin(t*10)));glow(WHITE,24,()=>{g.fillStyle=WHITE;rr(-380,-52,760,104,52);g.fill()});text('COMMENT YOUR DOOR',0,3,50,BG,900)}g.restore()}
 g.restore();
 captions(t);
 if(t>=0){const rem=Math.max(0,T.total-t);g.save();glow(rem<5?RED:WHITE,18,()=>{g.fillStyle='rgba(7,8,12,.7)';rr(396,90,288,84,42);g.fill()});g.font='900 56px Montserrat';g.textAlign='center';g.textBaseline='middle';g.fillStyle=rem<5?RED:WHITE;g.fillText('0:'+String(Math.ceil(rem)).padStart(2,'0'),540,134);g.fillStyle=GOLD;rr(60,92,200,80,24);g.fill();g.font='900 42px Montserrat';g.fillStyle=BG;g.fillText('PART 13',160,134);g.restore()}
 const OU=T.total-1.4;if(t>=OU){const o=sm((t-OU)/.25),k=back((t-OU)/.4);g.save();g.globalAlpha=o;g.fillStyle=BG;g.fillRect(0,0,1080,1920);const rg=g.createRadialGradient(540,900,40,540,900,900);rg.addColorStop(0,'#5b8cff44');rg.addColorStop(1,'#5b8cff00');g.fillStyle=rg;g.fillRect(0,0,1080,1920);g.translate(540,880);g.scale(k,k);glow(GOLD,40,()=>text('@fennixol',0,0,130,GOLD,900,2));text('PART 14 NEXT',0,150,64,WHITE,900,4);text('FOLLOW',0,250,50,DIM,700,8);g.restore()}
 if(flash){g.globalAlpha=cl(flash[1]);g.fillStyle=flash[0];g.fillRect(0,0,1080,1920);g.globalAlpha=1}
};
const r_s=x=>x.s,r_e=x=>x.e;
document.fonts.load('900 100px Montserrat').then(()=>Promise.all([document.fonts.load('700 60px Montserrat'),document.fonts.load('500 40px Montserrat')])).then(()=>window.ready=true);
