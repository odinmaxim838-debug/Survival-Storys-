const {createCanvas,Path2D,GlobalFonts}=require('@napi-rs/canvas');
const W=1080,H=1920;
const K='#17110f';
const h=(n)=>{const s=Math.sin(n*127.1+311.7)*43758.5453;return s-Math.floor(s)};
const cl=(x,a=0,b=1)=>Math.max(a,Math.min(b,x)), lerp=(a,b,t)=>a+(b-a)*t;
const p01=(t,a,b)=>cl((t-a)/(b-a)), eo=x=>1-Math.pow(1-x,3), eio=x=>x*x*(3-2*x), back=x=>{const c=1.9;return 1+(c+1)*Math.pow(x-1,3)+c*Math.pow(x-1,2)};
const P=d=>new Path2D(d);
const ell=(x,y,rx,ry,r=0)=>{const p=new Path2D();p.ellipse(x,y,rx,ry,r,0,7);return p};
const rr=(x,y,w,hh,r)=>{const p=new Path2D();p.roundRect(x,y,w,hh,r);return p};
let BOIL=0; const setBoil=v=>BOIL=v;
function hatch(c,clip,area,{a=-0.9,gap=13,lw=3,col=K,al=.75,tone=.13}={}){c.save();c.clip(clip);if(area)c.clip(area);
  if(tone){c.fillStyle=`rgba(30,14,20,${tone})`;c.fillRect(-2000,-2000,6000,6000)}
  c.rotate(a);c.strokeStyle=col;c.globalAlpha*=al;c.lineWidth=lw;c.lineCap='round';c.beginPath();
  for(let i=-1600;i<2600;i+=gap){const j=h(i+BOIL*7)*3;c.moveTo(-2600+h(i)*40,i+j);c.lineTo(3000,i+h(i+3+BOIL)*3)}c.stroke();c.restore()}
function ink(c,p,fill,lw=8,st=K){if(fill){c.fillStyle=fill;c.fill(p)}if(lw){c.strokeStyle=st;c.lineWidth=lw;c.lineJoin='round';c.lineCap='round';c.stroke(p)}}
const line=(c,d,lw=6,st=K)=>{c.strokeStyle=st;c.lineWidth=lw;c.lineCap='round';c.lineJoin='round';c.stroke(P(d))};
function sweat(c,x,y,s=1,col='#bfe6f2'){c.save();c.translate(x,y);c.scale(s,s);ink(c,P('M0,-22 C12,-4 15,4 13,12 C9,24 -9,24 -13,12 C-15,4 -12,-4 0,-22Z'),col,4.5);line(c,'M-5,8 C-5,13 -2,15 1,15',3,'#fff');c.restore()}
function arm(c,pts,w,col,hatchOn=true){const [a,b,d]=pts;const s=`M${a} Q${b} ${d}`;line(c,s,w+15);line(c,s,w,col);
  if(hatchOn){c.save();c.globalAlpha=.16;c.translate(w*.16,w*.2);line(c,s,w*.5,'#120812');c.restore()}}
function hand(c,x,y,s,skin,r=0){c.save();c.translate(x,y);c.rotate(r);c.scale(s,s);ink(c,P('M-42,-34 C-20,-50 26,-50 42,-30 C58,-8 54,30 34,44 C10,56 -26,52 -42,36 C-56,18 -56,-16 -42,-34Z'),skin,7);line(c,'M-20,46 L-20,14 M2,50 L2,16 M24,46 L23,14',5);line(c,'M-44,-10 C-30,-22 -12,-18 -10,-4',5);c.restore()}

