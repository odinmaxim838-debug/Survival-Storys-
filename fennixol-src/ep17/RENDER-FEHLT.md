# ep17 FADE: nur noch rendern (Stand 24.12.2026)
Alles andere ist fertig: timing.js, komplette Tonmischung mit Stimme (mix.m4a, 69,625 s, lost-woods-slowed), Bilder geprueft.
Sekunde 14-33 wurde am 24.12. korrigiert (Mia, Buergermeister und Gary waren zu kurz im Bild). film.js NICHT zuruecksetzen.
1. npm ci
2. nohup python3 render.py 8111 vid 0 1045 part0.mp4 & nohup python3 render.py 8112 vid 1045 2089 part1.mp4 &  (ca. 35-45 Min., im Vordergrund in Schleifen unter 10 Min. warten)
3. concat part0+part1, mit mix.m4a muxen, H.264 ca. 4,5 Mbit/s (Datei ca. 40 MB, GitHub-Grenze 100 MB), 1080x1920, 30 fps, 2089 Frames
4. als videos/queue/fennixol-034-town-ignored-crushes-fade.mp4 ablegen (Texte liegen dort schon als .txt), pushen, posten
Keine neuen Stimmen erzeugen. Diese Datei danach loeschen.
