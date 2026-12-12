import json,numpy as np,soundfile as sf
W=json.load(open('words.json'))
# id, text, gap before (s)
L=[('hook',"A million now, or a penny that doubles for thirty days?",.05),
('cta',"Comment A or B. Quick!",.30),
('r1w',"B. Thirty days of doubling is over ten million dollars.",3.4),
('r1x',"It passes a million on day twenty-seven.",.25),
('r2q',"Round two. Ten million now, or the penny for thirty-five days?",1.3),
('r2w',"B again. Over three hundred forty-three million dollars.",2.6),
('r2x',"It beats ten million on day thirty.",.25),
('r3q',"Round three. One billion now, or the penny for forty days?",1.3),
('r3w',"Almost eleven billion dollars.",2.6),
('r3x',"It beats a billion on day thirty-seven.",.25),
('pun',"Ten extra days. One thousand twenty-four times more money.",1.9)]
t=0;out=[];buf=[];SR=44100
for i,x,g in L:
    a,sr=sf.read(f'mp3/{i}.wav');assert sr==SR
    nz=np.where(np.abs(a)>0.01)[0];lead=max(0,nz[0]-300);a=a[lead:nz[-1]+2500]
    t+=g;d=len(a)/sr;off=lead/sr
    ws=[dict(w=w,s=round(t+s-off,3),e=round(t+e-off,3)) for w,s,e in W[i]]
    out.append(dict(id=i,text=x,start=round(t,3),end=round(t+d,3),words=ws));buf.append((t,a));t+=d
total=t+.8+3.0   # pun end + hold + outro
mix=np.zeros(int(total*SR),np.float32)
for st,a in buf:
    p=int(st*SR);mix[p:p+len(a)]+=a
sf.write('vo.wav',mix,SR)
open('timing.js','w').write('window.TIMING='+json.dumps(dict(total=total,lines=out)))
for o in out:print(o['id'],o['start'],o['end'])
print('total',total)
