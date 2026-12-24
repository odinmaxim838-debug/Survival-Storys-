import re
p='film.js'; s=open(p,encoding='utf-8').read()
def rep(a,b,cnt=1):
    global s
    assert s.count(a)==cnt,(a[:60],s.count(a))
    s=s.replace(a,b)
rep("// DIE DURCHSAGE Teil 5 –","// DIE DURCHSAGE (Einzelfolge aus Teil 5, eigenständig) –")
rep("v14: 53.0, v15: 56.0 };","v14: 53.0, v15: 56.0, v16: 3.75, v17: 60.65, v18: 63.4 };")
# Shots: drop v08 shot (cut) stays in list for dur calc; fine
# new insert shots + helpers before SUBS
rep("const SUBS = [","""let tN = 0;
const INS = [
  { cam: wide(4.9, 4.1), fn: (t, lt) => { duo(tN, lt, { bm: mouth('v16', tN) }); horde(5, -3.9, tN, 5); } },
  { cam: close(1.9, -2.2, .02, 3.0, 2.5), gate: 1, alarm: 1, fn: (t, lt) => actor('sol', soldier, { mouth: mouth('v17', tN) }, 1.9, -2.2) },
  { cam: close(BX, 0, .02, 2.5, 1.9), gate: 1, alarm: 1, fn: (t, lt) => actor('ben', ben, { mouth: mouth('v18', tN), sweat: 1, sweatY: lt * 20, expr: 'scared' }, BX + Math.sin(lt * 23) * .006, 0) },
];
const INSDUR = [2.7, 2.8, 3.2];
const SUBS2 = [[3.8, 6.4, 'DIE DINGER DRAUSSEN KÖNNEN STIMMEN NACHMACHEN.', 'STIMMEN'], [60.7, 63.2, 'POSITIV. DER TRUCK FÄHRT OHNE EUCH.', 'OHNE EUCH'], [63.5, 66.4, 'ICH HABE GELOGEN. JETZT HILFT UNS KEINER.', 'GELOGEN']];
const SUBS = [""")
# remove v08 sub
rep(" [29.4, 32.3, 'KEIN GERÄUSCH. KEIN EINZIGES.', 'EINZIGES'],","")
rep("function subs(t) {\n  const s = SUBS.find(","function subs(t, arr = SUBS) {\n  const s = arr.find(")
# endcard
rep("a(.3); ctx.save(); ctx.letterSpacing = '8px'; txt('TEIL 5', 540, 730, 50, '#e8dede', { stroke: 0 }); ctx.restore();\n  a(.8); txt('WAS MACHT BEN?', 540, 1110, 66, '#ffcf3f', { stroke: 0 });\n  a(1.4); txt('A: ANNA VERSTECKEN', 540, 1210, 58, '#fff', { stroke: 0 });\n  a(1.9); txt('B: DIE WAHRHEIT SAGEN', 540, 1290, 58, '#fff', { stroke: 0 });",
"a(.45); txt('HÄTTE BEN SIE LOSLASSEN SOLLEN?', 540, 1110, 62, '#ffcf3f', { stroke: 0 });\n  a(.95); txt('A: FESTHALTEN', 540, 1210, 60, '#fff', { stroke: 0 });\n  a(1.4); txt('B: LOSLASSEN', 540, 1290, 60, '#fff', { stroke: 0 });")
# frame3d signature unchanged; replace draw
i=s.index("window.draw = (t) => {"); j=s.index("await document.fonts.load")
newdraw = """const TOTAL = 69.8;
function mapT(t) { if (t < 3.7) return { u: t }; if (t < 6.4) return { ins: 0, lt: t - 3.7 }; if (t < 31.9) return { u: t - 2.7 }; if (t < 60.5) return { u: t + .5 }; if (t < 63.3) return { ins: 1, lt: t - 60.5 }; if (t < 66.5) return { ins: 2, lt: t - 63.3 }; return { end: 1, lt: t - 66.5 }; }
window.draw = (t) => {
  tN = t; const m = mapT(t); ctx.globalAlpha = 1;
  if (m.end) endCard(t, m.lt);
  else {
    let S, lt, dur, u, tt;
    if (m.ins != null) { S = INS[m.ins]; lt = m.lt; dur = INSDUR[m.ins]; u = m.ins ? 61 : t; tt = u; }
    else { u = m.u; tNow = u; let i = 0; while (i + 1 < SHOTS.length && u >= SHOTS[i + 1].t0) i++; S = SHOTS[i]; lt = u - S.t0; dur = (SHOTS[i + 1]?.t0 ?? 68.2) - S.t0; tt = u; }
    frame3d(S, tt, lt, dur); ctx.drawImage(R.domElement, 0, 0);
    const v = ctx.createRadialGradient(540, 930, 420, 540, 960, 1180); v.addColorStop(0, 'rgba(10,0,10,0)'); v.addColorStop(1, 'rgba(10,0,10,.82)'); ctx.fillStyle = v; ctx.fillRect(0, 0, W, H);
    if (S.over) S.over(u, lt);
    if (u < 3.6 && m.ins == null) { const [a, b, l0] = u < 1.7 ? ['SIE IST', 'INFIZIERT.', 0] : ['WIE LANGE', 'NOCH ANNA?', 1.7]; const p = 1 + (1 - sm((u - l0) / .14)) * .25; ctx.save(); ctx.translate(540, 360); ctx.scale(p, p); txt(a, 0, 0, 126, '#fff'); txt(b, 0, 142, 126, '#ff3b3b'); ctx.restore(); }
    else { const late = u > 50; txt(late ? '07:00' : u > 34 ? '06:59' : '06:58', 40, 250, 72, '#ffcf3f', { align: 'left' }); txt('TIEFGARAGE', 40, 296, 34, '#fff', { align: 'left' }); }
    if (m.ins != null) subs(t, SUBS2); else subs(u);
    if (lt < .07 && t > .1) { ctx.fillStyle = `rgba(255,220,220,${.25 * (1 - lt / .07)})`; ctx.fillRect(0, 0, W, H); }
  }
  if (t > TOTAL - .4) { ctx.fillStyle = `rgba(0,0,0,${cl((t - (TOTAL - .4)) / .4)})`; ctx.fillRect(0, 0, W, H); }
};
"""
s=s[:i]+newdraw+s[j:]
open(p,'w',encoding='utf-8').write(s)
r=open('render.js').read().replace("DUR:68.2","DUR:69.8"); open('render.js','w').write(r)
print('ok')
