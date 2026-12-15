// WYR #5: hear 70,000 thoughts vs 70,000 hear yours / 100 identical years vs 45 adventurous / favorite dinner x 50y vs surprise dinner (1 in 10 hated). No better answer.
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
function headIcon(x,y,s,t=0,dir=1,col='#ffd400'){g.save();g.translate(x,y);g.scale(s,s);stroke();
 g.fillStyle='#4a5a7a';g.beginPath();g.ellipse(0,118,92,46,0,Math.PI,0);g.fill();g.stroke();
 g.fillStyle='#ffcf9e';g.beginPath();g.arc(0,-8,74,0,7);g.fill();g.stroke();
 g.fillStyle='#000';g.beginPath();g.arc(-26,-18,8,0,7);g.arc(26,-18,8,0,7);g.fill();
 g.lineWidth=6;g.beginPath();g.arc(0,12,24,.2,Math.PI-.2);g.stroke();
 for(let i=0;i<3;i++){const k=((t*.7+i/3)%1),r=dir>0?190-k*95:95+k*95;g.globalAlpha=Math.sin(Math.PI*k);g.strokeStyle=col;g.lineWidth=12;g.lineCap='round';
  g.beginPath();g.arc(0,-8,r,-.75,.75);g.stroke();g.beginPath();g.arc(0,-8,r,Math.PI-.75,Math.PI+.75);g.stroke();g.beginPath();g.arc(0,-8,r,-Math.PI/2-.45,-Math.PI/2+.45);g.stroke()}
 g.globalAlpha=1;g.restore()}
const mindIn=(x,y,s,t)=>headIcon(x,y,s,t,1,'#ffd400'),mindOut=(x,y,s,t)=>headIcon(x,y,s,t,-1,'#ffffff');
function loopIcon(x,y,s,t=0){g.save();g.translate(x,y);g.scale(s,s);stroke();
 g.fillStyle='#1b1f2a';g.beginPath();g.arc(0,0,112,0,7);g.fill();g.stroke();
 g.save();g.rotate(t*1.4);g.strokeStyle='#fff';g.lineWidth=16;g.lineCap='round';g.beginPath();g.arc(0,0,86,.5,Math.PI*2-.9);g.stroke();
 const a=Math.PI*2-.9;g.fillStyle='#fff';g.beginPath();g.moveTo(Math.cos(a)*86+Math.cos(a+1.57)*30,Math.sin(a)*86+Math.sin(a+1.57)*30);g.lineTo(Math.cos(a)*86+Math.cos(a-1.57)*30,Math.sin(a)*86+Math.sin(a-1.57)*30);g.lineTo(Math.cos(a+.45)*118,Math.sin(a+.45)*118);g.closePath();g.fill();g.restore();
 g.fillStyle='#ffd400';g.font='72px "Luckiest Guy"';g.textAlign='center';g.textBaseline='middle';g.lineWidth=8;g.strokeText('100',0,4);g.fillText('100',0,4);g.restore()}
function starIcon(x,y,s,t=0){g.save();g.translate(x,y+Math.sin(t*3)*6);g.scale(s,s);g.rotate(Math.sin(t*2)*.12);stroke();
 g.fillStyle='#ffd400';g.beginPath();for(let i=0;i<10;i++){const r=i%2?58:122,a=-Math.PI/2+i*Math.PI/5;g.lineTo(Math.cos(a)*r,Math.sin(a)*r)}g.closePath();g.fill();g.stroke();
 g.fillStyle='#d40f1a';g.font='62px "Luckiest Guy"';g.textAlign='center';g.textBaseline='middle';g.fillText('45',0,6);g.restore()}
function plate(x,y,s,t,kind){g.save();g.translate(x,y);g.scale(s,s);stroke();
 g.fillStyle='#fff';g.beginPath();g.arc(0,0,112,0,7);g.fill();g.stroke();g.fillStyle='#e6ebf2';g.beginPath();g.arc(0,0,78,0,7);g.fill();g.lineWidth=5;g.stroke();
 if(kind==='heart'){const p=1+.06*Math.sin(t*6);g.scale(p,p);g.fillStyle='#e8212e';g.lineWidth=8;g.beginPath();g.moveTo(0,40);g.bezierCurveTo(-80,-10,-50,-62,0,-24);g.bezierCurveTo(50,-62,80,-10,0,40);g.closePath();g.fill();g.stroke()}
 else{g.fillStyle='#1a72bd';g.font='120px "Luckiest Guy"';g.textAlign='center';g.textBaseline='middle';g.lineWidth=10;g.strokeText('?',0,8+Math.sin(t*5)*4);g.fillText('?',0,8+Math.sin(t*5)*4)}
 g.restore()}
