// WYR #2 : $1M / $10M / $1B now OR a penny that doubles every day (30 / 35 / 40 days)
const cv=document.getElementById('c'),g=cv.getContext('2d');
const cl=(x,a=0,b=1)=>Math.max(a,Math.min(b,x)),mix=(a,b,k)=>a+(b-a)*k,sm=k=>{k=cl(k);return k*k*(3-2*k)},out=k=>1-Math.pow(1-cl(k),3);
const back=k=>{k=cl(k);const c=1.9;return 1+(c+1)*Math.pow(k-1,3)+c*Math.pow(k-1,2)};
const RED='#d40f1a',BLUE='#1a72bd',YEL='#ffd400',GRN='#35ff7a',BG='#0b0e14';
const T={};TIMING.lines.forEach(l=>T[l.id]=l);const TOTAL=TIMING.total;window.TOTAL=TOTAL;
const PU=T.pun.start,OUT=T.pun.end+.8;
const fmt=n=>'$'+Math.floor(n).toLocaleString('en-US');
// rounds: A money, penny days N, crossing day C, q/w/x line ids, seconds after w.start until the spoken total is reached
const R=[{n:1,A:1e6,al:'$1,000,000',as:176,N:30,C:27,q:'hook',w:'r1w',x:'r1x',reach:3.68,bt:1.5,qs:0},
 {n:2,A:1e7,al:'$10,000,000',as:150,N:35,C:30,q:'r2q',w:'r2w',x:'r2x',reach:3.6,bt:1.58,qs:T.r2q.start-.05},
 {n:3,A:1e9,al:'$1 BILLION',as:150,N:40,C:37,q:'r3q',w:'r3w',x:'r3x',reach:2.0,bt:1.42,qs:T.r3q.start-.05}];
R.forEach((r,i)=>{r.ws=T[r.w].start;r.we=i<2?R[i+1]?.qs:PU-.05});R[0].we=R[1].qs;R[1].we=R[2].qs;R[2].we=PU-.05;
const total=(r,d)=>(Math.pow(2,d)-1)/100; // dollars after d days of doubling pennies (day1 = 1 cent)
function outlined(s,x,y,size,fill,font='Lilita One',lw=14,al='center'){g.save();g.font=`${size}px "${font}"`;g.textAlign=al;g.textBaseline='middle';g.lineJoin='round';g.lineWidth=lw;g.strokeStyle='#000';g.strokeText(s,x,y);g.fillStyle=fill;g.fillText(s,x,y);g.restore()}
function fit(s,max,font,w){g.font=`${max}px "${font}"`;const m=g.measureText(s).width;return Math.min(max,max*w/m)}
function pop(t0,t,d=.28){t0-=.3;return t<t0?0:back((t-t0)/d)}
function scaled(k,x,y,fn){if(k<=0)return;g.save();g.translate(x,y);g.scale(k,k);fn();g.restore()}
// ---- subtitles from real word times, groups of 2-3 words, hidden tags never shown
const KEY=/^(million|billion|thousand|twenty-four|twenty-seven|thirty|thirty-five|thirty-seven|forty|ten|day|days|penny|doubles|doubling|dollars|beats|passes|b|round|extra|forty-three|eleven|almost)$/i;
const SUBS=[];
TIMING.lines.forEach(l=>{let grp=[];const flush=()=>{if(grp.length){SUBS.push({words:grp.map(x=>x.w.replace(/[!?,.]/g,'')),s:grp[0].s,e:grp[grp.length-1].e});grp=[]}};
 l.words.forEach(o=>{grp.push(o);const ch=grp.map(x=>x.w).join(' ').length;if(grp.length>=3||ch>=15)flush()});flush()});
function subtitle(t,y){let cur=null;for(const s of SUBS){if(t>=s.s-.02)cur=s}if(!cur||t>cur.e+.3)return;
 const u=t-cur.s,k=back(u/.14);const words=cur.words.map(x=>x.toUpperCase());let ki=words.findIndex(x=>KEY.test(x));if(ki<0)ki=words.reduce((b,x,i)=>x.length>words[b].length?i:b,0);
 g.save();g.translate(540,y);g.scale(k,k);g.font='96px "Lilita One"';let widths=words.map(x=>g.measureText(x+' ').width),tot=widths.reduce((a,b)=>a+b,0);let sc=Math.min(1,980/tot);g.scale(sc,sc);let x=-tot/2;
 words.forEach((w,i)=>{outlined(w,x+widths[i]/2,0,96,i===ki?YEL:'#fff','Lilita One',16);x+=widths[i]});g.restore()}
