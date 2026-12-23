(function () {
  const node = typeof require !== 'undefined';
  const U = node ? require('./engine/util') : globalThis.U;
  const FPS = 30;
  const FORMAT = U.pickFormat('9:16');
  const [W, H] = U.formatSize(FORMAT);
  const SAFE = U.safeArea(W, H);
  const DURATION = 68.2;
  // Startzeiten der Sprachzeilen (Sekunden)
  const VO = { v01: 0.2, v02: 3.8, v03: 7.0, v04: 10.8, v05: 14.5, v06: 18.8, v07: 24.8, v08: 29.3, v09: 32.5, v10: 37.6, v11: 41.6, v12: 44.5, v13: 50.2, v14: 53.0, v15: 56.0 };
  const SCORE = { FPS, FORMAT, W, H, SAFE, WIDE: false, DURATION, VO, markers: { hook: 0, endcard: 62 } };
  if (node) module.exports = SCORE; else globalThis.SCORE = SCORE;
})();
