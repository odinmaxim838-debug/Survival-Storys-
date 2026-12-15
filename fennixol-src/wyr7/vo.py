import json,numpy as np,soundfile as sf
W=json.load(open('words.json'))
# id, text, gap before (s)
L=[('hook',"Hear seventy thousand thoughts, or let seventy thousand hear yours?",.05),
('cta',"Comment A or B!",.15),
('r1w',"Pick A: seventy thousand voices in your head. Every secret. Pick B: seventy thousand people hear yours.",1.3),
('r2q',"Round two. A hundred years, every day identical. Or forty-five years, a new adventure every week.",.35),
('r2w',"A hundred years: thirty-six thousand, five hundred identical days. Or forty-five years: two thousand, three hundred forty adventures.",1.3),
('r3q',"Round three. Your favorite dinner, every night for fifty years. Or a surprise, and one in ten you hate.",.35),
('r3w',"Eighteen thousand, two hundred fifty dinners: all your favorite. Or eighteen hundred twenty-five you hate.",1.3),
('pun',"Seventy thousand minds, or yours. A hundred identical years, or forty-five wild ones. Favorite dinner, or surprise. Which would you pick? Tell us in the comments.",.5),
('fin',"Send this to a friend. See what they pick.",1.2)]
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