// ---------- KNAUSRIG
function kHead(c,o){const {x,y,s=1,rot=0,mood='smug',talk=0,blink=0,look=[0,0],cold=0,wet=0,grey=0,t=0,hat=1,tooth=0}=o;
 c.save();c.translate(x,y);c.rotate(rot);c.scale(s,s);
 const skin=grey?'#c2beb6':cold?'#b4cbd8':'#efc097',dark=grey?'#a39e95':cold?'#8fabbd':'#dc9c70',hair=grey?'#6b6761':'#a4501f';
 for(const q of[-1,1]){c.save();c.scale(q,1);ink(c,P('M158,-40 C205,-70 232,-20 214,22 C202,54 176,58 160,40Z'),skin,8);line(c,'M176,-18 C198,-26 206,0 190,20',5);c.restore()}
 const face=P('M-118,-160 C-152,-70 -166,-10 -184,62 C-204,170 -120,232 0,232 C120,232 204,170 184,62 C166,-10 152,-70 118,-160 C92,-232 -92,-232 -118,-160Z');
 ink(c,face,skin,0);
 hatch(c,face,P('M96,-250 C150,-60 120,90 60,250 L300,260 L300,-250Z'),{gap:12,lw:3,al:.6,tone:.10});
 // Backenbart
 for(const q of[-1,1]){c.save();c.scale(q,1);ink(c,P('M150,-70 C168,-20 190,30 192,86 C196,150 160,196 112,214 C120,190 96,186 100,168 C80,170 84,146 104,132 C112,110 128,60 134,10 C138,-20 142,-50 150,-70Z'),hair,7);
  line(c,'M160,0 C168,50 160,110 130,160 M174,60 C176,110 158,150 128,186',4);c.restore()}
 ink(c,face,null,10);
 line(c,'M-70,216 C-30,258 30,258 70,216',7);
 // Augen
 const ey=-30,wide=mood==='scream'||mood==='shock';
 for(const q of[-1,1]){const ex=q*62;const rx=wide?40:36,ry=(wide?42:29)*(1-blink);
  if(blink>.8){line(c,`M${ex-36},${ey+4} Q${ex},${ey+20} ${ex+36},${ey+4}`,8)}
  else{const e=ell(ex,ey,rx,ry);ink(c,e,'#fdf8ea',0);c.save();c.clip(e);
   const px=ex+look[0]*14,py=ey+look[1]*10;ink(c,ell(px,py,wide?13:16,wide?13:16),K,0);ink(c,ell(px-5,py-6,5,5),'#fff',0);
   if(mood==='smug'){ink(c,P(`M${ex-60},${ey-60} L${ex+60},${ey-60} L${ex+60},${ey-9} L${ex-60},${ey-9}Z`),dark,6)}c.restore();ink(c,e,null,7)}
  line(c,`M${ex-34},${ey+42} Q${ex},${ey+60} ${ex+32},${ey+40}`,5);if(mood!=='smug')line(c,`M${ex-26},${ey+58} Q${ex},${ey+72} ${ex+24},${ey+56}`,4)}
 // Brauen
 const br={smug:[[0,.14],[-26,-.24]],scream:[[-44,-.42],[-44,.42]],shock:[[-40,-.2],[-40,.2]],shiver:[[-12,-.35],[-12,.35]]}[mood];
 [-1,1].forEach((q,i)=>{c.save();c.translate(q*64,ey-52+br[i][0]);c.rotate(br[i][1]);ink(c,P('M-46,8 C-30,-16 24,-20 48,2 C26,2 -14,4 -46,8Z'),hair,6);c.restore()});
 if(mood!=='smug')line(c,'M-60,-122 Q0,-140 60,-122 M-44,-146 Q0,-160 44,-146',4.5);
 // Nase
 const nose=P('M-22,-22 C-30,10 -62,24 -60,58 C-58,92 -26,96 0,94 C26,96 58,92 60,58 C62,24 30,10 22,-22');
 c.fillStyle=grey?'#aea9a0':cold?'#7fa6c4':'#e58d6d';c.fill(nose);hatch(c,nose,P('M14,-40 L90,-40 L90,120 L0,120 C40,90 40,40 14,-40Z'),{gap:10,lw:2.6,al:.6,tone:.1});ink(c,nose,null,7);
 line(c,'M-34,80 C-30,68 -16,68 -12,80 M12,80 C16,68 30,68 34,80',5);ink(c,ell(-26,48,11,8,-.5),'rgba(255,255,255,.65)',0);
 // Mund
 if(mood==='smug'&&talk<.12){line(c,'M-84,138 C-40,172 40,166 98,120',8);line(c,'M-94,128 L-78,146 M90,106 Q108,116 104,134',6);
   const m=P('M-60,152 C-20,170 36,164 78,136 C60,186 -20,196 -60,152Z');ink(c,m,'#fff8e6',6);line(c,'M-26,164 L-24,182 M6,166 L8,185 M38,158 L38,176',4);
   ink(c,P('M7,166 L38,158 L38,176 L9,185Z'),'#f2b51d',4);
   if(tooth>0){c.save();c.translate(24,168);c.rotate(t*2);c.globalAlpha=tooth;ink(c,P('M0,-64 L8,-8 L64,0 L8,8 L0,64 L-8,8 L-64,0 L-8,-8Z'),'#fffbe0',3);c.restore()}}
 else if(mood==='shiver'){const m=rr(-72,122+Math.sin(t*60)*3,144,50,20);ink(c,m,'#fff8e6',7);line(c,'M-70,147 L70,147 M-40,124 L-40,170 M-12,124 L-12,170 M16,124 L16,170 M44,124 L44,170',4)}
 else{const big=mood==='scream';const w=big?92:70,hh=(big?30+46*talk:12+58*talk),yy=big?118:126;
   const m=P(`M${-w},${yy+10} C${-w*.6},${yy-14} ${w*.6},${yy-14} ${w},${yy+10} C${w*.95},${yy+hh} ${w*.5},${yy+hh+18} 0,${yy+hh+18} C${-w*.5},${yy+hh+18} ${-w*.95},${yy+hh} ${-w},${yy+10}Z`);
   ink(c,m,'#5b1420',0);c.save();c.clip(m);ink(c,ell(0,yy+hh+22,w*.62,34),'#d9606a',5);ink(c,P(`M${-w},${yy-20} L${w},${yy-20} L${w*.8},${yy+16} L${-w*.8},${yy+16}Z`),'#fff8e6',5);line(c,`M-32,${yy-10} L-30,${yy+16} M0,${yy-10} L0,${yy+16} M32,${yy-10} L30,${yy+16}`,4);
   ink(c,P(`M2,${yy-10} L30,${yy-10} L29,${yy+15} L2,${yy+15}Z`),'#f2b51d',3);c.restore();ink(c,m,null,8);line(c,`M${-w-12},${yy-8} Q${-w-22},${yy+20} ${-w-6},${yy+40} M${w+12},${yy-8} Q${w+22},${yy+20} ${w+6},${yy+40}`,5)}
 if(!hat){const hl=P('M-150,-84 C-176,-170 -120,-236 -30,-246 C60,-256 136,-216 150,-90 C140,-120 128,-136 112,-150 C60,-226 -60,-222 -112,-150 C-128,-136 -140,-112 -150,-84Z');line(c,'M-128,-138 C-84,-206 60,-222 122,-140 M-122,-152 C-60,-214 60,-216 112,-164 M-108,-172 C-50,-216 40,-218 92,-186',8,hair);ink(c,ell(-56,-128,26,10,-.3),'rgba(255,255,255,.4)',0)}
 // Mütze
 if(hat){c.save();c.translate(0,-168);c.rotate(wet?.06:-.05);
  const puff=wet?P('M-140,-8 C-210,-40 -214,40 -196,86 C-184,112 -160,96 -150,60 C-150,20 -146,0 -132,-20 C-90,-92 60,-104 128,-40 C176,-30 214,10 200,60 C190,92 166,70 156,30 L140,-6Z'):P('M-132,-24 C-226,-50 -216,-168 -118,-158 C-96,-232 26,-240 52,-178 C140,-214 226,-128 172,-66 C164,-40 146,-26 132,-20Z');
  const f=grey?'#dedbd4':'#fbf4e2';ink(c,puff,f,9);hatch(c,puff,P('M40,-260 C80,-120 60,-40 20,40 L300,120 L300,-260Z'),{gap:14,lw:3,al:.5,tone:.08});
  if(!wet)line(c,'M-70,-60 C-76,-100 -60,-130 -44,-144 M20,-54 C22,-94 40,-128 60,-140 M96,-56 C112,-80 124,-92 136,-98',5);
  ink(c,P('M-134,-26 C-60,-52 60,-52 134,-26 L128,26 C60,2 -60,2 -128,26Z'),f,9);c.restore()}
 if(cold){for(const [a,b,l] of[[-22,92,34],[10,95,46],[-150,196,40],[150,190,50],[-104,218,34],[112,216,32]])ink(c,P(`M${a-10},${b} L${a+10},${b} L${a},${b+l}Z`),'#dff4fb',4.5)}
 if(wet)for(let i=0;i<7;i++){const u=(t*1.1+h(i))%1;sweat(c,-170+h(i+9)*340,-120+u*330,.7+h(i)*.5)}
 c.restore()}
