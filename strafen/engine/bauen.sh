#!/bin/bash
# Aufruf aus strafen/engine:  bash bauen.sh ../folge-1 57.4
# Braucht: node, python3 (numpy scipy soundfile playwright), ffmpeg, Chromium fuer Playwright
set -e
F=$(cd "$1" && pwd); D=$2; E=$(cd "$(dirname "$0")" && pwd); W=${TMPDIR:-/tmp}/strafen-bau
rm -rf "$W"; mkdir -p "$W/out"; cp "$E"/*.{js,html,ttf,py,json} "$W/"; cp "$F"/*.{js,json} "$W/"; cp "$F"/stimmen/* "$F/audio.py" "$W/"
sed -i "s#../../fennixol-src#$E/../../fennixol-src#" "$W/audio.py"
cd "$W"; [ -d node_modules ] || npm install --silent
npx esbuild main.js --bundle --alias:@napi-rs/canvas=./shim.js --alias:three=./node_modules/three/build/three.module.js --define:process.env.NODE_ENV='"production"' --banner:js='window.process=window.process||{env:{},argv:[]};' --outfile=bundle.js --log-level=error
if [ "$3" = "still" ]; then python3 render.py still "$4"; echo "Bilder in $W/out"; exit; fi
python3 audio.py
ffmpeg -v error -y -i mix.wav -af "acompressor=threshold=-16dB:ratio=2:attack=12:release=120:makeup=3dB,loudnorm=I=-14:TP=-1.5:LRA=9" -ar 48000 mixn.wav
N=$(python3 -c "print(round($D*30))"); H=$((N/2))
python3 render.py vid 0 $H p1.mp4 & python3 render.py vid $H $N p2.mp4 & wait
printf "file p1.mp4\nfile p2.mp4\n" > l.txt
ffmpeg -v error -y -f concat -safe 0 -i l.txt -i mixn.wav -map 0:v -map 1:a -af "volume=2dB,alimiter=limit=0.74:level=false:attack=3:release=80,aresample=48000" -c:v libx264 -crf 22 -preset medium -maxrate 12M -bufsize 24M -pix_fmt yuv420p -c:a aac -b:a 192k -movflags +faststart "$W/fertig.mp4"
echo "FERTIG $W/fertig.mp4"
