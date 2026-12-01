# fennixol – Regeln für jedes neue Video (verbindlich, Stand 2026-12-02)

Grund: Hook von Video 1 war stark, die Folgen danach wurden nur zu ~4 % bis zum Ende geschaut.
Ziel: mehr Spannung, stärkerer Hook, besserer Abspann/Cliffhanger, höhere Abschlussrate.

## Länge & Tempo
- 18–24 s (nie über 25 s). 8–10 Sprecher-Zeilen, jede max. 9 Wörter. Sprechtempo 1.2–1.25.
- Alle 3–4 s ein neuer Reiz (Schnitt, Kamerafahrt, neuer Einsatz/Gefahr). Keine ruhigen Erklär-Szenen.

## Hook (0–2 s)
- Frame 0 = der absurdeste Moment, sofort Bewegung/Effekt, SFX-Schlag in den ersten 0.3 s, kein Fade-in.
- Erste gesprochene Zeile max. 7 Wörter, nennt die Regel + sofortige Konsequenz ("In this town, X… and I just did X!").
- Große Hook-Schrift im Bild (erste 1.5 s). Hook muss ohne Vorwissen verständlich sein (jede Folge eigenständig).
- Nichts verdeckt das Hauptmotiv im ersten Frame (Video 5: Schnuller verdeckte das Gesicht = Fehler).

## Spannung
- Ein klares Ziel + Zeitdruck (Countdown/HUD), Einsatz steigt in jeder Zeile (Escalation).
- Offene Frage früh stellen ("Will he make it?"), Auflösung erst im letzten Drittel. Mitte: Hindernis/Rückschlag.
- HUD nur wenn es Spannung bringt (Timer, Meter), nicht als Dauerdeko.

## Abspann & Cliffhanger
- Erst die Pointe der Folge (Twist), dann in den letzten 1.5 s ein NEUER Schock-Cliffhanger als Bild + gesprochene Frage.
- Kein dunkler Endcard von 3 s. Max. 1 s "PART X TOMORROW"-Balken, eingeblendet ÜBER der laufenden Aktion; Video endet auf Freeze-Frame/Action.
- Letzter Frame führt optisch in den ersten Frame zurück (Loop), damit Wiederholungen zählen.
- Jede Folge funktioniert allein; der Cliffhanger ist Bonus, kein Pflichtwissen.

## Selbstprüfung vor dem Posten (Schwachstellen selbstständig beheben, nicht nachfragen)
1. Stills bei 0.0/0.3/1.0 s ansehen: Hook-Frame stark, nichts verdeckt, Text lesbar?
2. Gibt es eine Sekunde ohne neuen Reiz? Wenn ja kürzen/umbauen.
3. Ist die Länge <= 25 s? Endcard <= 1 s? Pointe + Cliffhanger drin?
4. Ton: ca. -14 LUFS, Stimme klar über SFX.
5. Erst dann rendern/posten.
Technik: fennixol-src/ep5 (three.js + kokoro + sfx.py + render.py), als Vorlage nach ep<N+1> kopieren.
Modelldateien kokoro-v1.0.onnx + voices-v1.0.bin von github.com/thewh1teagle/kokoro-onnx Release model-files-v1.0 laden (nicht committen).
Rendern in 4 parallelen Teilen (render.py PORT vid A Z out.mp4), dann ffmpeg concat + mix.wav.
