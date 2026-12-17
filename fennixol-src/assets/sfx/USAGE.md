# SFX-Einsatz (aus den Referenzvideos, Stand 15.12.2026)
Dateien: WAV (16-bit, 44,1 kHz, stereo) in diesem Ordner, MP3 in mp3/. Alle Spitze ca. -3 dBFS.
| Moment im Video                                   | Datei                         | Timing |
|---------------------------------------------------|-------------------------------|--------|
| Hook (erstes Wort/Titel erscheint, Sekunde 0)     | bass-impact                   | auf den ersten Frame |
| Starke Aussage / Statement / Pointe-Satz          | KEIN core (User 2026-12-17: core nie benutzen); stattdessen pop-1/pop-2 oder nichts | - |
| Unerwartete Enthuellung / Twist                   | among-us-sus (+ riser davor)  | Sus-Ton auf den Reveal-Frame |
| Spannungsaufbau / Countdown / Aufloesung kommt    | riser (4-5 s)                 | Riser ENDET exakt am Reveal/Beat |
| Szenenwechsel klein (Schnitt)                     | whoosh-swish                  | 0,1 s vor dem Schnitt |
| Szenenwechsel gross (neue Runde/Ort)              | whoosh-large                  | Ende des Whoosh = Schnitt |
| Foto-/Blitz-Schnitt                               | camera-flash                  | auf den Schnitt |
| Tech-/Sprung-Transition                           | glitch                        | auf den Schnitt |
| Text/Schluesselwort/Badge/Label poppt auf         | pop-1, pop-2 (abwechselnd), click fuer kleine UI | auf Erscheinen |
| Text tippt sich selbst                            | typing-digital (kurz) / typing-loop (lang) | solange getippt wird |
| Geld/Zahlen mit Geld (Counter, Gewinn)            | money                         | auf die Zahl |
| CTA / "Comment ..." / Outro-Karte                 | bell-ding                     | beim Erscheinen |
Regeln: max. 2 SFX gleichzeitig, im Schnitt hoechstens alle 2-3 s einer, nie ueber der Stimme (SFX ca. 6-8 dB unter Stimmspitze, Impact/Riser/Core darf lauter sein), kein SFX waehrend wichtiges Wort gesprochen wird (davor oder danach setzen).
Mix in sfx.py: Dateien laden (soundfile), per Zeitstempel (timing.js/Schnittzeiten) auf die Spur legen. Originale vom User: bell-ding, riser, among-us-sus, core (original/). Rest ist Ersatz und wird ersetzt, sobald der User weitere Originale liefert.

USER-REGEL (2026-12-17): Den Soundeffekt 'core' in KEINEM Video mehr einsetzen.
