import json,numpy as np,soundfile as sf
from kokoro_onnx import Kokoro
k=Kokoro('kokoro-v1.0.onnx','voices-v1.0.bin')
# id, text, speed, gap before (s)
L=[('a',"I sneezed... in the middle of my exam!",1.2,0.05),
('b',"Desks. Chairs. My teacher. Everything took off!",1.2,0.35),
('c',"But I held that sneeze in all day.",1.2,0.35),
('d',"So gravity didn't come back!",1.15,0.15),
('e',"We flew right through the roof!",1.2,0.3),
('f',"Now the whole town was stuck in the sky.",1.2,0.8),
('g',"My teacher screamed, FIX IT!",1.2,0.35),
('h',"Only one thing turns gravity back on. A second sneeze.",1.18,0.35),
('i',"But my nose felt totally fine.",1.15,0.3),
('j',"So she shoved a giant flower in my face.",1.2,0.3),
('k',"Ah... Ah...",0.85,0.35),
('l',"Gravity came back... while we were a mile up!",1.2,1.25),
('m',"We were falling so fast!",1.25,0.3),
('n',"And one inch from the ground...",1.05,0.35),
('o',"a baby sneezed.",1.0,0.7)]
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
