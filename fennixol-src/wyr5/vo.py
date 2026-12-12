import json,numpy as np,soundfile as sf
W=json.load(open('words.json'))
# id, text, gap before (s)
L=[('hook',"Pizza or burgers. Every single meal. For the rest of your life.",.05),
('cta',"Comment A or B. Quick!",.20),
('r1w',"Day one, it's heaven. Year ten, you smell it and feel sick.",1.2),
('r1x',"Your favourite food. Ruined forever.",.3),
('r2q',"Round two. A giant mansion, completely alone. Or a tiny room, with everyone you love next door?",.9),
('r2w',"A mansion has echoes. A tiny room has laughter.",1.2),
('r3q',"Round three. Box Mike Tyson for three minutes, or marry the second person in your WhatsApp share list?",.9),
('r3w',"Tyson hits harder than anything you've ever felt.",1.2),
('r3x',"But a marriage is every single day. Forever.",.3),
('pun',"Ruined food. An empty house. A knockout. Or a lifetime with your number two. Which one would you actually survive?",1.0),
('fin',"Send this to your number two.",1.2)]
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
