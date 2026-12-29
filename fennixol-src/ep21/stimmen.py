# mp3/*.mp3 -> mp3/*.wav mit Tonlage (Held +2 Halbtoene, Buergermeister 'k' -3), ohne neuen Download
import glob,subprocess,os
for f in sorted(glob.glob('mp3/*.mp3')):
    i=os.path.basename(f)[:-4];r=2**((-3 if i in('k','m') else 2)/12)
    subprocess.run(['ffmpeg','-loglevel','error','-y','-i',f,'-ac','1','-af',f'aresample=44100,asetrate={int(44100*r)},aresample=44100,atempo={1/r:.4f}',f'mp3/{i}.wav'],check=True)
