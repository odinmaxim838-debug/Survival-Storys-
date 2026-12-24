# NEUE REGELN (Nutzer, 2026-12-17, gelten fuer jede neue Folge)
- Held-Look: gilt der neue Look aus fennixol-src/ep11/film.js (keine Clownsnase, Anime-Gesicht, kurze braune Haare). Nutzer wollte nur Gesicht/Nase fixen; Blaues Shirt bleibt.
- Story: echter, ueberraschender Twist (nicht "sie wusste es schon"), mehr Action und Szenenwechsel (Orte wechseln, Verfolgungen, Missgeschicke, nie nur Standbild mit Sprechblasen), mehr Humor/absurdere Regeln.
- Locations: SCHULE und ZUHAUSE (Klassenzimmer, Flur, Pausenhof, Wohnzimmer, Kueche, Zimmer) neu bauen, nicht nur die Strasse.
- Ende: der Crush erwidert die Zuneigung am Ende (sie liebt ihn auch) - aber ueber einen echten Twist, nicht vorhersehbar.
- Video 023 bleibt online (Nutzer will es nicht loeschen).

# Crush-Nebenfigur (fest, in jeder Folge identisch)
Name: Lily
Look (Engine: avatar({id:'lily',...}) in film.js): Anime-Gesicht (grosse Augen, Wangen-Rouge), sehr langes dunkles Haar (0x0c0a10) mit Pony und langen Straehnen,
weisse Bluse mit dunklem Blazer (0x15151c) und Krawatte, Rock/Hose hautfarben-karamell (0xe0a878) mit weissen Kniestruempfen, Hautton 0xd9a272.
Held: blaues Shirt, rotes Stirnband. Running Gags: Mia (redet ununterbrochen), Buergermeister (Krone, Schlüssel), Elefant Gary.
Folgen: ep9 "Mail is read out loud" (Happy End: Lily hat auch einen Zettel geschickt).
ep10 "Flower in sixty seconds" (Video 021): Lily bekommt die Blume ueber den Hund (Happy End, Mayor-Rivale mit Riesenstrauss, Gary frisst ihn). Neue Props: Blume (hero), Hund, Strauss.
ep11 "Speakers shout your secrets" (Video 023): Hero muss Lily in 40 s etwas sagen, Stadtlautsprecher bruellt alles. Lily wusste es schon (Mia hat es ihr erzaehlt), sagt "I like you too" ueber den Lautsprecher (Happy End, peinlich-suess). Neue Props: Lautsprecher-Mast, Eimer, Schallringe, Zuschauer-Menge.

NEUE VORGABEN (User 2026-12-17, nach Folge 021: "tote Storys, Main Character sieht Muell aus"):
- Hero-Look neu (Basis ab fennixol-src/ep11, kopiere ep11 statt ep10): kurze braune Haare mit Pony, KEIN rotes Stirnband, KEINE rote Nase, Anime-Gesicht. Blaues Shirt bleibt.
- Storys: mehr Action und Humor, wilde Gags/Chaos/Slapstick statt Aufzaehlung (Schritt 1,2,3). Echtes, komisches Szenario in der SCHULE (absurde Schulregel/Situation), Dialoge zwischen den Figuren.
- Ende: der Crush (Lily) will am Schluss AUCH den Hauptcharakter (sie macht den Schritt / gesteht zuerst) - suess, kein Kuss.
- Soundeffekt "core" nie benutzen.
ep12 "The bell rings when you lie" (Video 025, Schule: Klassenzimmer + Flur): Lily fragt, ob er jemanden mag; bei jeder Luege klingelt es (LIES-Zaehler, 60-s-Klassen-Timer), Flucht in den Flur, Crash mit Buergermeister und Gary. Twist: Mia hat die ganze Zeit eine Handglocke hinter dem Ruecken, Lily hat sie mit 5 Dollar bezahlt; Lily sagt "not at all" (DING!) und gesteht dann (Happy End, suess). Neue Props: Klassenzimmer (Tafel, Pulte, Kinder), Flur (Spinde, NO RUNNING), Handglocke. Ton: ElevenLabs Adam, +2 Halbtoene, atempo 1.1 (75 s). Musik: fallen-down.

