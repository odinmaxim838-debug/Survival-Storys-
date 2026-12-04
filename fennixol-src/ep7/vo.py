import json,numpy as np,soundfile as sf
from kokoro_onnx import Kokoro
k=Kokoro('kokoro-v1.0.onnx','voices-v1.0.bin')
# id, text, speed, gap before (s)
L=[('a',"In this town, moon sneezes launch houses!",1.24,0.05),
('b',"Mine is flying straight into space!",1.25,0.12),
('c',"Next sneeze in ten seconds!",1.22,0.12),
('d',"Only giant moon medicine can stop it.",1.25,0.12),
('e',"I grab the spoon and jump!",1.25,0.12),
('f',"But the moon won't open its mouth!",1.22,0.18),
('g',"So I yell: here comes the airplane!",1.22,0.18),
('h',"It swallowed it! No more sneeze!",1.22,0.3),
('i',"Uh oh. That was SLEEPY medicine.",1.2,0.15),
('j',"Is the moon falling on us?!",1.18,0.2)]
t=0;out=[];buf=[]
for i,x,s,g in L:
    a,sr=k.create(x,voice='am_michael',speed=s,lang='en-us')
    nz=np.where(np.abs(a)>0.012)[0];a=a[max(0,nz[0]-400):nz[-1]+1500]
    t+=g;d=len(a)/sr;out.append(dict(id=i,text=x,start=round(t,3),end=round(t+d,3)));buf.append((t,a));t+=d
total=t+0.8
mix=np.zeros(int(total*sr),np.float32)
for st,a in buf:
    p=int(st*sr);mix[p:p+len(a)]+=a
sf.write('vo.wav',mix,sr)
json.dump(dict(total=total,lines=out),open('timing.json','w'))
open('timing.js','w').write('window.TIMING='+json.dumps(dict(total=total,lines=out)))
for o in out:print(o)
print(total)
