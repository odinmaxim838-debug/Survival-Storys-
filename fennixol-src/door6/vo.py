import json,numpy as np,soundfile as sf
from kokoro_onnx import Kokoro
k=Kokoro('kokoro-v1.0.onnx','voices-v1.0.bin')
# id, text, speed, gap before (s)
L=[('a',"Ten doors. Eight kill you. One gives you a million dollars.",1.3,0.05),
('b',"Pick your door. Comment it now!",1.25,0.15),
('t0',"Door nine. Lasers.",1.4,2.4),
('t1',"Door two. Floor gone.",1.4,0.12),
('t2',"Door six. Toxic gas.",1.4,0.12),
('t3',"Door one. Lava.",1.4,0.12),
('t4',"Door ten. Flood.",1.4,0.12),
('t5',"Door three. Crusher.",1.4,0.12),
('t6',"Door eight. Freezer.",1.4,0.12),
('t7',"Door five. Saw blades.",1.4,0.12),
('d',"Door seven. Just one dollar.",1.3,0.3),
('g',"Door four. One million dollars!",1.25,0.5),
('h',"Did you survive? Comment your door.",1.3,0.5)]
t=0;out=[];buf=[]
for i,x,s,g in L:
    a,sr=k.create(x,voice='am_michael',speed=s,lang='en-us')
    nz=np.where(np.abs(a)>0.012)[0];a=a[max(0,nz[0]-400):nz[-1]+1500]
    t+=g;d=len(a)/sr;out.append(dict(id=i,text=x,start=round(t,3),end=round(t+d,3)));buf.append((t,a));t+=d
total=t+1.5
mix=np.zeros(int(total*sr),np.float32)
for st,a in buf:
    p=int(st*sr);mix[p:p+len(a)]+=a
sf.write('vo.wav',mix,sr)
json.dump(dict(total=total,lines=out),open('timing.json','w'))
open('timing.js','w').write('window.TIMING='+json.dumps(dict(total=total,lines=out)))
for o in out:print(o)
print(total)
