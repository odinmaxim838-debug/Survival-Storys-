// WYR #12 ABSURD-Format (~32.5 s, 2 Runden, Gag-Aufloesung, keine Zahlen-Auswertung): giant duck vs 100 tiny horses / rubber teeth vs pizza rain. No better answer.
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

function burgerIcon(x,y,s,t=0){g.save();g.translate(x,y+Math.sin(t*3)*5);g.scale(s,s);stroke();
 g.fillStyle='#e0a040';g.beginPath();g.ellipse(0,-60,115,70,0,Math.PI,0);g.lineTo(115,-50);g.lineTo(-115,-50);g.closePath();g.fill();g.stroke();
 g.fillStyle='#fff';[-60,-20,25,65].forEach((px,i)=>{g.beginPath();g.ellipse(px,-92+(i%2)*14,9,5,.3,0,7);g.fill()});
 g.fillStyle='#4cc04c';g.beginPath();g.moveTo(-122,-48);for(let i=0;i<=8;i++)g.lineTo(-122+i*30.5,-48+(i%2?16:-2));g.lineTo(122,-30);g.lineTo(-122,-30);g.closePath();g.fill();g.stroke();
 g.fillStyle='#ffd400';g.beginPath();g.moveTo(-105,-30);g.lineTo(105,-30);g.lineTo(80,0);g.lineTo(40,-14);g.lineTo(0,0);g.lineTo(-40,-14);g.lineTo(-80,0);g.closePath();g.fill();g.stroke();
 g.fillStyle='#6b3a1d';g.beginPath();g.roundRect(-118,-8,236,44,22);g.fill();g.stroke();
 g.fillStyle='#e0a040';g.beginPath();g.roundRect(-112,38,224,44,20);g.fill();g.stroke();g.restore()}
function planeIcon(x,y,s,t=0){g.save();g.translate(x,y+Math.sin(t*3)*7);g.scale(s,s);g.rotate(-.22);stroke();
 g.strokeStyle='#fff';g.lineWidth=9;g.lineCap='round';for(let i=0;i<3;i++){const yy=-30+i*46,l=50+((t*240+i*60)%90);g.beginPath();g.moveTo(-150-l,yy);g.lineTo(-150,yy);g.stroke()}g.lineCap='butt';stroke();
 g.fillStyle='#e9eef7';g.beginPath();g.moveTo(-150,-20);g.lineTo(-170,-100);g.lineTo(-110,-100);g.lineTo(-60,-30);g.closePath();g.fill();g.stroke();
 g.beginPath();g.moveTo(-40,0);g.lineTo(60,-130);g.lineTo(110,-130);g.lineTo(60,10);g.closePath();g.fill();g.stroke();
 g.beginPath();g.ellipse(0,5,160,48,0,0,7);g.fill();g.stroke();
 g.fillStyle='#1a72bd';[-60,-20,20,60,100].forEach(px=>{g.beginPath();g.ellipse(px,-6,12,14,0,0,7);g.fill()});
 g.beginPath();g.moveTo(-40,10);g.lineTo(40,10);g.lineTo(10,80);g.lineTo(-30,80);g.closePath();g.fillStyle='#d9dfec';g.fill();g.stroke();g.restore()}
function fiveIcon(x,y,s,t=0){g.save();g.translate(x,y);g.scale(s,s);const sk=['#ffcf9e','#f3b98a','#c68642','#ffdfc4','#8d5524'],pos=[[-110,-30],[0,-30],[110,-30],[-55,75],[55,75]];
 pos.forEach((p,i)=>mini(p[0],p[1]+Math.sin(t*3+i)*5,50,sk[i]));
 heartIcon(0,-120,.35,t);g.restore()}
function facesIcon(x,y,s,t=0){g.save();g.translate(x,y);g.scale(s,s);const sk=['#ffcf9e','#f3b98a','#c68642','#ffdfc4','#8d5524','#e8b894'];
 for(let r=0;r<2;r++)for(let c=0;c<4;c++){const i=r*4+c,px=(c-1.5)*82,py=(r-.5)*92+Math.sin(t*3+i)*4;mini(px,py,36,sk[(i+Math.floor(t*2))%6])}
 g.restore();}
