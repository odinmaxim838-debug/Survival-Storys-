// SKRIPT — "Der Staudamm" Nacht 7 ("Die Hand"). Abstimmung Nacht 6: Gleichstand A (Hand nehmen) / B (nach oben rennen) -> beides passiert.
(function () {
  const BEATS = [
    { id: 'k01', scene: 'hand',    n: 1, cap: 'IHRE *HAND* WAR WARM', gap: 0 },
    { id: 'k02', scene: 'hand',    n: 1, cap: 'SIE IST SEIT *3 JAHREN* TOT', gap: 0.08 },
    { id: 'k03', scene: 'flood',   n: 1, cap: 'DANN ZOG SIE MICH *UNTER WASSER*', gap: 0.1 },
    { id: 'k04', scene: 'stairs',  n: 3, cap: '*RENN!*|*200* STUFEN NACH OBEN|HINTER MIR DAS *WASSER*', gap: 0.1 },
    { id: 'k05', scene: 'radio',   n: 2, cap: 'OBEN: *3:02*. DAS FUNKGERÄT|ALLES *VON VORN*', gap: 0.1 },
    { id: 'k06', scene: 'tally',   n: 2, cap: 'AN DER WAND: *143* STRICHE|DER LETZTE IST NOCH *NASS*', gap: 0.1 },
    { id: 'k07', scene: 'helmets', n: 2, cap: 'NEBEN DEM FUNK: *9 HELME*|AUF JEDEM STEHT *MEIN NAME*', gap: 0.1 },
    { id: 'k08', scene: 'mirror',  n: 2, cap: 'IM FENSTER STEHEN *NEUN* VON MIR|UND ALLE *ZÄHLEN* MIT', gap: 0.1 },
    { id: 'k09', scene: 'kitchen', n: 1, cap: '*DU BIST ZUM ZEHNTEN MAL HIER*', gap: 0.1 },
    { id: 'k10', scene: 'hand',    n: 1, cap: 'SIE HÄLT MIR MEINEN *HELM* HIN', gap: 0.1 },
    { id: 'k11', scene: 'clock',   n: 1, cap: 'DIE UHR SPRINGT AUF *3:12*', gap: 0.1 },
    { id: 'k12', scene: 'flood',   n: 1, cap: 'DAS *WASSER* IST SCHON DA', gap: 0.1 },
    { id: 'k13', scene: 'ask',     n: 6, cap: 'WAS TUST *DU*?|*A:*|IHR DEN HELM GEBEN|*B:*|DIE LAMPE ANMACHEN|SCHREIB *A* ODER *B* IN DIE KOMMENTARE', gap: 0.3 },
  ];
  const API = { BEATS, CUTS: [], SERIES: 'NACHT 7', TAIL: 2.0 };
  if (typeof module !== 'undefined') module.exports = API; else globalThis.SCRIPT = API;
})();