function kBody(c,{x,y,s=1,grey=0,wet=0,arms='cross',t=0,sh=0,suit=0}){c.save();c.translate(x+sh,y);c.scale(s,s);
 const G='#1f7a4d',G2='#2b9660';
 const legs=P('M-190,900 L-200,1180 L-40,1180 L-10,940 L30,1180 L200,1180 L190,900Z');ink(c,legs,grey?'#55524e':'#4b3a34',9);
 for(const q of[-1,1]){c.save();c.scale(q,1);ink(c,P('M40,1170 L196,1170 C250,1180 278,1214 268,1238 L44,1238Z'),K,8);c.restore()}
 const coat=P('M-96,190 C-240,214 -296,290 -318,450 C-352,650 -372,820 -350,980 L350,980 C372,820 352,650 318,450 C296,290 240,214 96,190Z');
 ink(c,coat,G,0);hatch(c,coat,P('M130,150 C210,400 240,700 200,1000 L420,1000 L420,150Z'),{gap:15,lw:3.4,al:.7,tone:.16});ink(c,coat,null,11);
 if(suit){ink(c,P('M-90,190 L0,640 L90,190Z'),grey?'#dedbd4':'#f4ecd8',8);ink(c,P('M-20,290 L20,290 L32,520 L0,580 L-32,520Z'),grey?'#4c4850':'#7a2030',7);line(c,'M0,640 L0,978',8)}else{ const ap=P('M-116,330 C-60,360 60,360 116,330 L176,930 C80,960 -80,960 -176,930Z');const apc=grey?'#d5d2cb':'#f7eed9';ink(c,ap,apc,8);hatch(c,ap,P('M60,300 L220,300 L220,980 L90,980Z'),{gap:16,lw:3,al:.45,tone:.07});
 line(c,'M-110,520 Q0,560 112,520 M-60,560 L-64,700 Q0,720 64,700 L60,560',5);
 for(const [a,b,r] of[[-90,430,18],[70,610,14],[30,820,22],[-110,780,12]])ink(c,ell(a,b,r,r*.6,.4),grey?'#bdb9b0':'#dcb98a',0);
 }
 for(const q of[-1,1]){c.save();c.scale(q,1);ink(c,P('M0,236 L92,180 L196,250 L120,400 L20,330Z'),G2,8);c.restore()}
 ink(c,P('M-70,196 C-30,232 30,232 70,196 L52,262 C20,284 -20,284 -52,262Z'),grey?'#8f8b84':'#e0a93a',7);
 for(const b of[470,600,730])for(const q of[-1,1])ink(c,ell(q*(200+(b-470)*.06),b,17,17),grey?'#cfcac0':'#e9bf4b',6);
 const skin=grey?'#c2beb6':wet?'#b4cbd8':'#efc097';
 if(arms==='cross'){arm(c,['-270,350','-420,640','-90,620'],104,G);arm(c,['270,350','420,660','70,560'],104,G);hand(c,96,556,1.05,skin,.2);hand(c,-110,626,1.05,skin,-.2)}
 if(arms==='hug'){const j=Math.sin(t*70)*6;arm(c,[`-270,350`,`-430,560`,`${150+j},470`],108,G);arm(c,['270,350','430,600',`${-150-j},560`],108,G);hand(c,190+j,450,1.05,skin,.5);hand(c,-190-j,566,1.05,skin,-.4)}
 if(arms==='bars'){arm(c,['-270,350','-400,560','-250,280'],104,G);arm(c,['270,350','400,560','250,280'],104,G)}
 c.restore()}