# REHOOK-REGEL (User 2026-12-19, gilt fuer jede neue Folge)
Rehooks = mehrere Mini-Hooks im Video, damit die Aufmerksamkeit nicht abfaellt. Zusaetzlich zum Start-Hook (Sekunde 0):
- Alle 8-12 s ein Rehook: neue Frage, Gefahr, Enthuellung oder Wendung (z.B. "Und dann klingelte es nochmal.", "Das war nicht das Schlimmste.", "Aber er wusste nicht, wer zuschaut.").
- Jeder Rehook hat Ton + Bild-Beat gleichzeitig: Kamera-/Szenenwechsel, SFX (riser/whoosh/impact, nie "core"), kurzer Untertitel-Akzent in Farbe.
- Ein Rehook bei ca. 15-20 s (hier fallen die meisten ab) und einer bei ca. 40 s, plus Twist in den letzten 10 s.
- Nach jedem Rehook wird die vorige Frage nicht sofort geloest, sondern eine neue geoeffnet (Open Loop), bis zum Twist.
- Im .txt der Folge unter "Rehooks:" die Zeitstempel + Text auflisten (Pflicht), und in hooks.txt die Rehooks mit 1-10 bewerten (nur >=8 nutzen).
ep13 "Give your crush what you hold" (Video 028, Schule-Flur): Regel: du musst deinem Crush geben, was du in der Hand haelst. Hero haelt einen stinkenden Fisch, Lily kommt in 10 s (HUD-Countdown). Tausch mit Mia (Cupcake), Gary frisst den Cupcake, Hero schnappt die Krone des Buergermeisters, Verfolgung, bei 0 s gibt er Lily die Krone. Twist: der Fisch ist Lilys vermisstes Haustier Bubbles (Mia hat ihn); Lily gibt ihm im Gegenzug ihre Hand (Happy End). Neue Props: Fisch, Cupcake, Krone als Item (Items folgen Haenden). Ton: ElevenLabs Adam +2 Halbtoene (71 s), Musik lost-woods-slowed. Build: engine.js+env.js+cast.js+main.js -> film.js (cat).

# LOVESTORY-REGEL (User 2026-12-20, nach Folge 028 "zu schwach", gilt fuer jede neue Folge)
- Jede Folge ist eine echte LOVESTORY in 60-90 s: Der Hero will Lily wirklich (klares Verlangen), etwas steht zwischen den beiden (Angst, Missverstaendnis, Nebenbuhler, Regel), die Spannung steigt, am Ende gibt es einen emotionalen Moment (suess, peinlich oder bittersuess, nicht nur Gag).
- Gefuehl vor Slapstick: Gags duerfen die Beziehung nie ersetzen. Keine reine Gegenstands-Kette (Fisch->Cupcake->Krone war zu beliebig).
- Lily redet selbst (eigene Zeilen/Dialog mit dem Hero, nicht nur Erzaehler) und hat einen eigenen Wunsch/ein eigenes Geheimnis.
- Der Twist muss sich auf die Beziehung der beiden beziehen (z. B. sie empfindet schon laenger dasselbe, ein Missverstaendnis loest sich, ein Opfer des Heros wird sichtbar), nicht aus dem Nichts kommen (Fisch = Lilys Haustier war beliebig).
- Stadtregel-Hook bleibt, aber die Regel muss die Gefuehle der beiden erzwingen/offenlegen.
ep13 (Video 028) gilt als schwach; bleibt online.

## Rendern (Nutzer 23.12.2026)
IMMER alle 12 Effekte aus fennixol-src/RENDER.md (Modul fx.js) verwenden.

## Feste Regel (Maxim, 24.12.2026, hoechster Vorrang fuer Crush-Folgen inkl. Dig-a-Museum-Story)
- Kein Timer/Countdown als Standard.
- Jede Folge: (1) Rehooks als offene Fragen, eine nach der anderen; (2) eine Verschwoerung, die Stueck fuer Stueck aufgedeckt wird; (3) etwas absurd Lustiges.