function skyIcon(x,y,s,t=0){g.save();g.translate(x,y);g.scale(s,s);stroke();
 g.strokeStyle='#fff';g.lineWidth=9;g.lineCap='round';for(let i=0;i<5;i++){const xx=-130+i*65,l=60+((t*300+i*70)%100);g.beginPath();g.moveTo(xx,-150+((t*40)%10));g.lineTo(xx,-150+l);g.stroke()}g.lineCap='butt';stroke();
 g.save();g.translate(0,Math.sin(t*4)*8);
 g.fillStyle='#e8212e';g.beginPath();g.roundRect(-34,-20,68,110,26);g.fill();g.stroke();
 g.beginPath();g.moveTo(-30,0);g.lineTo(-120,-40+Math.sin(t*9)*8);g.lineTo(-110,-10);g.lineTo(-28,40);g.closePath();g.fill();g.stroke();
 g.beginPath();g.moveTo(30,0);g.lineTo(120,-40-Math.sin(t*9)*8);g.lineTo(110,-10);g.lineTo(28,40);g.closePath();g.fill();g.stroke();
 g.fillStyle='#4a5a7a';g.beginPath();g.moveTo(-22,88);g.lineTo(-74,150);g.lineTo(-48,160);g.lineTo(-4,96);g.closePath();g.fill();g.stroke();
 g.beginPath();g.moveTo(22,88);g.lineTo(74,150);g.lineTo(48,160);g.lineTo(4,96);g.closePath();g.fill();g.stroke();
 mini(0,-72,50);g.restore();g.restore()}
function sharkIcon(x,y,s,t=0){g.save();g.translate(x,y);g.scale(s,s);stroke();
 g.fillStyle='#2e8bff';g.fillRect(-150,20,300,130);g.strokeRect(-150,20,300,130);
 const sx=Math.sin(t*1.6)*55;
 g.fillStyle='#8a97a8';g.beginPath();g.moveTo(-110+sx,80);g.quadraticCurveTo(-20+sx,30,90+sx,70);g.lineTo(150+sx,40);g.lineTo(130+sx,85);g.lineTo(155+sx,125);g.lineTo(90+sx,100);g.quadraticCurveTo(-20+sx,140,-110+sx,80);g.closePath();g.fill();g.stroke();
 g.beginPath();g.moveTo(-10+sx,52);g.lineTo(20+sx,-40);g.lineTo(52+sx,58);g.closePath();g.fill();g.stroke();
 g.fillStyle='#fff';g.beginPath();g.ellipse(-70+sx,92,28,10,.1,0,Math.PI);g.fill();g.fillStyle='#000';g.beginPath();g.arc(-66+sx,72,6,0,7);g.fill();
 g.strokeStyle='#cfd6df';g.lineWidth=11;for(let i=0;i<7;i++){g.beginPath();g.moveTo(-150+i*50,-20);g.lineTo(-150+i*50,150);g.stroke()}
 g.beginPath();g.moveTo(-150,-20);g.lineTo(150,-20);g.moveTo(-150,150);g.lineTo(150,150);g.stroke();
 stroke('#000',3);g.restore()}

function rocketIcon(x,y,s,t=0){g.save();g.translate(x,y);g.scale(s,s);stroke();
 g.fillStyle='#fff';for(let i=0;i<9;i++){const px=-150+i*38,py=-150+((i*67)%110);g.globalAlpha=.5+.5*Math.sin(t*4+i);g.beginPath();g.arc(px,py,5,0,7);g.fill()}g.globalAlpha=1;
 g.fillStyle='#c1440e';g.beginPath();g.arc(0,70,115,0,7);g.fill();g.stroke();
 g.fillStyle='#8f2f08';[[-45,40,18],[30,75,24],[-10,115,14],[60,30,12]].forEach(c=>{g.beginPath();g.arc(c[0],c[1],c[2],0,7);g.fill()});
 g.save();g.translate(Math.sin(t*3)*6-10,-40+Math.cos(t*3)*6);g.rotate(.5);
 g.fillStyle='#ffb400';g.beginPath();g.moveTo(-18,70);g.lineTo(0,70+60+Math.sin(t*20)*14);g.lineTo(18,70);g.closePath();g.fill();g.stroke();
 g.fillStyle='#fff';g.beginPath();g.roundRect(-30,-70,60,140,26);g.fill();g.stroke();
 g.fillStyle='#e8212e';g.beginPath();g.moveTo(-30,-44);g.quadraticCurveTo(0,-130,30,-44);g.closePath();g.fill();g.stroke();
 g.fillStyle='#4aa8ff';g.beginPath();g.arc(0,-14,15,0,7);g.fill();g.stroke();
 g.fillStyle='#e8212e';g.beginPath();g.moveTo(-30,40);g.lineTo(-58,84);g.lineTo(-30,70);g.closePath();g.fill();g.stroke();g.beginPath();g.moveTo(30,40);g.lineTo(58,84);g.lineTo(30,70);g.closePath();g.fill();g.stroke();
 g.restore();g.restore()}
