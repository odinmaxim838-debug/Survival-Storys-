import json,numpy as np,soundfile as sf
W=json.load(open('words.json'))
# id, text, gap before (s)
L=[('hook',"One thousand ninety-five free fast-food meals a year, or twelve free flights?",.05),
('cta',"Comment A or B!",.15),
('r1w',"Pick A: three fast-food meals a day, free. One thousand ninety-five meals a year. Pick B: one economy flight a month, anywhere, free. Twelve flights a year.",.8),
('r2q',"Round two. Five friends who always pick up, forever, but no new ones. Or a new friend every day, but none lasts past a month.",.3),
('r2w',"Fifty years is eighteen thousand, two hundred fifty days with the same five people. Or three hundred sixty-five new faces, every single year.",.8),
('r3q',"Round three. Ten skydives from thirteen thousand feet, in one day. Or sixty minutes in a shark cage with eight great whites.",.3),
('r3w',"One hundred thirty thousand feet of falling. Or eight great whites, sixty minutes, one cage.",.8),
('pun',"Meals, or flights. Same five, or new faces. Skydives, or sharks. Which would you pick? Tell us in the comments.",.5),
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
