// durations from ElevenLabs voice (Michael), word times of the 'or'
window.ROUNDS=[
 {dur:4.284,a:{t:'Only eat pizza forever',s:0,e:1.76,img:'pizza'},b:{t:'Only eat burgers forever',s:2.48,e:4.28,img:'burger'},pa:54,pb:46,voice:'r1'},
 {dur:4.989,a:{t:'Drive a supercar that breaks every week',s:0,e:2.32,img:'super'},b:{t:'Drive a boring car that never breaks',s:2.88,e:4.98,img:'sedan'},pa:38,pb:62,voice:'r2'},
 {dur:3.553,a:{t:'Free pizza for life',s:0,e:1.44,img:'slice'},b:{t:'Free gas for life',s:2.08,e:3.55,img:'gas'},pa:61,pb:39,voice:'r3'}];
const PRE=.15,TICK=2.1,REV=.1,HOLD=1.4;let c=0;
window.ROUNDS.forEach(r=>{r.t0=c;r.v0=c+PRE;r.tick0=r.v0+r.dur+.1;r.rev=r.v0+r.dur+TICK+REV;r.t1=r.rev+HOLD;c=r.t1});
window.TOTAL=c;
