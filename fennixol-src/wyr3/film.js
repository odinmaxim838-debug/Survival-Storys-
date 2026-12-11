// WYR #1 : $3,000,000 now OR $1 every second for a year (31,536,000)
const cv=document.getElementById('c'),g=cv.getContext('2d');
const cl=(x,a=0,b=1)=>Math.max(a,Math.min(b,x)),mix=(a,b,k)=>a+(b-a)*k,sm=k=>{k=cl(k);return k*k*(3-2*k)},out=k=>1-Math.pow(1-cl(k),3);
const back=k=>{k=cl(k);const c=1.9;return 1+(c+1)*Math.pow(k-1,3)+c*Math.pow(k-1,2)};
const RED='#d40f1a',BLUE='#1a72bd',YEL='#ffd400',GRN='#35ff7a',BG='#0b0e14';
const T={};TIMING.lines.forEach(l=>T[l.id]=l);const TOTAL=TIMING.total;window.TOTAL=TOTAL;
const WIN=T.win.start,D35=T.day35.start,YR=T.year.start,PU=T.punch.start,OUT=T.punch.end+.35;
const A_MONEY=3000000,B_MONEY=31536000,PER_DAY=86400;
const fmt=n=>'$'+Math.round(n).toLocaleString('en-US');
function outlined(s,x,y,size,fill,font='Lilita One',lw=14,al='center'){g.save();g.font=`${size}px "${font}"`;g.textAlign=al;g.textBaseline='middle';g.lineJoin='round';g.lineWidth=lw;g.strokeStyle='#000';g.strokeText(s,x,y);g.fillStyle=fill;g.fillText(s,x,y);g.restore()}
function pop(t0,t,d=.28){t0-=.3;return t<t0?0:back((t-t0)/d)}
function scaled(k,x,y,fn){if(k<=0)return;g.save();g.translate(x,y);g.scale(k,k);fn();g.restore()}
// ---- subtitles (word-synced by character weight, groups of 2-3 words)
const KEY=/^(million|thousand|day|days|year|dollars?|a|b|\d.*)$/i;
const SUBS=[];
['win','day35','year','punch'].forEach(id=>{const l=T[id];const w=l.text.replace(/[!?,.]/g,'').split(/\s+/);const wt=w.map(x=>x.length+2),sum=wt.reduce((a,b)=>a+b,0);let c=l.start;const ws=w.map((x,i)=>{const d=(l.end-l.start)*wt[i]/sum;const o={w:x,s:c,e:c+d};c+=d;return o});
 let grp=[];const flush=()=>{if(grp.length){SUBS.push({words:grp.map(x=>x.w),s:grp[0].s,e:grp[grp.length-1].e,ln:id});grp=[]}};
 ws.forEach(o=>{grp.push(o);const ch=grp.map(x=>x.w).join(' ').length;if(grp.length>=3||ch>=14)flush()});flush()});
function subtitle(t,y){let cur=null;for(const s of SUBS){if(t>=s.s-.02)cur=s}if(!cur||t>cur.e+.35)return;
 const u=t-cur.s,k=back(u/.14);const words=cur.words.map(x=>x.toUpperCase());let ki=words.findIndex(x=>KEY.test(x));if(ki<0)ki=words.reduce((b,x,i)=>x.length>words[b].length?i:b,0);
 g.save();g.translate(540,y);g.scale(k,k);g.font='96px "Lilita One"';const widths=words.map(x=>g.measureText(x+' ').width),tot=widths.reduce((a,b)=>a+b,0);let x=-tot/2;
 words.forEach((w,i)=>{outlined(w,x+widths[i]/2,0,96,i===ki?YEL:'#fff','Lilita One',16);x+=widths[i]});g.restore()}
