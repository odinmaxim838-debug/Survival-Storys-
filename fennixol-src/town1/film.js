// fennixol 012 - "In this town" story for Dig a Museum. Canvas 2D, 1080x1920, renderFrame(t) is pure.
const cv=document.getElementById('c'),g=cv.getContext('2d');
const T=window.TIMING,L=Object.fromEntries(T.lines.map(l=>[l.id,l])),S=T.S,FL=T.flash;
const cl=(x,a=0,b=1)=>Math.max(a,Math.min(b,x)),mix=(a,b,k)=>a+(b-a)*k,sm=k=>{k=cl(k);return k*k*(3-2*k)},out=k=>1-Math.pow(1-cl(k),3);
const back=k=>{k=cl(k);const c=1.9;return 1+(c+1)*Math.pow(k-1,3)+c*Math.pow(k-1,2)};
let seed=1;const rnd=()=>(seed=(seed*16807)%2147483647)/2147483647;
const BG='#07080c',WHITE='#f4f6fb',DIM='#8a90a6',RED='#ff3b53',GREEN='#2cf59a',GOLD='#ffd166',BLUE='#5b8cff';
const RAR={common:'#9aa0b0',uncommon:'#2cf59a',rare:'#5b8cff',epic:'#b46cff',legendary:'#ffd166',mythic:'#ff3b53',unikat:'#ffffff'};
const ME={cap:'#3d8bff',shirt:'#8a90a6'},TEACH={shirt:'#8b5a2b',glasses:true},FRIEND={cap:'#ffd166'};
const GY=1300;
const wt=(id,i)=>L[id].words[i].a;                       // spoken time of word i in line id
function rr(x,y,w,h,r){g.beginPath();g.roundRect(x,y,w,h,r)}
function text(s,x,y,size,col=WHITE,wgt=900,ls=0,alpha=1){g.save();g.globalAlpha*=alpha;g.font=`${wgt} ${size}px Montserrat`;g.textAlign='center';g.textBaseline='middle';g.letterSpacing=ls+'px';
 const w=g.measureText(s).width;if(w>980){g.translate(x,y);g.scale(980/w,980/w);x=y=0}g.fillStyle=col;g.fillText(s,x,y);g.restore()}
function pop(s,x,y,size,col,u,wgt=900,ls=0){if(u<0)return;const k=back(u/.22);g.save();g.translate(x,y);g.scale(mix(.6,1,k),mix(.6,1,k));text(s,0,0,size,col,wgt,ls,cl(u/.08));g.restore()}
function glow(col,blur,fn){g.save();g.shadowColor=col;g.shadowBlur=blur;fn();g.restore()}
function pill(s,x,y,size,col,u=9,fg=null){if(u<0)return;const k=back(u/.25);g.save();g.translate(x,y);g.scale(k,k);g.font=`900 ${size}px Montserrat`;g.letterSpacing='3px';const w=g.measureText(s).width+size*1.5,h=size*1.9;
 if(fg){glow(col,26,()=>{g.fillStyle=col;rr(-w/2,-h/2,w,h,h/2);g.fill()})}else{g.fillStyle='rgba(7,8,12,.86)';rr(-w/2,-h/2,w,h,h/2);g.fill();glow(col,18,()=>{g.strokeStyle=col;g.lineWidth=5;rr(-w/2,-h/2,w,h,h/2);g.stroke()})}
 text(s,0,size*.06,size,fg||col,900,3);g.restore()}
function background(t,tint,dark=1){g.fillStyle=BG;g.fillRect(0,0,1080,1920);
 const r=g.createRadialGradient(540,860,50,540,860,1150);r.addColorStop(0,tint+(dark<1?'16':'30'));r.addColorStop(1,tint+'00');g.fillStyle=r;g.fillRect(0,0,1080,1920);
 g.strokeStyle='rgba(255,255,255,.035)';g.lineWidth=2;const o=(t*24)%90;for(let x=0;x<=1080;x+=90){g.beginPath();g.moveTo(x,0);g.lineTo(x,1920);g.stroke()}for(let y=o-90;y<1920;y+=90){g.beginPath();g.moveTo(0,y);g.lineTo(1080,y);g.stroke()}
 seed=11;for(let i=0;i<40;i++){const x=rnd()*1080,s=1.5+rnd()*3,y=((rnd()*1920-t*(20+rnd()*60))%1920+1920)%1920;g.fillStyle=`rgba(255,255,255,${.08+rnd()*.18})`;g.beginPath();g.arc(x,y,s,0,7);g.fill()}}
function ground(col,y=GY){const d=g.createLinearGradient(0,y,0,1920);d.addColorStop(0,'#1c140e');d.addColorStop(1,'#0a0705');g.fillStyle=d;g.fillRect(0,y,1080,1920-y);
 g.strokeStyle='rgba(255,255,255,.05)';g.lineWidth=3;for(let i=1;i<6;i++){g.beginPath();for(let x=0;x<=1080;x+=60){const yy=y+i*105+Math.sin(x*.012+i*2)*14;x?g.lineTo(x,yy):g.moveTo(x,yy)}g.stroke()}
 glow(col,22,()=>{g.strokeStyle=col;g.lineWidth=6;g.beginPath();g.moveTo(0,y);g.lineTo(1080,y);g.stroke()})}
function hole(x,y,w){g.save();g.fillStyle='#2a1e14';g.beginPath();g.ellipse(x-w*.62,y-4,w*.34,w*.13,0,Math.PI,0);g.fill();g.beginPath();g.ellipse(x+w*.62,y-4,w*.3,w*.11,0,Math.PI,0);g.fill();
 g.fillStyle='#000';g.beginPath();g.ellipse(x,y+6,w*.5,w*.13,0,0,7);g.fill();g.strokeStyle='#4a3524';g.lineWidth=5;g.stroke();g.restore()}
