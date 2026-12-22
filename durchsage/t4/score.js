(function () {
  const node = typeof require !== 'undefined';
  const U = node ? require('./engine/util') : globalThis.U;
  const FPS = 30;
  const FORMAT = U.pickFormat('9:16');
  const [W, H] = U.formatSize(FORMAT);
  const SAFE = U.safeArea(W, H);
  const DURATION = 68.2;
  // Startzeiten der Sprachzeilen (Sekunden)
  const VO = { v01: 0.2, v02: 3.5, v03: 7.6, v04: 14.2, v05: 15.8, v06: 19.6, v07: 23.4, v08: 28.0, v09: 34.6, v10: 36.5, v11: 40.0, v12: 46.4, v13: 50.6, v14: 54.0, v15: 56.6, v16: 59.5 };
  const SCORE = { FPS, FORMAT, W, H, SAFE, WIDE: false, DURATION, VO, markers: { hook: 0, endcard: 62 } };
  if (node) module.exports = SCORE; else globalThis.SCORE = SCORE;
})();
