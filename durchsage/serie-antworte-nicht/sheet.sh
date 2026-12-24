cd $(dirname "$0"); node render.js $1 --stills && ffmpeg -v error -y -pattern_type glob -i "out/s$1_*.jpg" -vf scale=270:-2,tile=7x2 -frames:v 1 out/sheet$1.png