// ---------- flat figure (feet at x,y; height 310*s). arm angles: 0 = down, PI = straight up ----------
function figure(x,y,s,o={}){const{col=WHITE,shirt=null,cap=null,glasses=false,arms=.25,armL=null,armR=null,walk=0,lean=0,mood='calm',alpha=1}=o;g.save();g.translate(x,y);g.rotate(lean);g.scale(s,s);g.globalAlpha*=alpha;g.lineCap='round';g.strokeStyle=g.fillStyle=col;
 const leg=(sx,a)=>{g.lineWidth=34;g.beginPath();g.moveTo(sx*18,-105);g.lineTo(sx*24+Math.sin(a)*60,-18);g.stroke()};leg(-1,walk);leg(1,-walk);
 const arm=(sx)=>{const a=(sx<0?armL:armR)??arms;g.lineWidth=27;g.beginPath();g.moveTo(sx*40,-188);g.lineTo(sx*(40+Math.sin(a)*92),-188+Math.cos(a)*92);g.stroke()};arm(-1);arm(1);
 g.fillStyle=shirt||col;rr(-43,-212,86,128,40);g.fill();g.fillStyle=col;g.beginPath();g.arc(0,-264,46,0,7);g.fill();
 if(cap){g.fillStyle=cap;g.beginPath();g.arc(0,-272,48,Math.PI,0);g.fill();rr(8,-284,66,17,8);g.fill()}
 g.fillStyle=g.strokeStyle=BG;g.lineWidth=7;const ey=cap?-262:-270;
 const e=(sx)=>{if(mood==='x'){for(const d of[-1,1]){g.beginPath();g.moveTo(sx*16-8,ey-8*d);g.lineTo(sx*16+8,ey+8*d);g.stroke()}}else if(mood==='happy'){g.beginPath();g.arc(sx*16,ey+3,8,Math.PI,0);g.stroke()}else{g.beginPath();g.arc(sx*16,ey,mood==='fear'?9:6.5,0,7);g.fill()}};e(-1);e(1);
 if(glasses){g.lineWidth=5;for(const sx of[-1,1]){g.beginPath();g.arc(sx*17,ey,15,0,7);g.stroke()}g.beginPath();g.moveTo(-3,ey);g.lineTo(3,ey);g.stroke();g.lineWidth=7}
 g.beginPath();if(mood==='fear'){g.ellipse(0,ey+27,11,15,0,0,7);g.fill()}else if(mood==='happy'){g.arc(0,ey+16,17,.15,3);g.fill()}else if(mood==='sad'){g.arc(0,ey+34,13,3.5,5.9);g.stroke()}else{g.moveTo(-10,ey+26);g.lineTo(10,ey+26);g.stroke()}g.restore()}
// ---------- items ----------
function coin(x,y,r,spin=0,col=GOLD){g.save();g.translate(x,y);g.scale(.25+.75*Math.abs(Math.cos(spin)),1);g.fillStyle=col;g.beginPath();g.arc(0,0,r,0,7);g.fill();g.strokeStyle='#a8741a';g.lineWidth=r*.16;g.beginPath();g.arc(0,0,r*.68,0,7);g.stroke();g.restore()}
function crown(x,y,s){g.save();g.translate(x,y);g.scale(s,s);glow(GOLD,40,()=>{g.fillStyle=GOLD;g.beginPath();g.moveTo(-90,50);g.lineTo(-104,-48);g.lineTo(-52,2);g.lineTo(0,-78);g.lineTo(52,2);g.lineTo(104,-48);g.lineTo(90,50);g.closePath();g.fill()});
 g.fillStyle='#e0a93b';rr(-92,30,184,26,8);g.fill();for(const[cx,c]of[[-56,RED],[0,BLUE],[56,GREEN]]){g.fillStyle=c;g.beginPath();g.arc(cx,43,9,0,7);g.fill()}for(const[cx,cy]of[[-104,-48],[0,-78],[104,-48]]){g.fillStyle=WHITE;g.beginPath();g.arc(cx,cy,11,0,7);g.fill()}g.restore()}
function romanCoin(x,y,r,spin=0){g.save();g.translate(x,y);g.scale(.2+.8*Math.abs(Math.cos(spin)),1);glow(RAR.epic,44,()=>{g.fillStyle='#d9a441';g.beginPath();g.arc(0,0,r,0,7);g.fill()});
 g.strokeStyle='#8a5d14';g.lineWidth=r*.09;g.beginPath();g.arc(0,0,r*.8,0,7);g.stroke();g.fillStyle='#8a5d14';g.beginPath();g.arc(0,-r*.12,r*.26,0,7);g.fill();rr(-r*.3,r*.12,r*.6,r*.34,r*.12);g.fill();
 g.strokeStyle='#8a5d14';g.lineWidth=r*.07;g.beginPath();g.arc(0,-r*.12,r*.42,3.5,5.9);g.stroke();g.restore()}
function shoe(x,y,s,rot=0,stink=0,t=0){g.save();g.translate(x,y);g.rotate(rot);g.scale(s,s);
 g.fillStyle='#7a5a3a';g.beginPath();g.moveTo(-70,22);g.lineTo(-70,-78);g.lineTo(-14,-78);g.lineTo(-8,-22);g.quadraticCurveTo(70,-26,84,22);g.closePath();g.fill();
 g.fillStyle='#3b2a1c';rr(-78,18,170,24,9);g.fill();g.fillStyle='#a07a52';rr(-58,-64,34,30,5);g.fill();g.strokeStyle='#e8e2d2';g.lineWidth=5;for(let i=0;i<3;i++){g.beginPath();g.moveTo(-6+i*16,-22+i*3);g.lineTo(6+i*16,-38+i*4);g.stroke()}
 g.fillStyle='#000';g.beginPath();g.arc(58,4,10,0,7);g.fill();
 if(stink>0){g.strokeStyle='#9dff5a';g.lineWidth=7;g.lineCap='round';g.globalAlpha=.75*stink;for(let i=0;i<3;i++){g.beginPath();for(let k=0;k<=8;k++){const yy=-96-k*13,xx=-44+i*40+Math.sin(k*.9+t*6+i*2)*11;k?g.lineTo(xx,yy):g.moveTo(xx,yy)}g.stroke()}}g.restore()}
