import json,numpy as np,soundfile as sf
W=json.load(open('words.json'))
# id, text, gap before (s). Kurzformat WYR #10 (ElevenLabs Adam, tempo 1.25). 'fin' wird nicht mehr gesprochen (Outro-Karte stumm mit Glocke).
L=[('hook',"Thirty days in total darkness, or total silence?",.05),
('cta',"Comment A or B!",.08),
('rh1',"Round two gets personal. Wait for the number.",.08),
('r1w',"Seven hundred twenty hours of pitch black. Or seven hundred twenty hours of silence.",.3),
('br',"What did you pick? Round two.",.12),
('r2q',"Everyone you know reads your last hundred messages, or ten years of photos vanish forever? Would you really?",.1),
('r2w',"A hundred messages, read out loud. Or three thousand, six hundred fifty days of photos, gone.",.4),
('rh3',"Now pick your side. Comment A or B.",.25),
('pun',"Darkness, or silence. Your messages, or your photos. Which would you pick? Tell us in the comments.",.2)]
t=0;out=[];buf=[];SR=44100
for i,x,g in L:
    a,sr=sf.read(f'mp3/{i}.wav');assert sr==SR
    nz=np.where(np.abs(a)>0.01)[0];lead=max(0,nz[0]-300);a=a[lead:nz[-1]+2500]
    t+=g
    d=len(a)/sr;off=lead/sr
    ws=[dict(w=w,s=round(t+s-off,3),e=round(t+e-off,3)) for w,s,e in W[i]]
    out.append(dict(id=i,text=x,start=round(t,3),end=round(t+d,3),words=ws));buf.append((t,a));t+=d
total=out[-1]['end']+.5+1.5
mix=np.zeros(int(total*SR),np.float32)
for st,a in buf:
    p=int(st*SR);mix[p:p+len(a)]+=a
sf.write('vo.wav',mix,SR)
open('timing.js','w').write('window.TIMING='+json.dumps(dict(total=total,lines=out)))
for o in out:print(o['id'],o['start'],o['end'])
print('total',total)
