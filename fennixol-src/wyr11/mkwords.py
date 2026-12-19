# ElevenLabs words -> words.json; internal silences >0.28 s shortened to 0.14 s, then atempo
import json,subprocess,re,numpy as np,soundfile as sf
TEMPO=1.25;SR=44100;MAXS=.28;KEEP=.14
R=json.load(open('rawwords.json'));W={}
for k,v in R.items():
    subprocess.check_call(['ffmpeg','-loglevel','error','-y','-i',f'mp3/{k}.mp3','-ar',str(SR),'-ac','1',f'mp3/{k}_raw.wav'])
    a,_=sf.read(f'mp3/{k}_raw.wav')
    # silence detect on 10 ms rms
    h=int(.01*SR);n=len(a)//h;rms=np.sqrt((a[:n*h].reshape(n,h)**2).mean(1));sil=rms<0.008
    segs=[];i=0   # (start_s,end_s) silences
    while i<n:
        if sil[i]:
            j=i
            while j<n and sil[j]:j+=1
            if (j-i)*.01>MAXS and i>0 and j<n:segs.append((i*.01+.04,j*.01-.04))   # keep 40 ms each side
            i=j
        else:i+=1
    out=[];pos=0;cuts=[]   # cuts: (orig_start, removed_len)
    for s,e in segs:
        cut=(e-s)-KEEP
        if cut<=0:continue
        out.append(a[int(pos*SR):int(s*SR)]);out.append(a[int(s*SR):int((s+KEEP)*SR)]);pos=e;cuts.append((s+KEEP,cut))   # silence from s+KEEP..e removed
    out.append(a[int(pos*SR):]);b=np.concatenate(out);sf.write(f'mp3/{k}_c.wav',b,SR)
    def mp(t):return t-sum(c for s,c in cuts if t>=s+c)-sum(max(0,t-s) if s<t<s+c else 0 for s,c in cuts) if False else t-sum(min(c,max(0,t-s)) for s,c in cuts)
    ws=[(w,mp(s),mp(e)) for w,s,e in v if not re.match(r'^\[.*\]$',w)]
    W[k]=[[w,round(s/TEMPO,3),round(e/TEMPO,3)] for w,s,e in ws]
    subprocess.check_call(['ffmpeg','-loglevel','error','-y','-i',f'mp3/{k}_c.wav','-af',f'atempo={TEMPO}','-ar','44100','-ac','1',f'mp3/{k}.wav'])
    print(k,round(len(a)/SR,2),'->',round(len(b)/SR/TEMPO,2),'cuts',len(cuts))
json.dump(W,open('words.json','w'))