// ---- icons
function bills(cx,cy,s,t){g.save();g.translate(cx,cy);g.scale(s,s);for(let i=2;i>=0;i--){g.save();g.translate(i*14-14,-i*22);g.rotate((i-1)*.07);g.fillStyle=i===0?'#2ecc5c':'#23a548';g.strokeStyle='#0b3d1c';g.lineWidth=5;g.beginPath();g.roundRect(-150,-75,300,150,16);g.fill();g.stroke();if(i===0){g.fillStyle='#0b3d1c';g.beginPath();g.arc(0,0,48,0,7);g.fill();g.font='72px "Luckiest Guy"';g.fillStyle='#fff';g.textAlign='center';g.textBaseline='middle';g.fillText('$',0,5)}g.restore()}g.restore()}
function clock(cx,cy,r,t){g.save();g.translate(cx,cy);g.fillStyle='#fff';g.strokeStyle='#000';g.lineWidth=10;g.beginPath();g.arc(0,0,r,0,7);g.fill();g.stroke();g.strokeStyle='#222';g.lineWidth=6;for(let i=0;i<12;i++){g.save();g.rotate(i*Math.PI/6);g.beginPath();g.moveTo(0,-r+8);g.lineTo(0,-r+22);g.stroke();g.restore()}
 g.rotate(t*2*Math.PI);g.strokeStyle=RED;g.lineWidth=8;g.beginPath();g.moveTo(0,16);g.lineTo(0,-r+20);g.stroke();g.fillStyle='#000';g.beginPath();g.arc(0,0,10,0,7);g.fill();g.restore()}
// ---- HUD: badge + countdown
function hud(t){g.save();g.fillStyle='rgba(0,0,0,.72)';g.beginPath();g.roundRect(28,38,236,84,42);g.fill();g.strokeStyle=YEL;g.lineWidth=5;g.stroke();g.restore();outlined('WYR #1',146,82,56,YEL,'Lilita One',8);
 if(t<WIN){const rem=Math.max(0,WIN-t);g.save();g.fillStyle='rgba(0,0,0,.72)';g.beginPath();g.roundRect(560,38,492,84,42);g.fill();g.strokeStyle=rem<2?'#ff3b3b':'#fff';g.lineWidth=5;g.stroke();g.restore();
  outlined('REVEAL IN '+rem.toFixed(1),806,82,52,rem<2?'#ff5a5a':'#fff','Lilita One',8)}}
// ---- scene 1: split screen with hook + CTA
function sceneHook(t){const z=1+.012*t;g.save();g.translate(540,960);g.scale(z,z);g.translate(-540,-960);
 g.fillStyle=RED;g.fillRect(-40,-40,1160,990);g.fillStyle='#000';g.fillRect(-40,950,1160,22);g.fillStyle=BLUE;g.fillRect(-40,972,1160,1000);
 // A
 const ka=pop(0,t),sa=t>.05&&t<2.3?1+.035*Math.sin((t)*10):1;
 scaled(ka*sa,540,360,()=>{outlined('$3,000,000',0,0,176,YEL,'Luckiest Guy',20)});
 scaled(pop(.06,t),540,520,()=>outlined('RIGHT NOW',0,0,100,'#fff'));
 scaled(pop(.1,t),100,215,()=>{g.fillStyle='#000';g.beginPath();g.arc(0,0,68,0,7);g.fill();g.font='96px "Luckiest Guy"';g.fillStyle='#fff';g.textAlign='center';g.textBaseline='middle';g.fillText('A',0,6)});
 if(t>.15)bills(540,745+Math.sin(t*3)*10,.95,t);
 // B
 const kb=pop(.12,t),sb=t>2.3&&t<4.4?1+.035*Math.sin((t)*10):1;
 scaled(kb*sb,540,1245,()=>{outlined('$1',0,0,190,YEL,'Luckiest Guy',20)});
 scaled(pop(.18,t),540,1395,()=>outlined('EVERY SECOND',0,0,100,'#fff'));
 scaled(pop(.22,t),540,1500,()=>outlined('FOR A YEAR',0,0,84,'#fff'));
 scaled(pop(.2,t),100,1095,()=>{g.fillStyle='#000';g.beginPath();g.arc(0,0,68,0,7);g.fill();g.font='96px "Luckiest Guy"';g.fillStyle='#fff';g.textAlign='center';g.textBaseline='middle';g.fillText('B',0,6)});
 clock(540,1700,95,t);
 // +$1 popups every second
 for(let i=0;i<3;i++){const ph=((t*1+i/3)%1);g.save();g.globalAlpha=1-ph;outlined('+$1',830+Math.sin(i*2)*90,1700-ph*170,70,GRN,'Luckiest Guy',10);g.restore()}
 // OR circle
 g.save();g.translate(540,960);const p=1+.03*Math.sin(t*8);g.scale(p,p);g.fillStyle='#000';g.beginPath();g.arc(0,0,104,0,7);g.fill();g.font='110px "Lilita One"';g.textAlign='center';g.textBaseline='middle';g.fillStyle='#fff';g.fillText('OR',0,8);g.restore();
 g.restore();
 // CTA banner (once, big)
 if(t>=T.cta.start-.05){const u=t-T.cta.start;g.save();g.fillStyle='rgba(0,0,0,.82)';g.fillRect(0,780,1080,360);g.restore();
  const k=back(u/.25);scaled(k,540,905,()=>outlined('COMMENT',0,0,150,'#fff','Luckiest Guy',18));
  scaled(back((u-.1)/.25),540,1040,()=>{g.font='170px "Luckiest Guy"';const w1=g.measureText('A ').width,w2=g.measureText('OR ').width,w3=g.measureText('B').width,tot=w1+w2+w3;let x=-tot/2;outlined('A',x+w1/2-30,0,170,'#ff4b55','Luckiest Guy',18);outlined('OR',x+w1+w2/2,0,120,'#fff','Luckiest Guy',16);outlined('B',x+w1+w2+w3/2+30,0,170,'#4aa8ff','Luckiest Guy',18)})}}