// ---- icons
function penny(cx,cy,r,spin){g.save();g.translate(cx,cy);g.scale(Math.cos(spin)*.18+.82,1);g.fillStyle='#c46a2b';g.strokeStyle='#4a2108';g.lineWidth=8;g.beginPath();g.arc(0,0,r,0,7);g.fill();g.stroke();g.strokeStyle='#e8a066';g.lineWidth=5;g.beginPath();g.arc(0,0,r-14,0,7);g.stroke();g.restore();outlined('1¢',cx,cy+4,r*.9,'#fff','Luckiest Guy',8)}
function bills(cx,cy,s){g.save();g.translate(cx,cy);g.scale(s,s);for(let i=2;i>=0;i--){g.save();g.translate(i*14-14,-i*22);g.rotate((i-1)*.07);g.fillStyle=i===0?'#2ecc5c':'#23a548';g.strokeStyle='#0b3d1c';g.lineWidth=5;g.beginPath();g.roundRect(-150,-75,300,150,16);g.fill();g.stroke();if(i===0){g.fillStyle='#0b3d1c';g.beginPath();g.arc(0,0,48,0,7);g.fill();g.font='72px "Luckiest Guy"';g.fillStyle='#fff';g.textAlign='center';g.textBaseline='middle';g.fillText('$',0,5)}g.restore()}g.restore()}
function tag(x,y,l,k=1){scaled(k,x,y,()=>{g.fillStyle='#000';g.beginPath();g.arc(0,0,68,0,7);g.fill();g.font='96px "Luckiest Guy"';g.fillStyle='#fff';g.textAlign='center';g.textBaseline='middle';g.fillText(l,0,6)})}
function split(){g.fillStyle=RED;g.fillRect(0,0,1080,950);g.fillStyle='#000';g.fillRect(0,950,1080,22);g.fillStyle=BLUE;g.fillRect(0,972,1080,948)}
function orc(t,rem){g.save();g.translate(540,960);const p=1+.03*Math.sin(t*8);g.scale(p,p);g.fillStyle='#000';g.beginPath();g.arc(0,0,104,0,7);g.fill();g.textAlign='center';g.textBaseline='middle';
 if(rem!==undefined&&rem<=3&&rem>0){const n=Math.ceil(rem),f=1-(rem-(n-1));g.font='130px "Luckiest Guy"';g.fillStyle=YEL;g.save();g.scale(1+.25*(1-f),1+.25*(1-f));g.fillText(String(n),0,8);g.restore()}else{g.font='110px "Lilita One"';g.fillStyle='#fff';g.fillText('OR',0,8)}g.restore()}
// ---- HUD
function hud(t,r){g.save();g.fillStyle='rgba(0,0,0,.72)';g.beginPath();g.roundRect(28,38,236,84,42);g.fill();g.strokeStyle=YEL;g.lineWidth=5;g.stroke();g.restore();outlined('WYR #2',146,82,56,YEL,'Lilita One',8);
 if(r&&t>=r.qs&&t<r.ws){const rem=Math.max(0,r.ws-t);g.save();g.fillStyle='rgba(0,0,0,.72)';g.beginPath();g.roundRect(560,38,492,84,42);g.fill();g.strokeStyle=rem<2?'#ff3b3b':'#fff';g.lineWidth=5;g.stroke();g.restore();
  outlined('REVEAL IN '+rem.toFixed(1),806,82,52,rem<2?'#ff5a5a':'#fff','Lilita One',8)}
 if(r){g.save();g.fillStyle='rgba(0,0,0,.72)';g.beginPath();g.roundRect(816,136,236,64,32);g.fill();g.restore();outlined('ROUND '+r.n+'/3',934,168,40,'#fff','Lilita One',6)}}
