import json,subprocess,numpy as np,soundfile as sf
W=json.load(open('words.json'));K=1.1
G=dict(hook=.03,a=.1,b=.16,c=.16,d=.16,e=.2,f=.12,g=.14,h=.14,i=.2,j=.14,k=.1)
t=0;lines=[];buf=[]
for i,g in G.items():
    subprocess.run(['ffmpeg','-loglevel','error','-y','-i',f'mp3/{i}.wav','-af',f'atempo={K}',f'mp3/{i}_f.wav'],check=True)
    a,sr=sf.read(f'mp3/{i}_f.wav');end=min(len(a)/sr,W[i][-1][2]/K+.1);a=a[:int(end*sr)];n=int(.03*sr);a[-n:]*=np.linspace(1,0,n)
    if i=='f':a=a[int(.5*sr):];off=.5;end-=.5
    else:off=0
    t+=g;ws=[dict(w=w.strip('"'),s=round(t+s/K-off,3),e=round(t+e/K-off,3)) for w,s,e in W[i]]
    lines.append(dict(id=i,start=round(t,3),end=round(t+end,3),words=ws));buf.append((t,a));t+=end
total=round(t+.55,3);mix=np.zeros(int(total*sr)+10)
for st,a in buf:p=int(st*sr);mix[p:p+len(a)]+=a[:len(mix)-p]
sf.write('vo.wav',mix,sr);T=dict(total=total,lines=lines);json.dump(T,open('timing.json','w'));open('timing.js','w').write('window.TIMING='+json.dumps(T))
for l in lines:print(l['id'],l['start'],l['end'],' '.join(f"{k}:{w['w']}@{w['s']}" for k,w in enumerate(l['words'])))
print(total)