// ---- scene 2: numbers reveal
function money(t){ // returns {day (float), money}
 if(t<WIN)return{day:0,m:0};
 const a=cl((t-WIN)/2.5);if(t<D35)return{day:Math.min(1,sm(a)),m:PER_DAY*sm(a)};
 if(t<YR){const k=cl((t-D35)/2.1);const d=1+34*k;return{day:d,m:PER_DAY*d}}
 const k=out(cl((t-YR)/3.3));const d=35+330*k;return{day:d,m:PER_DAY*d}}
function split(){g.fillStyle=RED;g.fillRect(0,0,1080,950);g.fillStyle='#000';g.fillRect(0,950,1080,22);g.fillStyle=BLUE;g.fillRect(0,972,1080,948)}
function orc(t){g.save();g.translate(540,960);const p=1+.03*Math.sin(t*8);g.scale(p,p);g.fillStyle='#000';g.beginPath();g.arc(0,0,104,0,7);g.fill();g.font='110px "Lilita One"';g.textAlign='center';g.textBaseline='middle';g.fillStyle='#fff';g.fillText('OR',0,8);g.restore()}
function tag(x,y,l,k){scaled(k,x,y,()=>{g.fillStyle='#000';g.beginPath();g.arc(0,0,68,0,7);g.fill();g.font='96px "Luckiest Guy"';g.fillStyle='#fff';g.textAlign='center';g.textBaseline='middle';g.fillText(l,0,6)})}
function sceneReveal(t){split();
 const s=money(t),u=t-WIN,fin=t-(YR+3.3);const bx=100,bw=880;const ia=back(u/.35);
 // A (top, red)
 tag(100,215,'A',ia);scaled(ia,540,330,()=>outlined('$3,000,000',0,0,160,YEL,'Luckiest Guy',20));
 scaled(ia,540,480,()=>outlined('RIGHT NOW',0,0,84,'#fff'));
 // B (bottom, blue)
 tag(100,1095,'B',ia);
 const done=t>=YR+3.2;const shake=fin>0&&fin<.35?10*(1-fin/.35):0;
 g.save();g.translate(Math.sin(t*90)*shake,Math.sin(t*70)*shake);outlined(fmt(s.m),540,1250,Math.abs(s.m)>9.9e6?156:176,done?GRN:'#fff','Luckiest Guy',20);g.restore();
 const first=t<WIN+2.5;outlined(first?'1 DAY = 86,400 SECONDS':'DAY '+Math.max(1,Math.floor(s.day))+' / 365',540,1410,first?70:84,first?YEL:'#fff');
 // bar: A marker slice inside B bar
 const aw=bw*A_MONEY/B_MONEY,bwNow=bw*cl(s.m/B_MONEY),yb=1500,bh=90;
 g.fillStyle='rgba(0,0,0,.4)';g.fillRect(bx,yb,bw,bh);g.fillStyle='#fff';g.fillRect(bx,yb,Math.max(0,bwNow),bh);
 g.save();g.setLineDash([12,8]);g.strokeStyle='#ff4b55';g.lineWidth=8;g.beginPath();g.moveTo(bx+aw,yb-22);g.lineTo(bx+aw,yb+bh+22);g.stroke();g.restore();
 outlined('A',bx+aw,yb+bh+52,48,'#ff7a82','Lilita One',8);
 const cross=D35+2.1;if(t>=cross){const c=t-cross;scaled(back(c/.25),540,1690,()=>{g.fillStyle=GRN;g.beginPath();g.roundRect(-210,-52,420,104,30);g.fill();outlined('B BEATS A!',0,0,76,'#0b0e14','Luckiest Guy',0)});
  if(c<.4){g.fillStyle=`rgba(53,255,122,${.25*(1-c/.4)})`;g.fillRect(0,0,1080,1920)}}
 orc(t);
 const st=t-(YR+3.45);
 if(st>0&&t<PU)scaled(back(st/.25),540,700,()=>{g.rotate(-.04);outlined('B WINS BY',0,-60,84,'#fff');outlined('$28,536,000',0,50,130,YEL,'Luckiest Guy',18)});
 else if(t<PU)subtitle(t,700);
 if(t>=PU-.05){const p=t-PU;const a=sm(p/.15);g.globalAlpha=a;split();
  tag(100,215,'A',1);
  scaled(back(p/.3),540,330,()=>outlined('OPTION A =',0,0,120,'#fff','Luckiest Guy',18));
  scaled(back((p-.25)/.3),540,560,()=>outlined('35 DAYS',0,0,220,YEL,'Luckiest Guy',24));
  scaled(back((p-.5)/.3),540,1240,()=>outlined('of B',0,0,170,'#fff','Luckiest Guy',18));
  const bb=sm((p-.6)/.5);g.fillStyle='rgba(0,0,0,.4)';g.fillRect(bx,1400,bw,100);g.fillStyle='#fff';g.fillRect(bx,1400,bw*bb,100);
  g.fillStyle='#ff2b36';g.fillRect(bx,1400,aw*bb,100);if(p>.7)outlined('365 DAYS',bx+bw,1550,56,'#fff','Lilita One',8,'right');
  orc(t);g.globalAlpha=1}}