function deepIcon(x,y,s,t=0){g.save();g.translate(x,y);g.scale(s,s);stroke();
 g.fillStyle='#0a2a66';g.beginPath();g.roundRect(-150,-130,300,300,26);g.fill();g.stroke();
 g.fillStyle='rgba(255,236,120,.28)';g.beginPath();g.moveTo(40+Math.sin(t*2)*6,10);g.lineTo(150,-30);g.lineTo(150,90);g.closePath();g.fill();
 g.save();g.translate(Math.sin(t*1.5)*22,Math.sin(t*3)*5);
 g.fillStyle='#ffd400';g.beginPath();g.ellipse(0,20,95,48,0,0,7);g.fill();g.stroke();
 g.fillRect(-14,-52,28,36);g.strokeRect(-14,-52,28,36);g.fillRect(-14,-52,46,10);g.strokeRect(-14,-52,46,10);
 g.fillStyle='#4aa8ff';[-40,0,40].forEach(px=>{g.beginPath();g.arc(px,18,13,0,7);g.fill();g.stroke()});
 g.fillStyle='#d4551a';g.beginPath();g.moveTo(-95,20);g.lineTo(-130,0+Math.sin(t*12)*8);g.lineTo(-130,44-Math.sin(t*12)*8);g.closePath();g.fill();g.stroke();g.restore();
 g.fillStyle='rgba(255,255,255,.7)';for(let i=0;i<6;i++){const px=-110+i*44,py=150-((t*60+i*47)%260);g.beginPath();g.arc(px,py,6+(i%3)*2,0,7);g.fill()}
 g.restore()}
function bubble(x,y,w,h,fill){g.fillStyle=fill;g.beginPath();g.roundRect(x,y,w,h,34);g.fill();g.stroke();g.beginPath();g.moveTo(x+w*.25,y+h-4);g.lineTo(x+w*.15,y+h+46);g.lineTo(x+w*.45,y+h-4);g.closePath();g.fill();g.stroke()}
function truthIcon(x,y,s,t=0){g.save();g.translate(x,y);g.scale(s,s);stroke();
 const sh=Math.sin(t*14)*3;bubble(-135+sh,-135,270,150,'#fff');
 g.fillStyle='#e8212e';g.font='150px "Luckiest Guy"';g.textAlign='center';g.textBaseline='middle';g.fillText('!',sh,-58);
 g.fillStyle='#000';g.font='46px "Luckiest Guy"';g.fillText('x5',100+sh,-70);
 mini(-30,95+Math.sin(t*3)*4,58);mini(70,105+Math.sin(t*3+1)*4,48,'#f3b98a');g.restore()}
function niceIcon(x,y,s,t=0){g.save();g.translate(x,y);g.scale(s,s);stroke();
 [[-70,-100,.9],[40,-60,1.1],[-20,40,1]].forEach((b,i)=>{const bob=Math.sin(t*3+i)*6;g.save();g.translate(b[0],b[1]+bob);g.scale(b[2],b[2]);bubble(-80,-50,160,100,'#fff');heartIcon(0,6,.28,t+i);g.restore()});
 mini(80,115,50);g.restore()}