// ---- question scene
function sceneQ(t,r){const u=t-r.qs;const z=1+.012*u;g.save();g.translate(540,960);g.scale(z,z);g.translate(-540,-960);
 split();
 const pulse=(a,b)=>t>a&&t<b?1+.035*Math.sin(t*10):1;const qd=T[r.q];const mid=mix(qd.start,qd.end,.5);
 scaled(pop(r.qs,t)*(r.n===1?pulse(.05,2.3):1),540,340,()=>outlined(r.al,0,0,fit(r.al,r.as,'Luckiest Guy',960),YEL,'Luckiest Guy',20));
 scaled(pop(r.qs+.06,t),540,500,()=>outlined('RIGHT NOW',0,0,100,'#fff'));
 tag(100,215,'A',pop(r.qs+.1,t));
 // B: penny that doubles
 scaled(pop(r.qs+.12,t),540,1215,()=>{penny(-300,0,92,t*5);outlined('DOUBLES',140,-40,112,YEL,'Luckiest Guy',18);outlined('EVERY DAY',140,70,92,'#fff','Luckiest Guy',16)});
 scaled(pop(r.qs+.2,t),540,1415,()=>outlined('FOR '+r.N+' DAYS',0,0,128,'#fff','Luckiest Guy',18));
 tag(100,1095,'B',pop(r.qs+.2,t));
 // doubling chips loop 1c,2c,4c...
 const cy=1650,ch=['1¢','2¢','4¢','8¢','16¢','32¢'];const ph=((t-r.qs)*2.2)%9;
 ch.forEach((c,i)=>{const k=back(ph-i);if(ph-i<0||ph>8)return;const x=95+i*148;scaled(k,x+60,cy,()=>{g.fillStyle='rgba(0,0,0,.55)';g.beginPath();g.roundRect(-62,-46,124,92,24);g.fill();g.strokeStyle='#c46a2b';g.lineWidth=5;g.stroke();outlined(c,0,3,56,'#ffcf9a','Luckiest Guy',8)});if(i>0&&ph-i>0)outlined('×2',x-12,cy-62,34,GRN,'Luckiest Guy',6)});
 outlined('…',1015,cy,70,'#fff','Luckiest Guy',8);
 g.restore();
 // CTA banner once in round 1
 if(r.n===1&&t>=T.cta.start-.05&&t<T.cta.end+.9){const uu=t-T.cta.start;g.save();g.fillStyle='rgba(0,0,0,.82)';g.fillRect(0,790,1080,350);g.restore();
  scaled(back(uu/.25),540,905,()=>outlined('COMMENT',0,0,150,'#fff','Luckiest Guy',18));
  scaled(back((uu-.1)/.25),540,1040,()=>{g.font='170px "Luckiest Guy"';const w1=g.measureText('A ').width,w2=g.measureText('OR ').width,w3=g.measureText('B').width,tot=w1+w2+w3;let x=-tot/2;outlined('A',x+w1/2-30,0,170,'#ff4b55','Luckiest Guy',18);outlined('OR',x+w1+w2/2,0,120,'#fff','Luckiest Guy',16);outlined('B',x+w1+w2+w3/2+30,0,170,'#4aa8ff','Luckiest Guy',18)})}
 else subtitle(t,730);
 if(!(r.n===1&&t>=T.cta.start-.05&&t<T.cta.end+.9))orc(t,r.ws-t);
 if(r.n>1&&u<1.1){const k=back(u/.22);g.save();g.globalAlpha=1-sm((u-.8)/.3);scaled(k,540,960,()=>{g.rotate(-.05);g.fillStyle='rgba(0,0,0,.8)';g.fillRect(-540,-120,1080,240);outlined('ROUND '+r.n,0,0,190,YEL,'Luckiest Guy',22)});g.restore()}}
// ---- reveal scene
function sceneReveal(t,r){split();const u=t-r.ws;const d=1+(r.N-1)*cl(u/r.reach);const m=total(r,d);const fin=u>=r.reach;
 const ia=back(u/.35);const bx=100,bw=880;
 tag(100,215,'A',1);outlined(r.al,540,330,fit(r.al,r.as,'Luckiest Guy',860),YEL,'Luckiest Guy',20);outlined('RIGHT NOW',540,480,84,'#fff');
 tag(100,1095,'B',1);
 const shake=fin&&u-r.reach<.35?10*(1-(u-r.reach)/.35):0;
 g.save();g.translate(Math.sin(t*90)*shake,Math.sin(t*70)*shake);const ms=fmt(m);outlined(ms,540,1245,fit(ms,176,'Luckiest Guy',960),fin?GRN:'#fff','Luckiest Guy',20);g.restore();
 outlined('DAY '+Math.floor(d)+' / '+r.N,540,1400,84,'#fff');
 const aw=bw*r.A/total(r,r.N),bh=90,yb=1480;
 g.fillStyle='rgba(0,0,0,.4)';g.fillRect(bx,yb,bw,bh);g.fillStyle='#fff';g.fillRect(bx,yb,bw*cl(m/total(r,r.N)),bh);
 g.save();g.setLineDash([12,8]);g.strokeStyle='#ff4b55';g.lineWidth=8;g.beginPath();g.moveTo(bx+aw,yb-22);g.lineTo(bx+aw,yb+bh+22);g.stroke();g.restore();
 outlined('A',bx+aw,yb+bh+50,48,'#ff7a82','Lilita One',8);
 // crossing banner while "day N" is spoken
 const bt=T[r.x].start+r.bt;if(t>=bt){const c=t-bt;const cm=total(r,r.C);
  scaled(back(c/.25),540,1760,()=>{g.fillStyle=GRN;g.beginPath();g.roundRect(-480,-92,960,184,36);g.fill();outlined('DAY '+r.C+' = '+fmt(cm),0,-30,fit('DAY '+r.C+' = '+fmt(cm),84,'Luckiest Guy',900),'#0b0e14','Luckiest Guy',0);outlined('B BEATS A!',0,52,66,'#0b0e14','Luckiest Guy',0)});
  if(c<.4){g.fillStyle=`rgba(53,255,122,${.25*(1-c/.4)})`;g.fillRect(0,0,1080,1920)}}
 subtitle(t,730);orc(t)}
