# ep20 = VORLAGE für neue "In this town"-Folgen (Stand 27.12.2026)
Maxims bestätigter Look: Tag am Anfang, Neon-Abend ab der Schuldfrage. Figuren v3 mit Haarsträhnen, Gesichtern, Kleidung. Beispiel-Folge: SORRY is banned (50,3 s).

## Dateien
- look-tag/, look-neon/: Welt, Orte, 12 Effekte. NICHT zurück auf ep19 (alter, blasser Look).
- faces.js, hair.js, body.js: Figuren. Eigene Figuren, keine Kopie echter Avatare.
- main.js: Szenen der Folge. Das ist der Teil, der je Folge neu geschrieben wird (Figurenliste und Hilfsfunktionen oben behalten).
- fetch.py (Stimmen laden) -> vo.py (Timing) -> build.py (day/ und night/ bauen) -> film_stills.py / lineup.py (Standbilder) -> run.py (Render) -> sfx.py (Ton).

## Neue Folge
1. Ordner nach ep<N+1> kopieren, `npm ci`, `pip install --break-system-packages soundfile numpy scipy`.
2. Stimme: je Satz 1 Generierung. IDs in fetch.py (P), vo.py (G) und main.js anpassen. `python3 fetch.py <Datei>`; `python3 vo.py`.
3. main.js schreiben, `python3 build.py`.
4. Standbilder: `cd day && python3 film_stills.py 8101 1.0 2.9 5.4` (Port, dann Sekunden), Neon-Teil genauso in night/.
5. scr.jpg = Bild auf der Live-Leinwand; bei neuer Folge aus einem eigenen Standbild neu schneiden (1080x517) oder Szene weglassen.
6. run.py: E = erster Neon-Frame, N = Gesamtframes (total*30). Startet 2 Prozesse, setzt nach Abbruch fort (seg/). Mit nohup starten, im Vordergrund warten.
7. `python3 sfx.py` (Zeitpunkte über W('satz',wort)); Musik-Datei in sfx.py nach MUSIC.md wechseln. Ziel -13 bis -14 LUFS.
8. seg/*.mp4 per concat zusammensetzen, mix.wav dazu, crf 20, maxrate 9M (Datei unter ca. 50 MB).

## SORRY fertigstellen (alles da, nur noch rendern)
`npm ci && python3 stimmen.py && python3 vo.py && python3 sfx.py && python3 build.py`, dann `mkdir -p seg; nohup python3 run.py > run.log 2>&1 &` (1.509 Bilder, ca. 65 Min.), danach Schritt 8. timing.json muss total 50.303 zeigen. Keine neue Stimme erzeugen.

## Licht und Linien (29.12.2026, gemessen und getestet)
- Tag-Straße ist jetzt heller (0x7c7f90) und spiegelt weniger: Schatten sichtbar, dunkle Hosen heben sich ab. Nicht zurück auf fast schwarzen Asphalt.
- Sonne im Tag-Look bei (+24, 46, +42) lassen. Getestet: Seitenlicht legt den Schatten der Häuser auf die Gesichter, sieht billig aus.
- Jede neue Kulisse: Boden mittelhell, Figur wirft sichtbaren Schatten, Gesicht im Licht.
- Neon-Teil: farbige Lichter nicht auf Gesichter knallen (rote Flecken bei den Polizisten in SORRY, Sek. 43): dort Intensität senken.
- Vor dem Rendern messen: `python3 ../licht.py video.mp4 [start ende]`. SORRY Tag: Sättigung 53, Kontrast 0,24, ausgebrannt 1,3 %. Ziel: Sättigung ab 50, Kontrast ab 0,23, ausgebrannt unter 1,5 %.
