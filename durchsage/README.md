# Die Durchsage (KI Survival Storys)

Hier liegen die Projektquellen der Horror-Serie, damit der Abend-Lauf sie findet.

Erwartet (ohne out/, node_modules, Zwischenframes):
- durchsage-t2/ (Teil 2: timeline.js, film.js, world.js, score.js, audio.py, assets/)
- zombie-durchsage/ (Teil 1)
- film.teil1.js
- assets/song.mp3

Fertige Videos liegen in videos/die-durchsage-teil-1.mp4 und -teil-2.mp4.

## Stand 21.12.2026 (Arbeitsordner gingen verloren)
Gerettet in src/: world.js (Teil-2-Version mit buildRoof/buildFlat/buildHall/buildApartment), figures.js (2D-Figuren),
figures3d.js (alte 3D-Figuren, NICHT mehr für Figuren benutzen), film.teil1.js (Film von Teil 1 als Muster). assets/song.mp3 = Lied des Nutzers.
Engine: animation-studio-Skill neu scaffolden (scripts/new-project.js --format 9:16), dann diese Dateien hineinkopieren.
Ab jetzt: nach jedem Teil den kompletten Projektordner (ohne out/, node_modules) nach durchsage/t<N>/ committen.

## VERBINDLICHER LOOK (Nutzer, 24.12.2026): jede Folge sieht gleich aus
Vorbild: referenz/stil-vorbild-teil-3.mp4. Vorlage zum Weiterbauen: t5/ (film.js, figures.js, render.js).
3D-Räume (three.js) + flache 2D-Figuren als Sprites (Ben aus figures.js, Anna in film.js), Untertitel Anton weiß/gelb,
HUD gelbe Uhrzeit + Ort, Handy mit Daumen und blauem Ärmel, Endkarte dunkelrot "DIE / DURCHSAGE / TEIL N".
t4/ hat den FALSCHEN Look, nicht als Basis nehmen. Vor der Abgabe Standbilder neben das Vorbild legen.
Rendern: node render.js --stills=1,5 | --range=a,b --out=out/p.mp4 ; Ton: audio.py.