function shovel(x,y,s,rot){g.save();g.translate(x,y);g.rotate(rot);g.scale(s,s);g.lineCap='round';g.strokeStyle='#a07a52';g.lineWidth=14;g.beginPath();g.moveTo(0,-150);g.lineTo(0,40);g.stroke();g.fillStyle='#c9d4ff';g.beginPath();g.moveTo(-36,36);g.lineTo(36,36);g.lineTo(30,100);g.quadraticCurveTo(0,136,-30,100);g.closePath();g.fill();g.strokeStyle='#a07a52';g.lineWidth=12;g.beginPath();g.moveTo(-22,-150);g.lineTo(22,-150);g.stroke();g.restore()}
function detector(x,y,s,rot,col='#c9d4ff'){g.save();g.translate(x,y);g.rotate(rot);g.scale(s,s);g.lineCap='round';g.strokeStyle=col;g.lineWidth=13;g.beginPath();g.moveTo(0,-150);g.lineTo(0,80);g.stroke();g.lineWidth=14;g.beginPath();g.ellipse(0,104,58,22,0,0,7);g.stroke();g.fillStyle=col;rr(-26,-176,52,46,10);g.fill();g.fillStyle=BG;g.beginPath();g.arc(0,-153,9,0,7);g.fill();g.restore()}
function unikat(x,y,s,t){g.save();g.translate(x,y);g.scale(s,s);
 g.save();g.rotate(t*.5);for(let i=0;i<12;i++){g.rotate(6.2832/12);g.fillStyle='rgba(255,255,255,.10)';g.beginPath();g.moveTo(0,0);g.lineTo(330,-34);g.lineTo(330,34);g.fill()}g.restore();
 glow('#ffffff',70,()=>{g.fillStyle='#ffffff';g.beginPath();g.moveTo(0,-120);g.lineTo(78,-30);g.lineTo(0,120);g.lineTo(-78,-30);g.closePath();g.fill()});
 g.fillStyle='#dfe6ff';g.beginPath();g.moveTo(0,-120);g.lineTo(78,-30);g.lineTo(0,-8);g.closePath();g.fill();g.fillStyle='#c4cff5';g.beginPath();g.moveTo(-78,-30);g.lineTo(0,-8);g.lineTo(0,120);g.closePath();g.fill();
 glow(GOLD,26,()=>{g.strokeStyle='#fff3c4';g.lineWidth=11;g.beginPath();g.ellipse(0,-168+Math.sin(t*3)*6,70,17,0,0,7);g.stroke()});g.restore()}
function rays(x,y,col,t,a=.08,n=14){g.save();g.translate(x,y);g.rotate(t*.25);g.fillStyle=col;g.globalAlpha=a;for(let i=0;i<n;i++){g.rotate(6.2832/n);g.beginPath();g.moveTo(0,0);g.lineTo(1500,-120);g.lineTo(1500,120);g.fill()}g.restore()}
function coinRain(w,n,sd,col=GOLD){if(w<0)return;seed=sd;for(let i=0;i<n;i++){const x=rnd()*1080,sp=420+rnd()*520,d=rnd()*.9,r=14+rnd()*16,ph=rnd()*6;if(w<d)continue;const y=((w-d)*sp+rnd()*2100)%2100-100;coin(x,y,r,w*5+ph,col)}}
function coinBurst(x,y,w,n,sd,pw=1,col=GOLD){if(w<0)return;seed=sd;for(let i=0;i<n;i++){const a=rnd()*6.283,v=(300+rnd()*1100)*pw,r=12+rnd()*18,ph=rnd()*6;const px=x+Math.cos(a)*v*(1-Math.exp(-w*2.6))/1.5,py=y+Math.sin(a)*v*(1-Math.exp(-w*2.6))/1.5+w*w*520;g.save();g.globalAlpha=cl(2.2-w);coin(px,py,r,w*7+ph,col);g.restore()}}
function fountain(x,y,t,n,sd){seed=sd;for(let i=0;i<n;i++){const per=1.1+rnd()*.5,u=((t+rnd()*per)%per),vx=(rnd()-.5)*260,vy=760+rnd()*420,r=11+rnd()*9;coin(x+vx*u,y-vy*u+1150*u*u,r,t*8+i)}}
function income(val,col,u,y=450,size=200){if(u<0)return;glow(col,44,()=>pop(val,540,y,size,col,u));pop('/ HOUR',540,y+size*.66,size*.36,WHITE,u-.12,900,8)}
function shards(x,y,u,col){if(u<0)return;seed=91;for(let i=0;i<70;i++){const a=rnd()*6.283,v=200+rnd()*900,px=x+(rnd()-.5)*300+Math.cos(a)*v*(1-Math.exp(-u*3))/1.6,py=y+(rnd()-.5)*320+Math.sin(a)*v*(1-Math.exp(-u*3))/1.6+u*u*420,s=10+rnd()*30;g.save();g.translate(px,py);g.rotate(u*(rnd()-.5)*14);g.globalAlpha=cl(1.4-u)*.8;g.fillStyle=col;g.beginPath();g.moveTo(-s/2,-s/2);g.lineTo(s/2,-s/3);g.lineTo(0,s/2);g.fill();g.restore()}}
function skyline(t){seed=23;let x=-20;while(x<1100){const w=110+rnd()*110,h=150+rnd()*230;g.fillStyle='#12162a';g.fillRect(x,GY-h,w,h);g.beginPath();g.moveTo(x-12,GY-h);g.lineTo(x+w/2,GY-h-60-rnd()*50);g.lineTo(x+w+12,GY-h);g.fill();
 g.fillStyle='rgba(255,209,102,.75)';for(let yy=GY-h+30;yy<GY-60;yy+=70)for(let xx=x+22;xx<x+w-40;xx+=52)if(rnd()>.4)g.fillRect(xx,yy,24,30);x+=w+14}}
