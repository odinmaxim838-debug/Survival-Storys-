import json,numpy as np,soundfile as sf
from kokoro_onnx import Kokoro
k=Kokoro('kokoro-v1.0.onnx','voices-v1.0.bin')
# id, text, speed, gap before (s)
L=[('a',"Two doors delete you. One pays a million!",1.22,0.05),
('b',"Pick now! Red, blue, or yellow?",1.2,0.15),
('c',"My friend grabs red first.",1.22,1.0),
('d',"Giant angry baby. He's deleted!",1.2,0.25),
('e',"So I open the blue one.",1.22,0.45),
('f',"It's a black hole! Help!",1.22,0.2),
('g',"I swing over and kick yellow open.",1.25,0.35),
('h',"A million dollars! I'm rich!",1.22,0.25),
('i',"Wait. Why does the money have teeth?!",1.22,0.35),
('j',"Did your door survive?",1.18,0.35)]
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