const heartPlate=(x,y,s,t)=>plate(x,y,s,t,'heart'),mysteryPlate=(x,y,s,t)=>plate(x,y,s,t,'q');
// ---------- rounds ----------
const R=[
 {n:1,qs:0,q:'hook',w:'r1w',x:null,
  A:{icon:mindIn,label:'HEAR 70,000 MINDS',sub:'EVERY THOUGHT IN A FULL STADIUM'},B:{icon:mindOut,label:'THEY HEAR YOURS',sub:'70,000 PEOPLE HEAR EVERY THOUGHT YOU HAVE'}},
 {n:2,qs:T.r2q.start-.05,q:'r2q',w:'r2w',x:null,
  A:{icon:loopIcon,label:'100 YEARS',sub:'EVERY SINGLE DAY IDENTICAL'},B:{icon:starIcon,label:'45 YEARS',sub:'A NEW ADVENTURE EVERY WEEK'}},
 {n:3,qs:T.r3q.start-.05,q:'r3q',w:'r3w',x:null,
  A:{icon:heartPlate,label:'FAVORITE DINNER',sub:'EVERY NIGHT FOR 50 YEARS'},B:{icon:mysteryPlate,label:'SURPRISE DINNER',sub:'EVERY NIGHT · 1 IN 10 YOU HATE'}}];
