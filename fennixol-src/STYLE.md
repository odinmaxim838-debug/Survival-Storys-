# fennixol – Regeln für jedes neue Video (verbindlich, Stand 2026-12-05)

Serie "In this town…" und der Roblox-3D-Stil sind beendet (Nutzer: "Tote Serie", "Roblox Style weg").
Neues Format: "3 Türen" – jede Folge ist abgeschlossen, keine Teile, keine Cliffhanger-Serie.

## Look
- 2D, dunkles, cleanes, modernes Theme (fast schwarz, Neon-Akzente, Montserrat). Flache weisse Figur. Kein Roblox, kein 3D.
## Ablauf (20–25 s)
1. Schneller Hook ab Frame 0 mit SFX-Schlag: "2 doors kill you. 1 gives you $3,000,000."
2. "Pick your door. Comment it now!" + kurzer sichtbarer Countdown (ca. 4 s), Einblendung "COMMENT 1, 2 OR 3".
3. Zwei tödliche Türen: Tür fällt zu und ist verriegelt, KEIN Ausweichen/Entkommen. Wer sie wählt, ist eliminiert. Ohne Blut/Gore.
4. Gewinnertür: $3,000,000.
5. Auflösung "Did you survive? Comment your door", letzter Frame fuehrt in den ersten zurueck.
## Abwechslung pro Folge
- Neue Fallen (nicht wie in der letzten Folge: Laser, Stachel-Decke), Gewinnertuer wechseln, Reihenfolge der Aufloesung: Gewinner zuletzt.
## Selbstpruefung
- Stills ansehen (Hook-Frame, Countdown, jede Falle, Gewinn, Ende): Text lesbar, nichts verdeckt. Laenge <= 25 s. Ton ca. -14 LUFS.
## Technik
- Vorlage: neuester Ordner fennixol-src/door<N> (door2 = erste Folge), nach door<N+1> kopieren: film.js (Canvas 2D), vo.py (kokoro), sfx.py, render.py.
- npm ci; pip install kokoro-onnx soundfile. Modelle kokoro-v1.0.onnx + voices-v1.0.bin von github.com/thewh1teagle/kokoro-onnx Release model-files-v1.0 (nicht committen).
- python3 vo.py && python3 sfx.py; render.py PORT vid A Z out.mp4 in 2 parallelen Teilen, concat + mix.wav; mix ist leiser als -14 LUFS: volume=+2.6dB,alimiter=limit=0.84.