function darkIcon(x,y,s,t=0){g.save();g.translate(x,y);g.scale(s,s);stroke();
 g.fillStyle='#05060a';g.beginPath();g.roundRect(-150,-130,300,300,26);g.fill();g.stroke();
 const bl=(Math.sin(t*1.7)>.93)?.1:1;g.fillStyle='#fff';[-52,52].forEach(px=>{g.beginPath();g.ellipse(px,10,26,30*bl,0,0,7);g.fill()});
 g.fillStyle='#05060a';[-52,52].forEach(px=>{g.beginPath();g.arc(px+Math.sin(t*1.3)*8,12,12,0,7);g.fill()});
 g.fillStyle='rgba(255,255,255,.08)';for(let i=0;i<8;i++){g.beginPath();g.arc(-120+i*34,-100+((i*37+t*20)%220),4,0,7);g.fill()}
 g.restore()}
function silentIcon(x,y,s,t=0){g.save();g.translate(x,y);g.scale(s,s);stroke();
 g.fillStyle='#e9eef7';g.beginPath();g.moveTo(-120,-40);g.lineTo(-60,-40);g.lineTo(0,-100);g.lineTo(0,100);g.lineTo(-60,40);g.lineTo(-120,40);g.closePath();g.fill();g.stroke();
 g.strokeStyle='#e8212e';g.lineWidth=22;g.lineCap='round';g.beginPath();g.moveTo(30,-60);g.lineTo(130,60);g.moveTo(130,-60);g.lineTo(30,60);g.stroke();g.lineCap='butt';
 g.strokeStyle='#fff';g.lineWidth=8;g.globalAlpha=.35+.25*Math.sin(t*3);g.beginPath();g.arc(0,0,150,-.8,.8);g.stroke();g.globalAlpha=1;g.restore()}
function chatIcon(x,y,s,t=0){g.save();g.translate(x,y);g.scale(s,s);stroke();
 g.fillStyle='#1b1f2a';g.beginPath();g.roundRect(-90,-150,180,300,30);g.fill();g.stroke();
 g.fillStyle='#fff';g.beginPath();g.roundRect(-76,-126,152,250,14);g.fill();
 [[-100,-1,'#e9eef7'],[-50,1,'#35a0ff'],[0,-1,'#e9eef7'],[50,1,'#35a0ff']].forEach((m,i)=>{const w=70+((i*23)%40),bx=m[1]<0?-66:66-w,off=Math.sin(t*3+i)*2;g.fillStyle=m[2];g.beginPath();g.roundRect(bx,m[0]-14+off,w,30,14);g.fill()});
 g.fillStyle='#e8212e';g.font='96px "Luckiest Guy"';g.textAlign='center';g.textBaseline='middle';g.lineWidth=8;g.strokeStyle='#000';g.strokeText('100',0,95);g.fillText('100',0,95);g.restore()}
function photoIcon(x,y,s,t=0){g.save();g.translate(x,y);g.scale(s,s);stroke();
 [[-18,-.18],[14,.12],[0,0]].forEach((p,i)=>{g.save();g.translate(p[0],Math.sin(t*2+i)*4);g.rotate(p[1]);g.fillStyle='#fff';g.beginPath();g.roundRect(-100,-110,200,230,10);g.fill();g.stroke();
  g.fillStyle=['#7ec8ff','#ffb36b','#9be08a'][i];g.fillRect(-84,-94,168,150);g.fillStyle='#ffd400';g.beginPath();g.arc(40,-50,22,0,7);g.fill();g.fillStyle='#3b8f3b';g.beginPath();g.moveTo(-84,56);g.lineTo(-30,-20);g.lineTo(20,40);g.lineTo(50,10);g.lineTo(84,56);g.closePath();g.fill();g.restore()});
 g.globalAlpha=.9;g.strokeStyle='#e8212e';g.lineWidth=22;g.lineCap='round';g.beginPath();g.moveTo(-60,-60);g.lineTo(60,70);g.moveTo(60,-60);g.lineTo(-60,70);g.stroke();g.lineCap='butt';g.globalAlpha=1;g.restore()}

function giveIcon(x,y,s,t=0){g.save();g.translate(x,y);g.scale(s,s);stroke();
 mini(-70,46+Math.sin(t*3)*5,64);mini(70,46+Math.sin(t*3+1)*5,64,'#f3b98a');mini(0,112+Math.sin(t*3+2)*4,38,'#ffdfc4');
 heartIcon(0,-86,.6,t);
 g.fillStyle='#c9a24a';g.beginPath();g.arc(-128,-92,44,0,7);g.fill();stroke();g.stroke();g.fillStyle='#fff';g.font='62px "Luckiest Guy"';g.textAlign='center';g.textBaseline='middle';g.fillText('$',-128,-88);g.restore()}
