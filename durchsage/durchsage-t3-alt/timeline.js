// Einzige Zeitquelle fuer film.html, audio.py (liest dieselben Zahlen aus timeline.json) und render.js.
// Teil 3 "Die Durchsage" - Laenge 54.4 s, 30 fps, 1080x1920.
const FPS = 30, DUR = 54.4;
const CLOCK_START = 6 * 3600 + 22 * 60 + 9; // 06:22:09 bei T=3.4 -> 06:23:00 bei T=54.4 (Loop zum Hook)
const STORY_T0 = 3.4;

// who: b=Ben (innerer Monolog), a=Anna, s=Durchsage (Radio), r=Rufer (hinter der Tuer)
// *Wort* = gelb hervorgehoben. Wortzeiten stammen aus ElevenLabs (relativ zur Datei).
const LINES = [
  { id: 'r1', who: 'r', t: 0.0, file: 'r1', words: [['Anna?', 0, .56], ['Mach', .72, .88], ['*auf.*', .96, 1.48], ['Mir', 1.6, 1.68], ['geht', 1.76, 1.84], ['es', 1.92, 2], ['wieder', 2.08, 2.24], ['gut.', 2.28, 2.88]] },
  { id: 'b1', who: 'b', t: 3.5, file: 'b1', words: [['Das', 0, .24], ['Blut', .32, .56], ['an', .64, .72], ['ihrer', .76, .96], ['Hand', 1.04, 1.28], ['ist', 1.36, 1.44], ['noch', 1.56, 1.68], ['*warm.*', 1.88, 2.4]] },
  { id: 'b2', who: 'b', t: 5.9, file: 'b2', words: [['Mein', 0, .24], ['Ärmel.', .32, .8], ['Nur', 1.28, 1.44], ['ihr', 1.52, 1.6], ['Handabdruck.', 1.68, 2.4], ['Kein', 2.72, 2.96], ['*Kratzer.*', 3.04, 3.52], ['Zum', 3.84, 4.08], ['Glück.', 4.16, 4.8]] },
  { id: 'a1', who: 'a', t: 11.0, file: 'a1', words: [['Es', 0, .16], ['ist', .24, .32], ['nicht', .4, .56], ['meins.', .64, 1.44], ['Das', 1.52, 1.6], ['ist', 1.68, 1.76], ['*Jonas.*', 1.84, 2.64], ['Mein', 2.68, 2.76], ['Mitbewohner.', 2.8, 3.76]] },
  { id: 'a2', who: 'a', t: 15.0, file: 'a2', words: [['Er', 0, .16], ['wurde', .187, .4], ['*gebissen.*', .52, 1.04], ['Ich', 1.44, 1.6], ['hab', 1.68, 1.76], ['ihn', 1.8, 1.84], ['im', 1.92, 2], ['Schlafzimmer', 2.04, 2.56], ['eingesperrt.', 2.68, 3.6]] },
  { id: 'b3', who: 'b', t: 18.9, file: 'b3', words: [['Gebissen.', 0, .72], ['Dann', 1.2, 1.44], ['ist', 1.6, 1.76], ['er', 1.84, 1.92], ['*bald*', 1.96, 2.24], ['einer', 2.28, 2.48], ['von', 2.56, 2.72], ['ihnen.', 2.8, 3.36]] },
  { id: 'ash', who: 's', t: 22.7, file: 'ash', words: [['Alle', 0, .24], ['Rettungsflüge', .28, .88], ['sind', .92, 1.04], ['eingestellt.', 1.12, 1.96], ['Bleiben', 2.16, 2.48], ['Sie', 2.56, 2.64], ['in', 2.68, 2.72], ['Ihrer', 2.8, 2.96], ['Wohnung.', 3.04, 3.6], ['Bleiben', 3.76, 4.08], ['Sie', 4.16, 4.24], ['*leise.*', 4.32, 5.04]] },
  { id: 'b4', who: 'b', t: 28.0, file: 'b4', words: [['*Keiner*', 0, .4], ['kommt', .48, .64], ['uns', .76, .88], ['holen.', 1, 1.6]] },
  { id: 'r2', who: 'r', t: 34.0, file: 'r1', words: [['Anna?', 0, .56], ['Mach', .72, .88], ['auf.', .96, 1.48], ['Mir', 1.6, 1.68], ['geht', 1.76, 1.84], ['es', 1.92, 2], ['wieder', 2.08, 2.24], ['*gut.*', 2.28, 2.88]] },
  { id: 'a3', who: 'a', t: 37.8, file: 'a3', words: [['Das', 0, .24], ['ist', .32, .4], ['Jonas.', .48, 1.24], ['Aber', 1.44, 1.76], ['er', 2, 2.16], ['ist', 2.24, 2.32], ['*eingesperrt.*', 2.4, 3.52]] },
  { id: 'b5', who: 'b', t: 41.6, file: 'b5', words: [['Das', 0, .24], ['ist', .32, .48], ['*nicht*', .52, .72], ['er.', .8, 1.52], ['Sie', 1.6, 1.76], ['rufen', 1.8, 2.08], ['mit', 2.16, 2.24], ['seiner', 2.32, 2.56], ['Stimme.', 2.64, 3.36]] },
];