function handsBars(c,{x,y,s,wet}){const k=wet?'#b4cbd8':'#efc097';hand(c,x-250*s,y+270*s,1.1*s,k);hand(c,x+250*s,y+270*s,1.1*s,k)}

// ---------- OMA
function omaHead(c,{x,y,s=1,rot=0,talk=0,blink=0,glint=-1,evil=0,t=0}){c.save();c.translate(x,y);c.rotate(rot);c.scale(s,s);
 const skin='#f3cfb0',hair='#dcdce2';
 ink(c,ell(0,-250,78,66),hair,9);line(c,'M-46,-262 C-10,-300 40,-290 52,-250 M-30,-236 C0,-262 26,-254 32,-232',5);ink(c,P('M-92,-222 L96,-268 L98,-256 L-90,-210Z'),'#c85a3a',4);ink(c,ell(98,-264,12,12),'#e9bf4b',5);
 ink(c,P('M-168,-10 C-204,-120 -130,-214 0,-214 C130,-214 204,-120 168,-10 C190,40 170,70 150,60 L-150,60 C-170,70 -190,40 -168,-10Z'),hair,9);
 const face=P('M-140,-60 C-160,40 -150,120 -84,170 C-40,200 40,200 84,170 C150,120 160,40 140,-60 C110,-140 -110,-140 -140,-60Z');ink(c,face,skin,0);
 hatch(c,face,P('M80,-200 C120,-20 100,100 40,220 L240,220 L240,-200Z'),{gap:12,lw:2.8,al:.5,tone:.08});ink(c,face,null,9);
 const fr=P('M-150,-46 C-140,-150 -40,-172 0,-150 C40,-172 140,-150 150,-46 C110,-104 40,-112 4,-108 C-50,-112 -110,-100 -150,-46Z');ink(c,fr,hair,8);line(c,'M-100,-108 C-70,-136 -40,-142 -16,-140 M100,-108 C70,-136 44,-142 20,-140',4.5);
 for(const q of[-1,1])ink(c,ell(q*96,72,32,20),'rgba(233,120,110,.45)',0);
 for(const q of[-1,1]){const ex=q*68;const g=ell(ex,0,58,54);ink(c,g,'rgba(255,255,255,.75)',0);
  if(evil<.5){if(blink>.7)line(c,`M${ex-28},4 Q${ex},-18 ${ex+28},4`,7);else{ink(c,ell(ex,4,14,17),K,0);ink(c,ell(ex-5,-3,5,5),'#fff',0);line(c,`M${ex-28},-12 Q${ex},-32 ${ex+28},-12`,6)}}
  else{c.save();c.clip(g);c.fillStyle='#fffbe8';c.fillRect(ex-60,-60,120,120);c.fillStyle='#f6d873';c.fillRect(ex-60,14,120,60);c.restore()}
  if(glint>=0){c.save();c.clip(g);c.translate(ex-90+glint*180,0);c.rotate(.5);c.fillStyle='rgba(255,255,255,.95)';c.fillRect(-12,-90,24,180);c.fillRect(20,-90,8,180);c.restore()}
  ink(c,g,null,9,'#6e2b52')}
 line(c,'M-10,-4 Q0,-14 10,-4',8,'#6e2b52');
 if(evil>.5)line(c,'M-110,-74 L-34,-54 M110,-74 L34,-54',9,'#8d8d98');
 line(c,'M-6,36 C-24,62 -10,78 8,74',6);
 if(talk>.1){const m=P(`M-46,112 Q0,${104} 46,112 Q30,${130+40*talk} 0,${130+40*talk} Q-30,${130+40*talk} -46,112Z`);ink(c,m,'#7a2030',7)}
 else{line(c,'M-62,108 Q0,152 62,108',8);line(c,'M-70,98 Q-74,108 -60,114 M70,98 Q74,108 60,114',5)}
 line(c,'M-118,30 L-134,22 M-118,42 L-136,42 M118,30 L134,22 M118,42 L136,42 M-28,158 Q0,168 28,158',4);
 c.restore()}