// ---------- captions: big, 2-4 words, word-synced (spoken white, current gold, upcoming dim, key word coloured) ----------
const KEY={MONEY:GOLD,CROWN:GOLD,ROMAN:RAR.epic,SHOE:'#c9a37a',LAUGHED:RED,DUG:GREEN,TOOLS:BLUE,SCREAMED:RED,UNIKAT:WHITE,MILLION:GOLD,RICHEST:GOLD,YOU:GOLD,DECEMBER:GOLD,SIX:GOLD};
const CH=[];for(const l of T.lines){let c=[];l.words.forEach((w,i)=>{const s=w.s.toUpperCase().replace(/[.,…]/g,'');c.push({s,a:w.a,b:w.b,key:KEY[s.replace(/[^A-Z]/g,'')]});if(c.length>=3||/[.?!…]$/.test(w.s)||i===l.words.length-1){CH.push({line:l.id,ws:c,a:c[0].a,b:c[c.length-1].b});c=[]}})}
CH.forEach((c,i)=>{const n=CH[i+1];c.end=n?Math.min(n.a,c.b+.6):c.b+.6});
function captions(t){const c=CH.find(c=>t>=c.a-.04&&t<c.end);if(!c)return;g.save();g.font='900 80px Montserrat';const gap=26,wid=c.ws.map(w=>g.measureText(w.s).width),tot=wid.reduce((a,b)=>a+b)+gap*(c.ws.length-1),sc=Math.min(1,940/(tot+80));
 const k=back((t-c.a+.04)/.16);g.translate(540,1440);g.scale(sc*mix(.85,1,k),sc*mix(.85,1,k));g.fillStyle='rgba(0,0,0,.72)';rr(-tot/2-40,-70,tot+80,140,34);g.fill();let x=-tot/2;g.textBaseline='middle';g.textAlign='left';
 c.ws.forEach((w,i)=>{const cur=t>=w.a&&(i===c.ws.length-1||t<c.ws[i+1].a),said=t>=w.a;g.save();g.translate(x+wid[i]/2,3);if(cur){const p=1+.1*(1-cl((t-w.a)/.18));g.scale(p,p)}g.globalAlpha=said?1:.38;g.fillStyle=said?(w.key||(cur?GOLD:WHITE)):WHITE;if(cur){g.shadowColor=w.key||GOLD;g.shadowBlur=22}g.fillText(w.s,-wid[i]/2,0);g.restore();x+=wid[i]+gap});g.restore()}
// ---------- scenes ----------
function actor(who,o){figure(o.x??540,o.y??GY,o.s??1.45,Object.assign({},who,o))}
function nameTag(s,col,u){pill(s,540,290,46,col,u)}
function find(t,i,who,name,rar,rarName,val,item,wFind,wVal){const u=t-S[i],f=t-wFind,v=t-wVal,col=RAR[rar];
 background(t,col);if(f>0)rays(540,760,col,t,.06);ground(col);hole(540,GY+8,300);nameTag(name,WHITE,u);
 const pull=f<0;actor(who,{arms:pull?.4+.25*Math.sin(t*22):2.7+.12*Math.sin(t*9),lean:pull?-.06+.03*Math.sin(t*22):0,mood:f>0?'happy':'calm',y:GY-(f>0?Math.abs(Math.sin(f*7))*28*Math.exp(-f):0)});
 if(pull){g.save();g.globalAlpha=.5+.4*Math.sin(t*14);glow(col,40,()=>{g.fillStyle=col;g.beginPath();g.ellipse(540,GY+12,110,22,0,0,7);g.fill()});g.restore()}
 else{const k=back(f/.3),iy=mix(GY,772,out(f/.3))+Math.sin(t*3)*8;g.save();g.translate(540,iy);g.scale(k,k);item(f);g.restore();pill(rarName,540,378,36,col,f-.15,BG);coinBurst(540,765,f,26,7+i,.8);if(v>0)coinRain(v,34,40+i)}
 if(v>0){const n=Math.round(mix(0,val,out(v/.5)));income('+'+n.toLocaleString('en-US'),col,v,500,172)}
 return f}
function s1(t){background(t,GOLD);rays(540,700,GOLD,t,.05);skyline(t);ground(GOLD);
 const xs=[130,400,680,950];xs.forEach((x,i)=>{hole(x,GY+30+((i%2)*26),170);fountain(x,GY+20,t+i*.37,7,30+i)});
 [[265,TEACH],[540,ME],[815,FRIEND]].forEach(([x,w],i)=>{const a=Math.sin(t*9+i*2);figure(x,GY+4,.8,Object.assign({},w,{armR:1.2+a*.7,armL:.5}));shovel(x+90+a*12,GY-140-a*26,.62,.5+a*.3)});
 pill('DIG A MUSEUM',540,275,44,GOLD,t+.3);
 const m=t-wt('l1',10),z=1+.07*(1-out(t/.5));g.save();g.translate(540,620);g.scale(z,z);g.translate(-540,-620);
 pop('IN THIS TOWN',540,410,112,WHITE,t+.25);pop('RELICS DROP',540,535,112,WHITE,t+.2);
 const p=m>0?1+.3*Math.exp(-m*7):1;g.save();g.translate(540,725);g.scale(p,p);glow(GOLD,m>0?70:38,()=>pop('MONEY',0,0,236,GOLD,t+.15));g.restore();g.restore();
 if(m>0){coinBurst(540,725,m,60,3,1.2);coinRain(m,40,9)}}
