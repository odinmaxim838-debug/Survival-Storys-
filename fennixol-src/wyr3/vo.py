import json,numpy as np,soundfile as sf
from kokoro_onnx import Kokoro
k=Kokoro('kokoro-v1.0.onnx','voices-v1.0.bin')
# id, text, speed, gap before (s)
L=[('hook',"Three million dollars right now, or one dollar every second for a year?",1.1,0.05),
('cta',"Comment A or B. Quick!",1.1,0.35),
('win',"B! That's eighty-six thousand four hundred dollars a day.",1.1,0.6),
('day35',"By day thirty-five, B already beats three million.",1.1,0.3),
('year',"After one year? Thirty-one million, five hundred thirty-six thousand.",1.1,0.3),
('punch',"Option A is just thirty-five days of B.",1.1,0.45)]
t=0;out=[];buf=[]
for i,x,s,g in L:
    a,sr=k.create(x,voice='am_michael',speed=s,lang='en-us')
    nz=np.where(np.abs(a)>0.012)[0];a=a[max(0,nz[0]-400):nz[-1]+1500]
    t+=g;d=len(a)/sr;out.append(dict(id=i,text=x,start=round(t,3),end=round(t+d,3)));buf.append((t,a));t+=d
total=t+1.6
mix=np.zeros(int(total*sr),np.float32)
for st,a in buf:
    p=int(st*sr);mix[p:p+len(a)]+=a
sf.write('vo.wav',mix,sr)
open('timing.js','w').write('window.TIMING='+json.dumps(dict(total=total,lines=out)))
for o in out:print(o)
print(total)