function omaBody(c,{x,y,s=1,la=null,ra=null}){c.save();c.translate(x,y);c.scale(s,s);const L='#a67bd0',L2='#c09ae2';
 ink(c,P('M-170,640 C-200,800 -210,900 -200,960 L200,960 C210,900 200,800 170,640Z'),'#4a3b63',9);
 for(const q of[-1,1])ink(c,rr(q*70-40,950,80,90,10),'#e8cdb4',7),ink(c,rr(q*78-62,1020,124,50,24),'#7b3d2a',8);
 const b=P('M-70,170 C-190,196 -220,300 -228,430 C-240,560 -236,640 -216,720 L216,720 C236,640 240,560 228,430 C220,300 190,196 70,170Z');ink(c,b,L,0);hatch(c,b,P('M90,100 C150,300 170,500 140,760 L300,760 L300,100Z'),{gap:14,lw:3.2,al:.65,tone:.14});ink(c,b,null,10);
 ink(c,P('M-58,176 L0,420 L58,176Z'),'#f7eed9',7);line(c,'M0,420 L0,718',7);
 for(const q of[-1,1]){c.save();c.scale(q,1);ink(c,P('M54,166 L110,186 L40,430 L0,420Z'),L2,7);ink(c,rr(60,520,110,110,12),L2,7);c.restore()}
 for(const k of[470,560,650])ink(c,ell(0,k,13,13),'#f7eed9',5);
 for(let i=-4;i<5;i++)ink(c,ell(i*17,214-i*i*2.2+36,10,10),'#fffaf0',4);
 for(const a of[la,ra])if(a){arm(c,[a[0],a[1],a[2]],84,L);const [hx,hy]=a[2].split(',').map(Number);hand(c,hx,hy,.8,'#f3cfb0',a[3]||0)}
 c.restore()}