function s4(t){const u=t-S[3],f=t-wt('l4',4)+.05,v=t-wt('l4',7),col=RAR.common;
 background(t,f>0?col:GOLD,f>0?.5:1);ground(f>0?col:GOLD);hole(540,GY+8,300);nameTag('ME',ME.cap,u);
 const pull=f<0,q=t-wt('l4',2);actor(ME,{x:pull?540:430,arms:pull?.4+.3*Math.sin(t*24):.25,armR:pull?null:1.9,lean:pull?-.1+.04*Math.sin(t*24):0,mood:pull?'happy':'sad'});
 if(pull){g.save();const a=.55+.45*Math.sin(t*14);g.globalAlpha=a;glow(GOLD,60,()=>{g.fillStyle=GOLD;g.beginPath();g.ellipse(540,GY+12,130,26,0,0,7);g.fill()});g.restore();if(q>0)glow(GOLD,40,()=>pop('???',540,520,220,GOLD,q))}
 else{const ix=770,iy=mix(GY,930,out(f/.3))+Math.sin(t*3)*8;g.save();g.globalAlpha=.5;seed=5;for(let i=0;i<14;i++){const a=rnd()*6.28,r=120+rnd()*110,tw=.5+.5*Math.sin(t*6+i);g.fillStyle=`rgba(200,205,220,${.5*tw})`;g.beginPath();g.arc(ix+Math.cos(a)*r,iy+Math.sin(a)*r*.7,4+rnd()*5,0,7);g.fill()}g.restore();
  const k=back(f/.3);shoe(ix,iy,1.5*k,-.12+Math.sin(t*2)*.05,cl(f*2),t);pill('COMMON',540,378,36,col,f-.15,BG)}
 if(v>0){const py=mix(770,GY-20,cl(v/.45)**2),b=v>.45?Math.abs(Math.sin((v-.45)*9))*40*Math.exp(-(v-.45)*4):0;coin(900+v*30,mix(930,GY-20,cl(v/.45)**2)-b,24,v*9);income('+1',col,v,500,172)}}
function s5(t){const u=t-S[4],w=t-wt('l5',1);background(t,'#3a3f5a',.4);ground('#2a2f44');
 const z=1+.06*sm(u/3);g.save();g.translate(540,GY);g.scale(z,z);g.translate(-540,-GY);
 [[205,TEACH,'+600',GOLD,0],[875,FRIEND,'+120',RAR.epic,1]].forEach(([x,who,v,c,i])=>{const j=Math.abs(Math.sin(t*11+i*1.4))*34;figure(x,GY-40-j,1.2,Object.assign({},who,{mood:'happy',arms:2.4+.3*Math.sin(t*20+i)}));
  if(i===0)crown(x,GY-470-j,.6);else romanCoin(x,GY-475-j,48,t*2)});
 seed=77;for(let i=0;i<7;i++){const a=(t*2.3+i*.61)%1,x=150+rnd()*780,y=570+rnd()*170;if(w<-.4)continue;g.save();g.translate(x,y-a*60);g.rotate((rnd()-.5)*.5);text('HA',0,0,60+rnd()*50,RED,900,0,Math.sin(a*3.1416)*.9);g.restore()}
 const sp=g.createRadialGradient(540,GY-200,60,540,GY-200,620);sp.addColorStop(0,'rgba(7,8,12,0)');sp.addColorStop(1,'rgba(7,8,12,.4)');g.fillStyle=sp;g.fillRect(-100,0,1300,1920);
 figure(540,GY+20,1.55,Object.assign({},ME,{mood:'sad',armR:1.15,armL:.2}));shoe(700,GY-250+Math.sin(t*2)*6,1.0,-.1,.8,t);pill('+1 / H',700,GY-400,36,RAR.common,u-.2);g.restore();
 pop('EVERYBODY',540,330,96,WHITE,u+.05);glow(RED,36,()=>pop('LAUGHED',540,450,130,RED,w))}
function s6(t){const u=t-S[5],D=S[6]-S[5],ph=u*1.55,dayk=.5+.5*Math.cos(ph*6.2832),G2=1160;
 background(t,dayk>.5?'#5b8cff':'#b46cff');g.save();g.globalAlpha=.55*dayk;const sk=g.createLinearGradient(0,200,0,G2);sk.addColorStop(0,'#2b5fd0');sk.addColorStop(1,'#ffb36b');g.fillStyle=sk;g.fillRect(0,0,1080,G2);g.restore();
 seed=4;for(let i=0;i<50;i++){g.fillStyle=`rgba(255,255,255,${(1-dayk)*(.3+rnd()*.6)})`;g.beginPath();g.arc(rnd()*1080,220+rnd()*800,1.5+rnd()*3,0,7);g.fill()}
 const a=ph*6.2832,sx=540-Math.sin(a)*470,sy=1000-Math.cos(a)*520;glow(GOLD,70,()=>{g.fillStyle=GOLD;g.beginPath();g.arc(sx,sy,70,0,7);g.fill()});
 const mx=540+Math.sin(a)*470,my=1000+Math.cos(a)*520;glow(WHITE,50,()=>{g.fillStyle='#e9edff';g.beginPath();g.arc(mx,my,54,0,7);g.fill()});g.fillStyle=dayk>.5?'#35508f':'#0d1020';g.globalAlpha=.9;g.beginPath();g.arc(mx+22,my-14,46,0,7);g.fill();g.globalAlpha=1;
 ground(GREEN,G2);const day=Math.max(1,Math.round(mix(1,30,Math.pow(cl(u/(D-.9)),1.7)))),nh=Math.round(mix(1,15,cl(u/(D-.7))));
 for(let i=0;i<nh;i++){const r=i%3,c=(i*7)%5;if(r===0&&c===2)continue;hole(130+c*205+(r%2)*40,G2+50+r*78,120)}
 const sw=Math.sin(t*19);figure(540,G2+6,1.25,Object.assign({},ME,{armR:1.3+sw*.9,armL:.9+sw*.5,lean:.1+sw*.05,mood:'calm'}));shovel(640+sw*14,G2-150-sw*46,.85,.5+sw*.35);
 seed=8;for(let i=0;i<8;i++){const p=((t*3.1+i/8)%1),ang=-1.2-rnd()*.8;g.fillStyle='#6b4a2e';g.beginPath();g.arc(660+Math.cos(ang)*p*240,G2-40+Math.sin(ang)*p*300+p*p*260,7+rnd()*8,0,7);g.fill()}
 g.fillStyle='rgba(7,8,12,.6)';rr(210,300,660,300,44);g.fill();const dk=1+.16*Math.exp(-((u*7)%1)*6)*(day<30?1:0);g.save();g.translate(540,455);g.scale(dk,dk);text('DAY',-150,0,96,WHITE,900,6);glow(GOLD,40,()=>text(String(day),150,0,190,GOLD));g.restore();
 pill((day*24).toLocaleString('en-US')+' COINS',540,690,40,GOLD,u-.3)}