function badge(x,y,r,txt,col='#ffd400'){g.save();g.fillStyle=col;g.beginPath();g.arc(x,y,r,0,7);g.fill();stroke('#000',7);g.stroke();g.fillStyle='#000';g.font=`${r*1.05}px "Luckiest Guy"`;g.textAlign='center';g.textBaseline='middle';g.fillText(txt,x,y+4);g.restore()}
function oldIcon(x,y,s,t=0){g.save();g.translate(x,y);g.scale(s,s);stroke();
 g.fillStyle='#4a5a7a';g.beginPath();g.ellipse(0,118,92,46,0,Math.PI,0);g.fill();g.stroke();
 g.fillStyle='#d9dde6';g.beginPath();g.arc(0,-20,86,Math.PI,0);g.lineTo(80,10);g.lineTo(-80,10);g.closePath();g.fill();g.stroke();
 mini(0,-6,74);
 g.fillStyle='#d9dde6';g.beginPath();g.arc(0,-44,74,Math.PI*1.08,Math.PI*1.92);g.lineTo(0,-30);g.closePath();g.fill();
 g.strokeStyle='#000';g.lineWidth=5;[-26,26].forEach(px=>{g.beginPath();g.arc(px,-14,22,0,7);g.stroke()});g.beginPath();g.moveTo(-4,-14);g.lineTo(4,-14);g.stroke();
 g.lineWidth=4;g.beginPath();g.arc(0,-52,30,Math.PI*1.15,Math.PI*1.85);g.stroke();
 g.fillStyle='#f4f6fa';g.beginPath();g.ellipse(0,26,34,11,0,0,7);g.fill();g.lineWidth=4;g.stroke();
 g.strokeStyle='#7a4a22';g.lineWidth=14;g.lineCap='round';g.beginPath();g.moveTo(128,128);g.lineTo(128,30);g.arc(106,30,22,0,Math.PI,true);g.stroke();g.lineCap='butt';
 badge(-112,-104,46,'80');g.restore()}
function kidIcon(x,y,s,t=0){g.save();g.translate(x,y+Math.sin(t*3)*5);g.scale(s,s);stroke();
 g.fillStyle='#4a5a7a';g.beginPath();g.ellipse(0,126,78,38,0,Math.PI,0);g.fill();g.stroke();
 g.fillStyle='#e8212e';g.beginPath();g.roundRect(-96,80,40,70,14);g.roundRect(56,80,40,70,14);g.fill();g.stroke();
 mini(0,-4,80);
 g.fillStyle='#ffd400';g.beginPath();g.arc(0,-26,82,Math.PI,0);g.closePath();g.fill();g.stroke();
 g.beginPath();g.roundRect(18,-30,96,22,11);g.fill();g.stroke();
 g.fillStyle='#ff8a8a';[-46,46].forEach(px=>{g.beginPath();g.arc(px,22,12,0,7);g.fill()});
 badge(-114,-104,46,'10');g.restore()}
// ---------- ABSURD icons (WYR #12) ----------
function duckShape(x,y,s,t=0,col='#ffd400'){g.save();g.translate(x,y);g.scale(s,s);stroke();
 g.fillStyle=col;g.beginPath();g.moveTo(-120,0);g.lineTo(-180,-45+Math.sin(t*8)*6);g.lineTo(-140,34);g.closePath();g.fill();g.stroke();
 g.beginPath();g.ellipse(-10,30,135,95,0,0,7);g.fill();g.stroke();
 g.fillStyle='#f2b800';g.beginPath();g.ellipse(-40,42,72,46,-.3,0,7);g.fill();g.stroke();
 g.fillStyle=col;g.beginPath();g.arc(88,-70,62,0,7);g.fill();g.stroke();
 g.fillStyle='#ff8a00';g.beginPath();g.moveTo(138,-72);g.quadraticCurveTo(205,-84,198,-52);g.quadraticCurveTo(168,-36,132,-46);g.closePath();g.fill();g.stroke();
 g.fillStyle='#000';g.beginPath();g.arc(100,-90,9,0,7);g.fill();g.fillStyle='#fff';g.beginPath();g.arc(103,-93,3.5,0,7);g.fill();g.restore()}
