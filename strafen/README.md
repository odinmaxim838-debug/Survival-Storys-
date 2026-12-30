# Strafen-Serie (KI Survival Storys)

- `engine/`: 3D-Modelle, Comic-Shader, Render-Skript. Figuren in `chars2.js`, Schurke ist Nr. 4 (Direktor, oranger Anzug).
- `folge-1/`: Ablauf (`main.js`), Untertitel und Anzeigen (`hud.js`), Ton (`audio.py`), Stimmen, Mundbewegung (`env.json`), fertige Tonspur.
- Fertiges Video: `videos/strafen-1-wassertropfen.mp4` (57,4 s).

- `folge-2/`: Die sinnlose Kurbel (58,4 s). Neue Modelle in `kurbel.js`: stehender Direktor mit Gelenkarm, Kurbelmaschine mit Zähler, Sandtrommel, Besucher vom Mond. Video: `videos/strafen-2-kurbel.mp4`.

Bauen: `cd engine && bash bauen.sh ../folge-1 57.4` (ca. 10 Min. auf 2 Kernen).
Nur Standbilder: `bash bauen.sh ../folge-1 57.4 still 3.3,48.2`

Regeln: siehe EmpyyVerse Kern, Eintrag `survival-storys-strafen-format`.
