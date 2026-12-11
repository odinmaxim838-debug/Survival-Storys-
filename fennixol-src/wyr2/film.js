const cv=document.getElementById('c'),g=cv.getContext('2d');
const cl=(x,a=0,b=1)=>Math.max(a,Math.min(b,x)),mix=(a,b,k)=>a+(b-a)*k,sm=k=>{k=cl(k);return k*k*(3-2*k)},out=k=>1-Math.pow(1-cl(k),3);
const back=k=>{k=cl(k);const c=1.9;return 1+(c+1)*Math.pow(k-1,3)+c*Math.pow(k-1,2)};
const RED='#d40f1a',BLUE='#1a72bd';
const IM={};let loaded=0;const names=['pizza','burger','super','sedan','slice','gas'];
function wrap(s,font,maxw){g.font=font;const w=s.split(' ');const L=[];let cur='';for(const x of w){const t=cur?cur+' '+x:x;if(g.measureText(t).width>maxw&&cur){L.push(cur);cur=x}else cur=t}L.push(cur);return L}
function outlined(s,x,y,size,fill,font='Lilita One',lw=14){g.save();g.font=`${size}px "${font}"`;g.textAlign='center';g.textBaseline='middle';g.lineJoin='round';g.lineWidth=lw;g.strokeStyle='#000';g.strokeText(s,x,y);g.fillStyle=fill;g.fillText(s,x,y);g.restore()}
// typed text, wrapped, centred at x; y0 = first line; cursor blink
function typed(opt,u,x,y0,t,done){const font='84px "Lilita One"',L=wrap(opt.t,font,860),n=opt.t.length,p=cl((t-opt.s)/Math.max(.2,opt.e-opt.s-.15)),k=Math.floor(p*n);let used=0;
 L.forEach((ln,i)=>{const len=ln.length+(i<L.length-1?1:0),show=cl(k-used,0,ln.length);used+=len;if(show>0||i===0&&k>0){const part=ln.slice(0,show);g.font=font;const full=g.measureText(ln).width,pw=g.measureText(part).width;
   outlined(part,x-full/2+pw/2,y0+i*86,84,'#fff');
   if(!done&&Math.floor(t*3)%2===0&&k<n&&show>0&&show<=ln.length&&(i===L.length-1||k<used)){g.fillStyle='#fff';g.fillRect(x-full/2+pw+4,y0+i*86-34,6,68)}}});return L.length}
function pic(name,cx,cy,w,h,u,tilt){if(u<=0)return;const im=IM[name];const k=back(u/.28);g.save();g.translate(cx,cy);g.rotate(mix(tilt,0,out(u/.3)));g.scale(k,k);g.globalAlpha=cl(u/.08);g.drawImage(im,-w/2,-h/2,w,h);g.restore()}
function pct(v,x,y,col,u){if(u<0)return;const k=back(u/.25);g.save();g.translate(x,y);g.scale(k,k);outlined(v+'%',0,0,128,col,'Luckiest Guy',16);g.restore()}
function round(r,t){const lt=t-r.v0;g.fillStyle=RED;g.fillRect(0,0,1080,950);g.fillStyle='#000';g.fillRect(0,950,1080,22);g.fillStyle=BLUE;g.fillRect(0,972,1080,948);
 const la=typed(r.a,0,540,150,lt,lt>r.a.e+.1);
 pic(r.a.img,540,495,720,405,lt-.35,-.25);
 if(lt>=r.b.s-.05){typed(r.b,0,540,1215,lt,lt>r.b.e+.1)}
 pic(r.b.img,540,1575,720,405,lt-r.b.s-.35,.22);
 // percentages after reveal
 const u=t-r.rev;const hiA=r.pa>=r.pb;pct(r.pa,540,775,hiA?'#35ff1a':'#ffd400',u);pct(r.pb,540,1120,hiA?'#ffd400':'#35ff1a',u-.1);
 // OR circle
 g.save();g.translate(540,960);const pulse=1+.03*Math.sin(t*8);g.scale(pulse,pulse);g.fillStyle='#000';g.beginPath();g.arc(0,0,104,0,7);g.fill();g.font='110px "Lilita One"';g.textAlign='center';g.textBaseline='middle';g.fillStyle='#fff';g.fillText('OR',0,8);g.restore();
 // tick pulse ring while counting
 if(t>=r.tick0&&t<r.rev-.05){const ph=((t-r.tick0)%.42)/.42;g.save();g.globalAlpha=.5*(1-ph);g.strokeStyle='#fff';g.lineWidth=8;g.beginPath();g.arc(540,960,104+ph*70,0,7);g.stroke();g.restore()}
 // transition: quick wipe in
 const w=t-r.t0;if(w<.18&&r.t0>0){g.fillStyle=`rgba(255,255,255,${.7*(1-w/.18)})`;g.fillRect(0,0,1080,1920)}}
window.renderFrame=function(t){g.setTransform(1,0,0,1,0,0);g.globalAlpha=1;g.fillStyle='#000';g.fillRect(0,0,1080,1920);
 const r=ROUNDS.find(x=>t>=x.t0&&t<x.t1)||ROUNDS[ROUNDS.length-1];
 let sh=0;const u=t-r.rev;if(u>=0&&u<.3)sh=14*(1-u/.3);g.save();if(sh)g.translate(Math.sin(t*90)*sh,Math.sin(t*70)*sh);round(r,t);g.restore()};
Promise.all([document.fonts.load('84px "Lilita One"'),document.fonts.load('128px "Luckiest Guy"'),...names.map(n=>new Promise(res=>{const i=new Image();i.onload=()=>{IM[n]=i;res()};i.src=`assets/${n}.png`}))]).then(()=>window.ready=true);