function horse(x,y,s,col='#a0622d',ph=0,t=0){g.save();g.translate(x,y+Math.sin(t*6+ph)*3);g.scale(s,s);stroke('#000',6);g.fillStyle=col;
 [-36,-18,22,40].forEach(l=>{g.beginPath();g.roundRect(l-6,18,12,36,4);g.fill();g.stroke()});
 g.fillStyle='#3a2410';g.beginPath();g.moveTo(-52,-8);g.quadraticCurveTo(-86,10,-72,46);g.quadraticCurveTo(-58,16,-46,6);g.closePath();g.fill();g.stroke();
 g.fillStyle=col;g.beginPath();g.roundRect(-56,-22,112,50,24);g.fill();g.stroke();
 g.beginPath();g.moveTo(32,-14);g.lineTo(50,-60);g.lineTo(80,-68);g.lineTo(98,-34);g.lineTo(80,-24);g.lineTo(62,-34);g.lineTo(56,-8);g.closePath();g.fill();g.stroke();
 g.fillStyle='#3a2410';g.beginPath();g.moveTo(34,-20);g.lineTo(48,-62);g.lineTo(60,-60);g.lineTo(46,-14);g.closePath();g.fill();g.stroke();
 g.fillStyle=col;g.beginPath();g.moveTo(66,-62);g.lineTo(72,-84);g.lineTo(80,-64);g.closePath();g.fill();g.stroke();
 g.fillStyle='#000';g.beginPath();g.arc(76,-50,5,0,7);g.fill();g.restore()}
function duckIcon(x,y,s,t=0){g.save();g.translate(x,y+Math.sin(t*3)*6);g.scale(s,s);
 duckShape(-20,0,1.0,t);mini(190,95,34);g.restore()}
function horsesIcon(x,y,s,t=0){g.save();g.translate(x,y);g.scale(s,s);
 const cols=['#a0622d','#c68642','#7a4a22','#d9a066','#8d5524','#b5713a'];
 const P=[[-130,-95],[20,-110],[160,-95],[-215,5],[-70,15],[80,15],[215,5],[-140,115],[10,125],[150,115]];
 P.forEach((p,i)=>horse(p[0],p[1],.6,cols[i%6],i,t));
 duckShape(-250,140,.2,t);badge(-230,-120,56,'100');g.restore()}
function teethIcon(x,y,s,t=0){g.save();g.translate(x,y);g.scale(s,s);stroke();
 g.fillStyle='#e8212e';g.beginPath();g.ellipse(0,0,205,118,0,0,7);g.fill();g.stroke();
 g.fillStyle='#5a0a14';g.beginPath();g.ellipse(0,6,162,72,0,0,7);g.fill();
 g.fillStyle='#ff7a8a';g.beginPath();g.ellipse(0,52,64,22,0,0,7);g.fill();
 for(let i=0;i<6;i++){const px=-125+i*50,len=46+Math.sin(t*8+i*1.3)*9;g.fillStyle='#fff';stroke('#000',5);
  g.beginPath();g.roundRect(px-21,-62,42,len,14);g.fill();g.stroke();g.beginPath();g.roundRect(px-21,72-len,42,len,14);g.fill();g.stroke()}
 g.restore()}
function pizzaSlice(x,y,s,rot){g.save();g.translate(x,y);g.rotate(rot);g.scale(s,s);stroke('#000',6);
 g.fillStyle='#f6c85a';g.beginPath();g.moveTo(0,76);g.lineTo(-50,-46);g.quadraticCurveTo(0,-76,50,-46);g.closePath();g.fill();g.stroke();
 g.fillStyle='#e0953a';g.beginPath();g.moveTo(-50,-46);g.quadraticCurveTo(0,-76,50,-46);g.lineTo(46,-30);g.quadraticCurveTo(0,-58,-46,-30);g.closePath();g.fill();
 g.fillStyle='#c0392b';[[-14,-8,13],[16,2,12],[-2,36,11]].forEach(c=>{g.beginPath();g.arc(c[0],c[1],c[2],0,7);g.fill()});g.restore()}
