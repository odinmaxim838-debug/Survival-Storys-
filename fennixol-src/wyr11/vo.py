import json,numpy as np,soundfile as sf
W=json.load(open('words.json'))
# id, text, gap before (s). Kurzformat WYR #9 (ElevenLabs Adam, tempo 1.25). 'fin' wird nicht mehr gesprochen (Outro-Karte stumm mit Glocke).
L=[('hook',"Mars forever, or ten thousand feet underwater forever?",.05),
('cta',"Comment A or B!",.08),
('rh1',"Round two gets personal. Wait for the number.",.08),
('r1w',"A hundred forty million miles from home. Or ten thousand feet down.",.3),
('br',"What did you pick? Round two.",.12),
('r2q',"Five brutal truths from the people closest to you, or only nice words from everyone, forever? Would you really?",.1),
('r2w',"Five truths to your face. Or eighteen thousand, two hundred fifty nice words in fifty years, true or not.",.4),
('rh3',"Now pick your side. Comment A or B.",.25),
('pun',"Mars, or the deep. Five truths, or nice words. Which would you pick? Tell us in the comments.",.2)]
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