function s7(t){const u=t-S[6];background(t,BLUE);const IT=[['SHOVEL',120,BLUE,.75],['METAL DETECTOR',250,RAR.epic,1.75],['GOLDEN DETECTOR',350,GOLD,2.75]];
 let spent=0;IT.forEach(it=>{if(u>it[3])spent+=it[1]*out((u-it[3])/.4)});const left=Math.round(720-spent);
 pill('SHOP',540,275,50,WHITE,u+.2);g.fillStyle='rgba(255,255,255,.1)';rr(110,360,860,56,28);g.fill();glow(GOLD,22,()=>{g.fillStyle=GOLD;rr(110,360,Math.max(56,860*left/720),56,28);g.fill()});coin(110+Math.max(56,860*left/720),388,40,t*4);text(left+' COINS',540,470,50,left<50?RED:GOLD,900,3);
 IT.forEach((it,i)=>{const y=560+i*236,b=u-it[3],own=b>0,k=back((u-.08*i)/.3),col=it[2];g.save();g.translate(540,y+100);const pz=own?1+.06*Math.exp(-b*8):1;g.scale(k*pz,k*pz);
  g.fillStyle='rgba(14,16,26,.94)';rr(-450,-100,900,200,34);g.fill();glow(col,own?40:14,()=>{g.strokeStyle=col;g.lineWidth=own?9:5;rr(-450,-100,900,200,34);g.stroke()});
  g.fillStyle=col+'22';rr(-430,-80,170,160,24);g.fill();if(i===0)shovel(-345,-10,.62,.5);else detector(-345,-4,.55,.45,i===2?GOLD:'#c9d4ff');
  g.font='900 44px Montserrat';g.textAlign='left';g.textBaseline='middle';g.fillStyle=WHITE;g.fillText(it[0],-235,-28);g.font='700 38px Montserrat';g.fillStyle=col;g.fillText(it[1]+' COINS',-235,36);
  if(own){glow(GREEN,24,()=>{g.fillStyle=GREEN;rr(250,-40,180,80,40);g.fill()});text('OWNED',340,3,36,BG,900,1)}else{const bl=u>it[3]-.6?.5+.5*Math.sin(t*26):1;g.globalAlpha=bl;g.fillStyle=WHITE;rr(280,-40,150,80,40);g.fill();text('BUY',355,3,40,BG,900,1)}g.restore();
  if(own&&b<.55){g.save();g.translate(540,y+100);g.rotate(-.06);const s=mix(1.8,1,out(b/.15));g.scale(s,s);g.globalAlpha=Math.sin(t*34)>-.2?1:.25;g.fillStyle='rgba(7,8,12,.93)';rr(-360,-80,720,160,26);g.fill();glow(GREEN,30,()=>text('UPGRADE!',0,4,110,GREEN,900,4));g.restore();coinBurst(540+250,y+100,b,14,50+i,.5)}});
 if(u>2.9)glow(GOLD,30,()=>pop('x10 DIG SPEED',540,GY+10,84,GOLD,u-3,900,2))}
function s8(t){const u=t-S[7],D=FL-S[7],h=sm(u/D),hot=h>.72,col=h<.35?BLUE:h<.72?GOLD:RED;
 background(t,col);const off=(u*260)%140;for(let i=-1;i<15;i++){const y=i*140-off+200;g.fillStyle=i%2?'rgba(60,42,28,.5)':'rgba(34,24,16,.6)';g.fillRect(0,y,1080,140);seed=100+((i+Math.floor(u*260/140))%9+9)%9;for(let k=0;k<4;k++){g.fillStyle='rgba(255,255,255,.07)';g.beginPath();g.arc(rnd()*1080,y+rnd()*140,6+rnd()*14,0,7);g.fill()}}
 g.fillStyle='rgba(7,8,12,.45)';g.fillRect(0,0,1080,1920);
 pill('DEPTH '+Math.round(40+u*46)+' M',540,275,44,WHITE,u+.2);
 const lab=h<.35?'COLD':h<.6?'WARM':h<.82?'HOT':'HOT!!!';const sz=120+h*90,bp=T.beeps.filter(b=>b<=t).pop(),bu=bp===undefined?9:t-bp;g.save();g.translate(540,470);const ps=1+.18*Math.exp(-bu*14);g.scale(ps,ps);glow(col,50,()=>text(lab,0,0,sz,col));g.restore();
 g.fillStyle='rgba(255,255,255,.1)';rr(900,640,70,560,35);g.fill();const mg=g.createLinearGradient(0,1200,0,640);mg.addColorStop(0,BLUE);mg.addColorStop(.55,GOLD);mg.addColorStop(1,RED);g.save();rr(900,640,70,560,35);g.clip();g.fillStyle=mg;g.fillRect(900,1200-560*h,70,560*h);g.restore();text('HOT',935,600,34,RED);text('COLD',935,1240,34,BLUE);
 const gl=g.createRadialGradient(430,GY+90,0,430,GY+90,120+h*520);gl.addColorStop(0,`rgba(255,255,255,${.25+.75*h})`);gl.addColorStop(1,'rgba(255,255,255,0)');g.fillStyle=gl;g.fillRect(0,600,1080,1320);
 T.beeps.forEach(b=>{const k=t-b;if(k<0||k>.5)return;g.strokeStyle=col;g.globalAlpha=1-k/.5;g.lineWidth=9;g.beginPath();g.ellipse(430,GY+20,60+k*520,(60+k*520)*.36,0,0,7);g.stroke();g.globalAlpha=1});
 const sh=hot?Math.sin(t*60)*5:0;figure(330+sh,GY,1.5,Object.assign({},ME,{mood:hot?'fear':'calm',armR:.75,armL:.2}));detector(452+sh,GY-150,1.05,.38,GOLD)}