// ---- punchline
function scenePun(t){const p=t-PU+.05;split();
 scaled(back(p/.3),540,260,()=>outlined('10 EXTRA DAYS',0,0,150,'#fff','Luckiest Guy',20));
 const k2=p-1.0;scaled(back(k2/.3),540,520,()=>{const v=Math.round(mix(1,1024,out((p-2.1)/1.2)));outlined('×'+v.toLocaleString('en-US'),0,0,230,YEL,'Luckiest Guy',24)});
 scaled(back((p-1.2)/.3),540,700,()=>outlined('MORE MONEY',0,0,90,'#fff','Luckiest Guy',16));
 // bars: 30 days (tiny sliver) vs 40 days (full)
 const bx=100,bw=880;
 scaled(back((p-.5)/.3),540,1170,()=>{outlined('30 DAYS',-440,-50,60,'#fff','Lilita One',8,'left');outlined('$10,737,418',440,-50,60,'#fff','Lilita One',8,'right')});
 g.fillStyle='rgba(0,0,0,.4)';g.fillRect(bx,1180,bw,80);g.fillStyle='#fff';g.fillRect(bx,1180,Math.max(5,bw/1024)*sm((p-.6)/.4),80);
 scaled(back((p-1.4)/.3),540,1390,()=>{outlined('40 DAYS',-440,-50,60,YEL,'Lilita One',8,'left');outlined('$10,995,116,277',440,-50,60,YEL,'Luckiest Guy',8,'right')});
 g.fillStyle='rgba(0,0,0,.4)';g.fillRect(bx,1400,bw,80);g.fillStyle=GRN;g.fillRect(bx,1400,bw*sm((p-1.5)/1.3),80);
 subtitle(t,1620);orc(t)}
function outro(t){const p=t-OUT;g.fillStyle='#000';g.fillRect(0,0,1080,1920);g.globalAlpha=sm(p/.15);
 scaled(back(p/.3),540,780,()=>outlined('@fennixol',0,0,170,'#fff','Luckiest Guy',20));
 scaled(back((p-.12)/.3),540,970,()=>outlined('FOLLOW FOR MORE',0,0,86,YEL));
 scaled(back((p-.2)/.3),540,1070,()=>outlined('WOULD YOU RATHER',0,0,86,'#fff'));
 scaled(back((p-.4)/.3),540,1230,()=>{outlined('A NEW ONE EVERY DAY',0,0,60,'#aaa','Lilita One',8)});g.globalAlpha=1}
const roundAt=t=>t<R[1].qs?R[0]:t<R[2].qs?R[1]:R[2];
window.renderFrame=function(t){g.setTransform(1,0,0,1,0,0);g.globalAlpha=1;g.fillStyle='#000';g.fillRect(0,0,1080,1920);
 let r=null;
 if(t>=OUT){outro(t);return}
 if(t>=PU-.05){scenePun(t);hud(t,null)}
 else{r=roundAt(t);if(t<r.ws)sceneQ(t,r);else sceneReveal(t,r);hud(t,r);
  if(t>=r.ws&&t<r.ws+.18){g.fillStyle=`rgba(255,255,255,${.7*(1-(t-r.ws)/.18)})`;g.fillRect(0,0,1080,1920)}
  if(r.n>1&&t>=r.qs&&t<r.qs+.15){g.fillStyle=`rgba(255,255,255,${.6*(1-(t-r.qs)/.15)})`;g.fillRect(0,0,1080,1920)}}};
Promise.all([document.fonts.load('84px "Lilita One"'),document.fonts.load('128px "Luckiest Guy"')]).then(()=>window.ready=true);
