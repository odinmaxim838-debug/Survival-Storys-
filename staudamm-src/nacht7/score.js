// THE SCORE — "Der Staudamm" Nacht 7. Eine Quelle für Stimme, Bild und Ton (Zeiten aus timeline.js).
// Regel: laute Effekte liegen in den Sprechpausen direkt NACH dem passenden Wort, nie auf gesprochenem Text.
(function () {
  const node = typeof require !== 'undefined';
  const U = node ? require('./engine/util') : globalThis.U;
  const MU = node ? require('./engine/music') : globalThis.MUSIC;
  const TL = node ? require('./timeline') : globalThis.TIMELINE;
  const FPS = 30, FORMAT = U.pickFormat('9:16');
  const [W, H] = U.formatSize(FORMAT);
  const SAFE = U.safeArea(W, H), WIDE = false, STYLE = 'flat';
  const clock = MU.makeClock({ bpm: 60, offset: 0 });
  const DURATION = TL.duration, B = TL.beats;
  const get = (id) => B.find((b) => b.id === id);
  const groups = [];
  B.forEach((b) => { const g = groups[groups.length - 1]; if (g && g.scene === b.scene) g.beats.push(b); else groups.push({ scene: b.scene, beats: [b] }); });
  groups.forEach((g, i) => { g.t0 = i === 0 ? 0 : g.beats[0].t0; });
  groups.forEach((g, i) => { g.t1 = i + 1 < groups.length ? groups[i + 1].t0 : DURATION; });

  const k = {}; for (const b of B) k[b.id] = b;
  const after = (seg, d = 0.04) => +(seg[1] + d).toFixed(3);
  const ev = {
    da: after(k.k03.segs[0], 0.04), // Schlag nach "da"
    window: after(k.k05.segs[1], 0.04), // Fenster leuchtet auf, nach "Meins"
    shadow: after(k.k08.segs[1], 0.05), // nach "Schatten"
    drown: after(k.k09.segs[0], 0.05), // nach "ertrunken"
    clockJump: after(k.k11.segs[0], 0.03), // Uhr springt auf 03:12
    flood: after(k.k12.segs[0], 0.05), // Wasser steht im Raum
  };
  ev.knocks = [];
  ev.mir = k.k10.t0;
  const heart = [];
  { let t = k.k10.t0 + 0.2, iv = 0.62; while (t < DURATION - 0.3) { heart.push(+t.toFixed(3)); iv = Math.max(0.42, iv - 0.03); t += iv; } }

  const speech = B.filter((b) => b.segs).flatMap((b) => b.segs);
  const markers = { end: DURATION };
  for (const x of ['da', 'window', 'shadow', 'drown', 'clockJump', 'flood']) markers[x] = { t: ev[x], sync: 'av' };
  for (const g of groups) markers['cut_' + g.beats[0].id] = g.t0;

  const SCORE = { FPS, FORMAT, W, H, SAFE, WIDE, STYLE, DURATION, clock, TL, B, groups, ev, heart, speech, markers, SERIES: TL.series };
  if (node) module.exports = SCORE; else globalThis.SCORE = SCORE;
})();