// Einstellungen (max. ~2 s). cam: z=Zoom, x/y=Kamerazentrum (Welt 540x960), r=Rotation, [von,bis]
const SHOTS = [
  { id: 'peep',   t0: 0.0,  t1: 3.4,  cam: { z: [5.2, 3.1], x: [270, 270], y: [418, 418] }, shake: 7 },
  { id: 'hand',   t0: 3.4,  t1: 5.9,  cam: { z: [2.2, 2.7], x: [300, 330], y: [560, 600] } },
  { id: 'sleeve', t0: 5.9,  t1: 8.3,  cam: { z: [1.0, 1.25], x: [270, 270], y: [480, 480] } },
  { id: 'benface',t0: 8.3,  t1: 10.9, cam: { z: [2.1, 2.5], x: [190, 200], y: [520, 500] } },
  { id: 'anna',   t0: 10.9, t1: 12.9, cam: { z: [2.0, 2.4], x: [350, 345], y: [520, 510] } },
  { id: 'wide',   t0: 12.9, t1: 14.9, cam: { z: [1.0, 1.35], x: [270, 300], y: [480, 560] } },
  { id: 'bedroom',t0: 14.9, t1: 16.9, cam: { z: [1.0, 1.5], x: [270, 270], y: [520, 520] }, bang: [15.4, 16.2, 16.7] },
  { id: 'bedroom',t0: 16.9, t1: 18.9, cam: { z: [1.5, 2.2], x: [270, 270], y: [520, 560] }, bang: [17.3, 18.0, 18.5] },
  { id: 'benface',t0: 18.9, t1: 20.7, cam: { z: [2.6, 2.1], x: [200, 190], y: [500, 520] }, scared: 1 },
  { id: 'wrist',  t0: 20.7, t1: 22.7, cam: { z: [1.0, 1.2], x: [270, 270], y: [480, 480] } },
  { id: 'window', t0: 22.7, t1: 25.0, cam: { z: [1.5, 1.9], x: [150, 135], y: [330, 300] } },
  { id: 'radio',  t0: 25.0, t1: 28.0, cam: { z: [1.0, 1.3], x: [270, 270], y: [480, 470] } },
  { id: 'benface',t0: 28.0, t1: 30.0, cam: { z: [2.3, 2.7], x: [200, 200], y: [500, 495] }, fire: 1 },
  { id: 'under',  t0: 30.0, t1: 32.0, cam: { z: [1.7, 2.1], x: [270, 270], y: [700, 730] } },
  { id: 'anna',   t0: 32.0, t1: 34.0, cam: { z: [2.4, 2.8], x: [345, 345], y: [520, 510] }, scared: 1 },
  { id: 'door',   t0: 34.0, t1: 35.7, cam: { z: [1.1, 1.5], x: [270, 270], y: [480, 440] }, shake: 4, bang: [34.0, 34.9] },
  { id: 'anna',   t0: 35.7, t1: 37.8, cam: { z: [2.8, 3.2], x: [345, 340], y: [500, 495] }, scared: 1 },
  { id: 'anna',   t0: 37.8, t1: 39.5, cam: { z: [2.2, 2.6], x: [350, 350], y: [520, 515] } },
  { id: 'bedroom',t0: 39.5, t1: 41.6, cam: { z: [1.4, 1.6], x: [270, 270], y: [540, 540] } },
  { id: 'benface',t0: 41.6, t1: 43.3, cam: { z: [2.3, 2.9], x: [200, 195], y: [500, 495] }, scared: 1 },
  { id: 'peep',   t0: 43.3, t1: 45.0, cam: { z: [2.6, 4.0], x: [270, 270], y: [418, 418] }, shake: 3, eyesIn: 1 },
  { id: 'handle', t0: 45.0, t1: 47.0, cam: { z: [1.6, 2.2], x: [400, 420], y: [560, 560] } },
  { id: 'back',   t0: 47.0, t1: 49.5, cam: { z: [1.0, 1.15], x: [270, 270], y: [500, 520] } },
  { id: 'peep',   t0: 49.5, t1: 51.4, cam: { z: [3.4, 5.0], x: [270, 270], y: [418, 418] }, shake: 5, eyesOut: 1 },
  { id: 'bedroom',t0: 51.4, t1: 54.4, cam: { z: [1.2, 1.9], x: [270, 270], y: [540, 520], r: [0.12, 0] }, open: 1, shake: 3 },
];

const TL = { FPS, DUR, LINES, SHOTS, CLOCK_START, STORY_T0 };
if (typeof module !== 'undefined') module.exports = TL; else window.TL = TL;