function outro(t){const p=t-OUT;g.fillStyle='#000';g.fillRect(0,0,1080,1920);const fade=sm(p/.15);g.globalAlpha=fade;
 scaled(back(p/.3),540,820,()=>outlined('@fennixol',0,0,170,'#fff','Luckiest Guy',20));
 scaled(back((p-.12)/.3),540,1010,()=>outlined('FOLLOW FOR MORE',0,0,86,YEL));
 scaled(back((p-.2)/.3),540,1110,()=>outlined('WOULD YOU RATHER',0,0,86,'#fff'));g.globalAlpha=1}
window.renderFrame=function(t){g.setTransform(1,0,0,1,0,0);g.globalAlpha=1;g.fillStyle='#000';g.fillRect(0,0,1080,1920);
 if(t<WIN){sceneHook(t);const w=WIN-t;if(w<.0)0}else{sceneReveal(t)}
 if(t>=OUT){outro(t)}else{hud(t)}
 if(t>=WIN&&t<WIN+.18){g.fillStyle=`rgba(255,255,255,${.7*(1-(t-WIN)/.18)})`;g.fillRect(0,0,1080,1920)}};
Promise.all([document.fonts.load('84px "Lilita One"'),document.fonts.load('128px "Luckiest Guy"')]).then(()=>window.ready=true);
