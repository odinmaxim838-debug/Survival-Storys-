# Render-Regel (verbindlich, Nutzer 23.12.2026): diese 12 Effekte bei JEDEM Rendern

| # | Effekt | Umsetzung (ep16/fx.js, wird mit ep<N> mitkopiert) |
|---|---|---|
| 01 | Procedural Noise | kachelbare FBM-Textur, Farbsprenkel auf allen Materialien |
| 02 | Normal Mapping | Normalen aus derselben Noise-Textur (RG) |
| 03 | Roughness Map | Rauheit variiert ueber B-Kanal |
| 04 | Ambient Occlusion | Screen-Space-AO im Tiefen-Pass |
| 05 | Soft Shadows | PCFShadowMap, sun.shadow.radius 4.5 |
| 06 | Subsurface Scattering | Wrap-Licht + Durchschein auf Hautfarben (Set SKIN) |
| 07 | Planar Reflection | mirror(w,d,x,y,z,parent,staerke) pro Boden |
| 08 | Water Caustics | fxWater(scene,i,x,z,r): Pfuetzen mit Lichtmustern |
| 09 | Fresnel Rim Light | Kantenlicht, Figuren staerker als Umgebung |
| 10 | Volumetric Fog | Raymarch: Bodennebel + Lichtschaechte |
| 11 | Emissive Bloom | UnrealBloom, Lichtquellen (Set EMIT) ueber 1.0 |
| 12 | ACES Tone Mapping | renderer.toneMapping + OutputPass |

## Bei jeder neuen Folge
- build.sh muss fx.js enthalten; rendern immer ueber FXR=makeFX(scene,cam,[figuren]) und FXR.render(t), nie composer.render() direkt.
- Jeder neue Ort: mirror() auf den Boden. Jede Folge: mindestens ein Wasserelement mit fxWater() (Regen, Pfuetze, Brunnen, Aquarium).
- Neue Hautfarben in SKIN, neue Lichtquellen-Farben in EMIT eintragen.
- Zeitbedarf (2 Kerne, 2 parallele Teile): ca. 1 s pro Frame, 84 s Video ca. 42 Min. Rendern deshalb frueh starten.