// ---------- KATER
function cat(c,{x,y,s=1,rot=0,mouth=0,blink=0,ears=0,look=[0,0]}){c.save();c.translate(x,y);c.rotate(rot);c.scale(s,s);const G='#8c93a3',D='#5a6072';
 for(const q of[-1,1]){c.save();c.scale(q,1);c.rotate(ears*.25);ink(c,P('M50,-128 C80,-190 120,-250 146,-262 C168,-200 170,-120 158,-56Z'),G,9);ink(c,P('M84,-140 C104,-180 124,-208 136,-214 C146,-176 146,-130 140,-92Z'),'#e59aa0',5);c.restore()}
 const f=P('M-160,-60 C-196,20 -190,90 -140,134 C-90,176 90,176 140,134 C190,90 196,20 160,-60 C130,-150 -130,-150 -160,-60Z');ink(c,f,G,0);hatch(c,f,P('M90,-200 C140,0 110,120 40,220 L260,220 L260,-200Z'),{gap:12,lw:3,al:.55,tone:.12});
 c.save();c.clip(f);for(const d of['M-14,-160 L14,-160 L6,-70 L-6,-70Z','M-64,-150 L-38,-156 L-30,-84 L-42,-82Z','M64,-150 L38,-156 L30,-84 L42,-82Z','M-210,10 L-138,26 L-210,44Z','M210,10 L138,26 L210,44Z','M-210,64 L-140,64 L-200,96Z','M210,64 L140,64 L200,96Z'])ink(c,P(d),D,0);c.restore();ink(c,f,null,10);
 for(const q of[-1,1]){const ex=q*74;if(blink>.7)line(c,`M${ex-40},-4 Q${ex},22 ${ex+40},-4`,8);else{const e=ell(ex,-8,50,54);ink(c,e,'#e4ef8e',8);ink(c,ell(ex+look[0]*12,-6+look[1]*10,26,34),K,0);ink(c,ell(ex-10+look[0]*12,-22+look[1]*10,11,12),'#fff',0);ink(c,ell(ex+12+look[0]*12,12+look[1]*10,5,5),'#fff',0)}}
 ink(c,ell(-34,92,46,36),'#f4f1ea',0);ink(c,ell(34,92,46,36),'#f4f1ea',0);
 if(mouth>.05)ink(c,P(`M-34,104 Q0,96 34,104 Q36,${124+60*mouth} 0,${128+62*mouth} Q-36,${124+60*mouth} -34,104Z`),'#7a2030',7),ink(c,ell(0,122+44*mouth,18,14*mouth+2),'#e0707a',0),ink(c,P('M-22,104 L-10,102 L-16,120Z M22,104 L10,102 L16,120Z'),'#fff',3);
 line(c,'M0,72 L0,96 M0,96 Q-18,120 -48,108 M0,96 Q18,120 48,108',7);ink(c,P('M-22,54 Q0,44 22,54 Q16,78 0,80 Q-16,78 -22,54Z'),'#e0707a',6);
 for(const q of[-1,1])line(c,`M${q*70},84 L${q*210},60 M${q*72},98 L${q*214},104 M${q*68},112 L${q*200},144`,4,'#2a2422');
 c.restore()}