function banner(t){const w=t-FL;g.fillStyle='#ffffff';g.fillRect(0,0,1080,1920);rays(540,820,'#ffd166',t*3,.16,16);
 pill('SERVER MESSAGE',540,560,44,BG,w-.05,WHITE);const k=back(w/.25);g.save();g.translate(540,790);g.scale(k,k);text('UNIKAT',0,-70,210,BG,900,4);glow(GOLD,30,()=>text('#1/1 FOUND',0,120,150,'#b8860b',900,2));g.restore();
 unikat(540,1180,.9,t);coinBurst(540,820,w,40,12,1.1,'#e0a93b')}
function s9(t){const u=t-S[8],r=t-wt('l9',3),m=t-wt('l9',6),rk=m-1.1;background(t,'#ffffff');rays(540,800,'#ffffff',t,.06);
 pill('THE RAREST THING EXISTING',540,285,40,WHITE,u+.1);glow(WHITE,50,()=>pop('#1/1',540,435,200,WHITE,u-.1));pop('1 in 100,000,000',540,555,40,DIM,u-.4,700,2);
 shoe(880,1060,.7,-.08,.6,t);g.fillStyle='#1a1d2b';rr(330,1010,420,70,14);g.fill();g.fillStyle='#262b40';rr(300,1070,480,40,12);g.fill();unikat(540,830,1.05,t);
 if(m<0){g.fillStyle='rgba(180,210,255,.10)';rr(350,620,380,390,18);g.fill();g.strokeStyle='rgba(220,235,255,.7)';g.lineWidth=5;g.stroke();g.strokeStyle='rgba(255,255,255,.5)';g.lineWidth=7;g.beginPath();g.moveTo(380,700);g.lineTo(440,640);g.stroke()}
 else{shards(540,815,m,'rgba(220,235,255,.9)');coinBurst(540,830,m,90,21,1.5);coinRain(m-.3,50,22);
  g.fillStyle='rgba(7,8,12,.8)';rr(60,1120,960,200,40);g.fill();const n=Math.round(mix(0,1000000,out(m/.7))/1000)*1000;glow(WHITE,40,()=>pop('+'+n.toLocaleString('en-US'),540,1190,128,WHITE,m));pop('/ HOUR',540,1280,50,GOLD,m-.1,900,8)}
 if(rk>0){const n=Math.max(1,Math.round(mix(2847,1,out(rk/.8))));g.save();const p=n===1?1+.12*Math.exp(-(rk-.8)*6):1;g.translate(540,1046);g.scale(p,p);pill('TOWN RANK  #'+n.toLocaleString('en-US'),-0,0,46,BG,rk,GOLD);g.restore()}
 if(u>.9){text('Found by: fennixol',540,1570,42,WHITE,700,1,cl((u-.9)/.3));text('HALL OF FAME FOREVER',540,1630,34,GOLD,900,5,cl((u-1.1)/.3))}}
function s10(t){const u=t-S[9],w=t-wt('l10',8);background(t,GOLD);rays(540,760,GOLD,t,.07);ground(GOLD);coinRain(u,36,61);
 g.fillStyle='rgba(7,8,12,.86)';rr(90,230,900,345,36);g.fill();text('TOWN RANKING',540,272,36,DIM,900,8);
 [['1','fennixol','+1,000,001 / H',GOLD],['2','Teacher','+600 / H',WHITE],['3','Best friend','+120 / H',WHITE]].forEach((r,i)=>{const y=350+i*80,k=out((u-.1*i)/.3);g.save();g.globalAlpha=k;g.translate((1-k)*200,0);if(i===0){glow(GOLD,26,()=>{g.fillStyle=GOLD;rr(120,y-37,840,74,22);g.fill()})}
  g.font='900 44px Montserrat';g.textBaseline='middle';g.textAlign='left';g.fillStyle=i?r[3]:BG;g.fillText(r[0]+'   '+r[1],150,y+3);g.textAlign='right';g.fillStyle=i?DIM:BG;g.fillText(r[2],930,y+3);g.restore()});
 figure(215,GY,1.1,Object.assign({},TEACH,{mood:'fear',arms:.15}));figure(865,GY,1.1,Object.assign({},FRIEND,{mood:'fear',arms:.15}));
 const j=Math.abs(Math.sin(u*7))*30;figure(540,GY-j,1.55,Object.assign({},ME,{mood:'happy',arms:2.75}));const ps=w>0?1+.3*Math.exp(-w*6):1;glow(GOLD,60,()=>shoe(540,GY-585-j,1.2*ps,-.1+Math.sin(t*3)*.08,.6,t));
 seed=31;for(let i=0;i<8;i++){const a=rnd()*6.28+t,r=150+rnd()*40,tw=.5+.5*Math.sin(t*7+i);g.fillStyle=`rgba(255,255,255,${tw})`;g.beginPath();g.arc(540+Math.cos(a)*r,GY-585-j+Math.sin(a)*r*.6,5,0,7);g.fill()}}
function s11(t){const u=t-S[10];background(t,BLUE);pop('WOULD YOU',540,400,128,WHITE,u+.05);glow(GOLD,40,()=>pop('KEEP DIGGING?',540,545,120,GOLD,u-.08));
 [['YES',285,GREEN,0],['NO',795,RED,1]].forEach(([s,x,c,i])=>{const k=back((u-.25-i*.12)/.3),p=1+.05*Math.sin(t*9+i*3.14);g.save();g.translate(x,880);g.scale(k*p,k*p);glow(c,40,()=>{g.fillStyle=c;rr(-215,-130,430,260,48);g.fill()});text(s,0,8,150,BG);g.restore()});
 const k=back((u-.55)/.3);if(u>.55){g.save();g.translate(540,1150);g.scale(k*(1+.04*Math.sin(t*10)),k*(1+.04*Math.sin(t*10)));glow(WHITE,26,()=>{g.fillStyle=WHITE;rr(-400,-56,800,112,56);g.fill()});text('COMMENT YES OR NO',0,4,56,BG);g.restore()}
 shoe(905,1312,.85,.12,0,t)}
