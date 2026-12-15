#!/usr/bin/env python3
"""Musikbett bauen: bed.py <track.mp3> <dauer_s> <out.wav> [start_s=0] [lufs=-34]
Schneidet ab start_s, loopt bei Bedarf (2 s Crossfade), 1.5 s Fade-in, 2.5 s Fade-out,
normalisiert auf lufs (Stimme liegt ca. bei -16 LUFS => Musik ~18 dB darunter)."""
import subprocess, sys, json
trk, dur, out = sys.argv[1], float(sys.argv[2]), sys.argv[3]
start = float(sys.argv[4]) if len(sys.argv) > 4 else 0.0
lufs = float(sys.argv[5]) if len(sys.argv) > 5 else -34.0
L = float(subprocess.check_output(['ffprobe','-v','error','-show_entries','format=duration','-of','csv=p=0',trk]))
avail = L - start
src = ['-ss', str(start), '-i', trk]
loop = avail < dur + 0.1
if loop: src += ['-ss', str(start), '-i', trk]
if avail >= dur + 0.1:
    flt = f"[0:a]atrim=0:{dur},asetpts=N/SR/TB"
else:  # loopen: Segment 2x mit 2 s Crossfade
    flt = f"[0:a][1:a]acrossfade=d=2,atrim=0:{dur},asetpts=N/SR/TB"
flt += f",afade=t=in:d=1.5,afade=t=out:st={dur-2.5}:d=2.5,loudnorm=I={lufs}:TP=-3:LRA=7,aresample=44100,aformat=sample_fmts=s16:channel_layouts=stereo[o]"
subprocess.check_call(['ffmpeg','-v','error','-y']+src+['-filter_complex',flt,'-map','[o]',out])
print('ok', out)