function pov(c,t,paws=0){const b=Math.sin(t*5)*8;c.save();c.translate(0,b);
 if(paws)for(const q of[-1,1]){c.save();c.translate(540+q*420,1800-b*1.5);c.scale(q,1);const p=P('M-130,200 C-150,40 -120,-60 -20,-74 C90,-80 140,20 140,200Z');ink(c,p,'#8c93a3',11);hatch(c,p,P('M40,-100 L200,-100 L200,240 L60,240Z'),{gap:13,lw:3,al:.5});line(c,'M-64,-30 L-60,40 M-10,-44 L-8,40 M46,-34 L42,40',8);c.restore()}
 const d=P('M290,1960 C300,1800 400,1730 540,1730 C680,1730 780,1800 790,1960Z');ink(c,d,'#aab0bd',11);hatch(c,d,P('M640,1700 C700,1800 700,1900 680,1980 L820,1980 L820,1700Z'),{gap:13,lw:3,al:.5});
 ink(c,P('M462,1742 C480,1692 600,1692 618,1742 C606,1784 570,1796 540,1796 C510,1796 474,1784 462,1742Z'),'#d9727c',10);ink(c,ell(510,1728,22,10,-.3),'rgba(255,255,255,.7)',0);
 for(const q of[-1,1])line(c,`M${540+q*170},1830 Q${540+q*330},${1790} ${540+q*450},${1770+b} M${540+q*180},1862 Q${540+q*340},1850 ${540+q*470},${1862+b} M${540+q*176},1892 Q${540+q*330},1900 ${540+q*450},1946`,5,'#2a2422');
 c.restore()}
module.exports={createCanvas,Path2D,GlobalFonts,W,H,K,h,cl,lerp,p01,eo,eio,back,P,ell,rr,setBoil,hatch,ink,line,sweat,arm,hand,kHead,kBody,handsBars,omaHead,omaBody,cat,pov};