function s12(t){const u=t-S[11],d=t-wt('l12',5);background(t,RAR.epic);rays(540,760,GOLD,t,.06);pop('DIG A MUSEUM',540,330,112,WHITE,u+.05);
 const k=back(u/.35);g.save();g.translate(540,720);g.scale(k,k);glow(GOLD,40,()=>{g.fillStyle=GOLD;g.beginPath();g.moveTo(-250,-90);g.lineTo(0,-210);g.lineTo(250,-90);g.closePath();g.fill();rr(-250,150,500,44,10);g.fill();for(const x of[-200,-80,40,160]){rr(x,-70,44,210,10);g.fill()}rr(-230,-90,460,26,6);g.fill()});shoe(-10,108,.62,0,.5,t);g.restore();
 pop('RELEASE:',540,1010,64,WHITE,u-.3,900,10);const p=d>0?1+.18*Math.exp(-d*7):1;g.save();g.translate(540,1140);g.scale(p,p);glow(GOLD,50,()=>pop('DECEMBER 11, 2026',0,0,98,GOLD,u-.45));g.restore();if(d>0)coinRain(d,30,71)}
window.renderFrame=function(t){g.setTransform(1,0,0,1,0,0);g.globalAlpha=1;g.save();let shake=0,flash=null;
 const sh=(a,b,d=.45)=>{if(t>=a&&t<a+d)shake=Math.max(shake,b*(1-(t-a)/d))},fl=(a,col,s=.7,d=.3)=>{if(t>=a&&t<a+d)flash=[col,s*(1-(t-a)/d)]};
 const F2=wt('l2',4)-.05,F3=wt('l3',5)-.05,F4=wt('l4',4)-.05,M1=wt('l1',10),M9=wt('l9',6);
 sh(0,30,.5);sh(M1,26);sh(F2,30);sh(F3,30);sh(F4,14,.3);sh(M9,34,.5);sh(S[10],18,.3);sh(wt('l12',5),20,.3);if(t>FL-1.6&&t<FL)shake=Math.max(shake,16*(1-(FL-t)/1.6));
 if(shake)g.translate(Math.sin(t*97)*shake,Math.sin(t*83+1)*shake);
 const i=S.filter(s=>t>=s).length-1;
 if(i===0)s1(t);else if(i===1)find(t,1,TEACH,'MY TEACHER','legendary','LEGENDARY',600,()=>crown(0,0,1.1),F2,wt('l2',5));
 else if(i===2)find(t,2,FRIEND,'MY BEST FRIEND','epic','EPIC',120,f=>romanCoin(0,0,82,f<.6?f*10:0),F3,wt('l3',10));
 else if(i===3)s4(t);else if(i===4)s5(t);else if(i===5)s6(t);else if(i===6)s7(t);else if(i===7&&t<FL)s8(t);else if(i===7)banner(t);
 else if(i===8)s9(t);else if(i===9)s10(t);else if(i===10)s11(t);else s12(t);
 fl(0,GOLD,.3,.14);fl(F2,GOLD);fl(F3,RAR.epic);fl(F4,RAR.common,.35,.25);fl(M9,'#ffffff',.8,.3);fl(S[8],'#ffffff',1,.45);for(let k=1;k<12;k++)if(k!==8&&k!==7)fl(S[k],'#ffffff',.22,.1);
 if(t>FL-.5&&t<FL)flash=['#ffffff',Math.pow(1-(FL-t)/.5,2)];
 g.restore();
 if(t>=F4+.9&&![3,4,8,9,10,11].includes(i)){const k=back((t-F4-.9)/.3);g.save();g.translate(968,286);g.scale(k,k);g.fillStyle='rgba(7,8,12,.8)';g.beginPath();g.arc(0,0,66,0,7);g.fill();g.strokeStyle=RAR.common;g.lineWidth=4;g.stroke();shoe(-4,14,.58,-.1+Math.sin(t*4)*.1,.6,t);g.restore()}
 captions(t);
 {const dk=t>=FL&&t<S[8];g.save();glow(RED,16,()=>{g.fillStyle='rgba(7,8,12,.82)';rr(286,92,734,80,40);g.fill()});g.font='900 42px Montserrat';g.textBaseline='middle';g.textAlign='left';g.letterSpacing='2px';const a='RELEASE IN ',b='2 DAYS',wa=g.measureText(a).width,wb=g.measureText(b).width,x0=653-(wa+wb)/2+22;
  g.fillStyle=RED;g.globalAlpha=.6+.4*Math.sin(t*5);g.beginPath();g.arc(x0-30,132,10,0,7);g.fill();g.globalAlpha=1;g.fillStyle=WHITE;g.fillText(a,x0,135);g.fillStyle=RED;g.fillText(b,x0+wa,135);
  g.letterSpacing='0px';g.fillStyle=GOLD;rr(60,92,200,80,24);g.fill();g.textAlign='center';g.fillStyle=BG;g.fillText('PART 1',160,135);g.restore()}
 const OU=T.total-1.4;if(t>=OU){const o=sm((t-OU)/.25),k=back((t-OU)/.4);g.save();g.globalAlpha=o;g.fillStyle=BG;g.fillRect(0,0,1080,1920);const rg=g.createRadialGradient(540,900,40,540,900,900);rg.addColorStop(0,'#ffd16644');rg.addColorStop(1,'#ffd16600');g.fillStyle=rg;g.fillRect(0,0,1080,1920);g.translate(540,880);g.scale(k,k);glow(GOLD,40,()=>text('@fennixol',0,0,130,GOLD,900,2));text('FOLLOW FOR PART 2',0,150,60,WHITE,900,4);shoe(0,420,1.1,-.1,.6,t);g.restore()}
 if(flash){g.globalAlpha=cl(flash[1]);g.fillStyle=flash[0];g.fillRect(0,0,1080,1920);g.globalAlpha=1}
};
document.fonts.load('900 100px Montserrat').then(()=>Promise.all([document.fonts.load('700 60px Montserrat'),document.fonts.load('500 40px Montserrat')])).then(()=>window.ready=true);