function cloud(x,y,s){g.save();g.translate(x,y);g.scale(s,s);const C=[[-110,0,64],[-30,-34,84],[66,-14,74],[130,14,52]];
 g.fillStyle='#d9dfec';g.strokeStyle='#000';g.lineWidth=8;C.forEach(c=>{g.beginPath();g.arc(c[0],c[1],c[2],0,7);g.fill();g.stroke()});
 g.beginPath();g.roundRect(-140,0,300,66,33);g.fill();g.stroke();C.forEach(c=>{g.beginPath();g.arc(c[0],c[1],c[2]-3,0,7);g.fill()});g.fillRect(-120,6,262,56);g.restore()}
function pizzaRainIcon(x,y,s,t=0){g.save();g.translate(x,y);g.scale(s,s);
 for(let i=0;i<7;i++){const px=-190+i*63,py=-70+((t*190+i*83)%380);pizzaSlice(px,py,.5,Math.sin(t*3+i)*.6)}
 cloud(0,-170,1);g.restore()}
function gagRide(x,y,s,t=0){g.save();g.translate(x,y+Math.sin(t*10)*5);g.scale(s,s);
 g.strokeStyle='#fff';g.lineWidth=9;g.lineCap='round';for(let i=0;i<4;i++){const yy=-60+i*50,l=60+((t*300+i*80)%100);g.beginPath();g.moveTo(-240-l,yy);g.lineTo(-240,yy);g.stroke()}g.lineCap='butt';
 duckShape(0,20,.95,t);stroke();
 g.fillStyle='#2b3a55';g.beginPath();g.roundRect(-92,-108,52,68,12);g.fill();g.stroke();
 mini(-66,-134,28);
 g.fillStyle='#e8212e';g.beginPath();g.moveTo(-66,-104);g.lineTo(-58,-88);g.lineTo(-66,-66);g.lineTo(-74,-88);g.closePath();g.fill();
 g.fillStyle='#8a5a33';g.beginPath();g.roundRect(-42,-84,50,36,6);g.fill();g.stroke();g.beginPath();g.moveTo(-26,-84);g.lineTo(-26,-96);g.lineTo(-8,-96);g.lineTo(-8,-84);g.stroke();g.restore()}
function gagSink(x,y,s,t=0){g.save();g.translate(x,y);g.scale(s,s);stroke();
 g.fillStyle='#b8c2d1';g.beginPath();g.roundRect(-16,-190,32,80,8);g.fill();g.stroke();g.beginPath();g.roundRect(-16,-200,100,30,12);g.fill();g.stroke();
 g.fillStyle='#4aa8ff';const dy=((t*160)%90);g.beginPath();g.arc(72,-160+dy,9,0,7);g.fill();
 g.fillStyle='#f4f6fa';g.beginPath();g.moveTo(-210,-40);g.lineTo(210,-40);g.lineTo(165,95);g.quadraticCurveTo(0,140,-165,95);g.closePath();g.fill();g.stroke();
 const cols=['#a0622d','#c68642','#7a4a22','#d9a066','#8d5524'];
 [[-120,-46],[0,-62],[120,-46],[-55,-12],[65,-12]].forEach((p,i)=>horse(p[0],p[1],.72,cols[i%5],i,t));
 g.fillStyle='rgba(74,168,255,.8)';g.beginPath();g.moveTo(-190,22);g.lineTo(190,22);g.lineTo(165,95);g.quadraticCurveTo(0,140,-165,95);g.closePath();g.fill();g.stroke();
 g.fillStyle='#fff';g.beginPath();g.arc(-60,40,10,0,7);g.arc(40,60,13,0,7);g.arc(110,34,8,0,7);g.fill();g.restore()}
function gagBoing(x,y,s,t=0){g.save();g.translate(x,y);g.scale(s,s);
 teethIcon(0,95,.75,t);
 const k=Math.abs(Math.sin(t*4.5));g.strokeStyle='#fff';g.lineWidth=9;g.lineCap='round';g.beginPath();g.moveTo(10,-40);for(let i=0;i<5;i++)g.lineTo(i%2?30:-10,-40-k*(18+i*14)*.8);g.stroke();g.lineCap='butt';
 burgerIcon(10,-130-k*100,.5,0);
 g.save();g.translate(-215,-95);g.rotate(-.18);outlined('BOING!',0,0,92,YEL,'Luckiest Guy',16);g.restore();g.restore()}
