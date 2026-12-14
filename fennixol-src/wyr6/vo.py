import json,numpy as np,soundfile as sf
W=json.load(open('words.json'))
# id, text, gap before (s)
L=[('hook',"Freeze time one hour a day, or never sleep again?",.05),
('cta',"Comment A or B. Quick!",.20),
('r1w',"Fifty years later... freezing time gives you two years. Never sleeping gives you almost seventeen.",2.0),
('r1x',"Eight times more life.",.25),
('r2q',"Round two. One million dollars right now. Or one thousand dollars a day, for fifty years?",.5),
('r2w',"A thousand a day, every day, adds up to eighteen million, two hundred fifty thousand dollars.",1.6),
('r3q',"Round three. Run sixty miles an hour, never tired. Or fly thirty. The race: across America, twenty-eight hundred miles.",1.4),
('r3w',"Running takes forty-seven hours. Flying takes ninety-three.",1.6),
('r3x',"Twice as fast. Just by running.",.25),
('pun',"Eight times more time. Eighteen times more money. Half the trip. So, how many did you get right?",.9),
('fin',"Send this to someone who sleeps too much.",1.2)]
t=0;out=[];buf=[];SR=44100
for i,x,g in L:
    a,sr=sf.read(f'mp3/{i}.wav');assert sr==SR
    nz=np.where(np.abs(a)>0.01)[0];lead=max(0,nz[0]-300);a=a[lead:nz[-1]+2500]
    if i=='fin': t=out[-1]['end']+.5+.3   # OUT = pun.end+.5, voice .3 s into the outro card
    else: t+=g
    d=len(a)/sr;off=lead/sr
    ws=[dict(w=w,s=round(t+s-off,3),e=round(t+e-off,3)) for w,s,e in W[i]]
    out.append(dict(id=i,text=x,start=round(t,3),end=round(t+d,3),words=ws));buf.append((t,a));t+=d
total=out[-1]['end']+.7
mix=np.zeros(int(total*SR),np.float32)
for st,a in buf:
    p=int(st*SR);mix[p:p+len(a)]+=a
sf.write('vo.wav',mix,SR)
open('timing.js','w').write('window.TIMING='+json.dumps(dict(total=total,lines=out)))
for o in out:print(o['id'],o['start'],o['end'])
print('total',total)
