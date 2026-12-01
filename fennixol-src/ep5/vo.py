import json,numpy as np,soundfile as sf
from kokoro_onnx import Kokoro
k=Kokoro('kokoro-v1.0.onnx','voices-v1.0.bin')
# id, text, speed, gap before (s)
L=[('a',"The baby sneezed. And gravity turned off AGAIN!",1.2,0.05),
('b',"Everyone floated away. The baby just giggled.",1.2,0.35),
('c',"I screamed, WHO ARE YOU?!",1.2,0.35),
('d',"He pointed at a giant sign.",1.15,0.4),
('e',"BABY MAYOR.",1.0,0.35),
('f',"The mayor of this town... is a baby!",1.15,0.4),
('g',"His sneezes switch gravity off.",1.2,0.3),
('h',"Only his pacifier keeps gravity on.",1.18,0.35),
('i',"And it was floating away!",1.25,0.3),
('j',"I flew after it as fast as I could!",1.25,0.35),
('k',"I jammed it back in his mouth.",1.2,0.3),
('l',"Gravity came back. Super softly.",1.1,0.6),
('m',"The baby smiled... and pointed at me.",1.1,0.5),
('n',"Now I'm the new mayor?!",1.1,0.5)]
t=0;out=[];buf=[]
for i,x,s,g in L:
    a,sr=k.create(x,voice='am_michael',speed=s,lang='en-us')
    nz=np.where(np.abs(a)>0.012)[0];a=a[max(0,nz[0]-400):nz[-1]+1500]
    t+=g;d=len(a)/sr;out.append(dict(id=i,text=x,start=round(t,3),end=round(t+d,3)));buf.append((t,a));t+=d
total=t+3.4
mix=np.zeros(int(total*sr),np.float32)
for st,a in buf:
    p=int(st*sr);mix[p:p+len(a)]+=a
sf.write('vo.wav',mix,sr)
json.dump(dict(total=total,lines=out),open('timing.json','w'))
open('timing.js','w').write('window.TIMING='+json.dumps(dict(total=total,lines=out)))
for o in out:print(o)
print(total)