function gagCheese(x,y,s,t=0){g.save();g.translate(x,y);g.scale(s,s);stroke();
 g.strokeStyle='#000';g.lineWidth=20;g.lineCap='round';g.beginPath();g.moveTo(0,-40);g.lineTo(0,120);g.arc(-30,120,30,0,Math.PI);g.stroke();
 g.strokeStyle='#8a5a33';g.lineWidth=9;g.beginPath();g.moveTo(0,-40);g.lineTo(0,120);g.arc(-30,120,30,0,Math.PI);g.stroke();g.lineCap='butt';stroke();
 g.fillStyle='#e8212e';g.beginPath();g.moveTo(-200,-40);g.quadraticCurveTo(-190,-200,0,-215);g.quadraticCurveTo(190,-200,200,-40);
 for(let i=0;i<4;i++){const x1=200-i*100,x2=x1-100;g.quadraticCurveTo((x1+x2)/2,-4,x2,-40)}g.closePath();g.fill();g.stroke();
 g.fillStyle='#ffd400';g.beginPath();g.moveTo(-176,-90);g.quadraticCurveTo(-170,-176,0,-190);g.quadraticCurveTo(170,-176,176,-90);g.closePath();g.fill();g.stroke();
 [-140,-70,0,70,140].forEach((px,i)=>{const len=70+Math.sin(t*3+i*1.7)*22+(i%2)*30;g.beginPath();g.roundRect(px-17,-110,34,len,17);g.fill();g.stroke()});
 g.fillStyle='#e0b000';[[-60,-150,12],[50,-140,15],[110,-120,9]].forEach(c=>{g.beginPath();g.arc(c[0],c[1],c[2],0,7);g.fill()});
 pizzaSlice(150,-215+Math.sin(t*4)*10,.5,.5);mini(80,150,36);g.fillStyle='#ffd400';g.beginPath();g.ellipse(80,126,34,12,0,0,7);g.fill();g.restore()}
// ---------- rounds ----------
const R=[
 {n:1,qs:0,q:'hook',w:'r1w',
  A:{sc:1.12,icon:duckIcon,label:'ONE GIANT DUCK',sub:'AS BIG AS A HORSE',gag:gagRide,cap:'COMMUTE ON A DUCK',at:0,gs:1.35},
  B:{sc:1.0,icon:horsesIcon,label:'100 TINY HORSES',sub:'EACH ONE DUCK-SIZED',gag:gagSink,cap:'PONIES IN YOUR SINK',at:6,gs:1.2}},
 {n:2,qs:T.br.start-.05,q:'br',w:'r2w',
  A:{sc:1.15,icon:teethIcon,label:'RUBBER TEETH',sub:'FOR LIFE',gag:gagBoing,cap:'EVERY BITE GOES BOING',at:0,gs:1.3},
  B:{sc:1.0,icon:pizzaRainIcon,label:'PIZZA RAIN',sub:'EVERY SINGLE DAY',gag:gagCheese,cap:'EXTRA CHEESE UMBRELLA',at:4,gs:1.25}}];
R.forEach(r=>{r.ws=T[r.w].start});R[0].we=R[1].qs;R[1].we=PU-.05;
const roundAt=t=>t<R[1].qs?R[0]:R[1];
// ---------- subtitles from real word times ----------
const KEY=/^(duck|horses|ponies|giant|hundred|tiny|round|dumber|wait|commute|herd|sink|rubber|teeth|pizza|rain|boing|umbrella|cheese|pick|comment|side|really|tell|comments)$/i;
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
function hud(t,r){g.save();g.fillStyle='rgba(0,0,0,.72)';g.beginPath();g.roundRect(28,38,236,84,42);g.fill();g.strokeStyle=YEL;g.lineWidth=5;g.stroke();g.restore();outlined('WYR #12',146,82,56,YEL,'Lilita One',8);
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
 const rows=[[360,0,'ROUND 1','ONE GIANT DUCK','100 TINY HORSES'],[700,W('pun',3).s-PU+.05,'ROUND 2','RUBBER TEETH','PIZZA RAIN']];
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