R.forEach(r=>{r.ws=T[r.w].start});R[0].we=R[1].qs;R[1].we=R[2].qs;R[2].we=PU-.05;
const roundAt=t=>t<R[1].qs?R[0]:t<R[2].qs?R[1]:R[2];
// ---------- subtitles from real word times ----------
const KEY=/^(hear|seventy|thousand|thoughts|voices|secret|people|hundred|years|identical|adventure|adventures|forty-five|week|dinner|dinners|favorite|surprise|hate|wild|pick|comment|comments|minds|yours|friend|round)$/i;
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
function hud(t,r){g.save();g.fillStyle='rgba(0,0,0,.72)';g.beginPath();g.roundRect(28,38,236,84,42);g.fill();g.strokeStyle=YEL;g.lineWidth=5;g.stroke();g.restore();outlined('WYR #5',146,82,56,YEL,'Lilita One',8);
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
function head(top,s1,s2,col=YEL){const y=top?360:1160;outlined(s1,640,y,fit(s1,150,'Luckiest Guy',700),col,'Luckiest Guy',18);if(s2)outlined(s2,640,y+125,fit(s2,58,'Lilita One',700),'#fff','Lilita One',10)}
function banner(t,t0,txt1,txt2){if(t<t0)return;const c=t-t0;scaled(back(c/.25),540,1805,()=>{g.fillStyle=GRN;g.beginPath();g.roundRect(-490,-78,980,156,34);g.fill();outlined(txt1,0,-24,fit(txt1,72,'Luckiest Guy',920),'#0b0e14','Luckiest Guy',0);outlined(txt2,0,40,fit(txt2,62,'Luckiest Guy',920),'#0b0e14','Luckiest Guy',0)});
 if(c<.4){g.fillStyle=`rgba(53,255,122,${.22*(1-c/.4)})`;g.fillRect(0,0,1080,1920)}}
// ---------- reveal scenes ----------
const W=(id,i)=>T[id].words[i];
const nf=v=>Math.floor(v).toLocaleString('en-US');
function half(top,big,sub,col,f,barCol){const y=top?0:972;
 outlined(big,640,y+(top?400:410),fit(big,190,'Luckiest Guy',700),col,'Luckiest Guy',20);
 outlined(sub,540,y+(top?520:520),fit(sub,52,'Lilita One',960),'#fff','Lilita One',10);
 bar(80,y+575,920,56,f,barCol)}
function banner(t,t0,txt1,txt2){if(t<t0)return;const c=t-t0;scaled(back(c/.25),540,1805,()=>{g.fillStyle=GRN;g.beginPath();g.roundRect(-490,-78,980,156,34);g.fill();outlined(txt1,0,-24,fit(txt1,72,'Luckiest Guy',920),'#0b0e14','Luckiest Guy',0);outlined(txt2,0,40,fit(txt2,62,'Luckiest Guy',920),'#0b0e14','Luckiest Guy',0)});
 if(c<.4){g.fillStyle=`rgba(53,255,122,${.22*(1-c/.4)})`;g.fillRect(0,0,1080,1920)}}
// per round: [A:{from,to,target,big,sub}, B:{...}] counters synced to the spoken words
const CNT={
 1:{A:{w0:['r1w',2],w1:['r1w',7],tg:70000,sub:'VOICES IN YOUR HEAD · EVERY SECRET',col:YEL},B:{w0:['r1w',12],w1:['r1w',16],tg:70000,sub:'PEOPLE HEAR YOUR THOUGHTS',col:YEL},ban:['EVERY THOUGHT','NO FILTER']},
 2:{A:{w0:['r2w',3],w1:['r2w',8],tg:36500,sub:'IDENTICAL DAYS · 100 YEARS',col:YEL},B:{w0:['r2w',12],w1:['r2w',17],tg:2340,sub:'ADVENTURES · 45 YEARS',col:YEL},ban:['ONE LIFE','TWO WAYS TO LIVE IT']},
 3:{A:{w0:['r3w',0],w1:['r3w',5],tg:18250,sub:'DINNERS · ALL YOUR FAVORITE',col:YEL},B:{w0:['r3w',10],w1:['r3w',12],tg:1825,sub:'DINNERS YOU HATE · OUT OF 18,250',col:YEL},ban:['YOUR TASTE','YOUR CALL']}};
function sceneReveal(t,r){split();
 tag(90,215,'A');tag(90,1095,'B');r.A.icon(190,430,.62,t);r.B.icon(190,1210,.62,t);
 const C=CNT[r.n];
 const side=(top,o)=>{const a=T[o.w0[0]].words[o.w0[1]].s,b=T[o.w1[0]].words[o.w1[1]].e,k=out((t-a)/(b-a));
  half(top,t<a?'...':nf(o.tg*k),o.sub,o.col,k,top?'#ffd400':'#35ff7a')};
 side(true,C.A);side(false,C.B);
 banner(t,T[r.w].end-.45,C.ban[0],C.ban[1]);
 subtitle(t,1675);orc(t)}
// ---------- punchline: both options side by side, decision goes to the comments ----------
function two(txt,x,col){const w=txt.split(' ');let best=1,bd=1e9;for(let i=1;i<w.length;i++){const d=Math.abs(w.slice(0,i).join(' ').length-w.slice(i).join(' ').length);if(d<bd){bd=d;best=i}}
 const l1=w.slice(0,best).join(' '),l2=w.slice(best).join(' ');const sz=Math.min(fit(l1,80,'Luckiest Guy',420),fit(l2,80,'Luckiest Guy',420));
 outlined(l1,x,-38,sz,col,'Luckiest Guy',14);outlined(l2,x,38,sz,col,'Luckiest Guy',14)}
function scenePun(t){const p=t-PU+.05;
 g.fillStyle=RED;g.fillRect(0,0,540,1920);g.fillStyle=BLUE;g.fillRect(540,0,540,1920);g.fillStyle='#000';g.fillRect(529,0,22,1920);
 const rows=[[310,0,'ROUND 1','HEAR 70,000 MINDS','THEY HEAR YOURS'],[590,W('pun',5).s-PU+.05,'ROUND 2','100 YEARS, SAME DAY','45 YEARS, NEW ADVENTURES'],[870,W('pun',13).s-PU+.05,'ROUND 3','FAVORITE DINNER','SURPRISE DINNER']];
 rows.forEach(([y,k0,lab,a,b])=>{scaled(back((p-k0)/.3),540,y,()=>{
  outlined(lab,0,-112,40,'#fff','Lilita One',8);
  two(a,-275,YEL);two(b,275,YEL);
  g.fillStyle='#000';g.beginPath();g.arc(0,0,48,0,7);g.fill();outlined('OR',0,3,50,'#fff','Lilita One',0)})});
 const k2=W('pun',17).s-PU+.05,k3=W('pun',21).s-PU+.05;
 scaled(back((p-k2)/.3),540,1180,()=>{outlined('WHICH WOULD',0,-75,fit('WHICH WOULD',130,'Luckiest Guy',980),'#fff','Luckiest Guy',20);outlined('YOU PICK?',0,70,fit('YOU PICK?',170,'Luckiest Guy',980),YEL,'Luckiest Guy',20)});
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
