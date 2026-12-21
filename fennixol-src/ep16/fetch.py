import json,sys,subprocess
d=json.load(open(sys.argv[1]))
P=[('hook','In this town'),('a',"And there's"),('b','Lily walks in'),('c','And in sixty'),('d','Mia asks'),('e','So I run'),('f','The Mayor brings'),('g','Then Gary'),('h','Only one'),('i','Twenty seconds'),('j','Lily, I'),('l1',"Please. Don't"),('k',"So that's"),('m','Then the wind'),('n','And under it'),('l2','It started'),('o','I like you'),('p','Both clouds'),('q','Wait. Why')]
W={}
for i,p in P:
    import re
    m=[x for x in d['media'] if re.sub(r'\[[^\]]*\] *','',x['prompt']).strip().startswith(p)]
    assert m,i;m=m[0]
    subprocess.run(['curl','-sS','-f','-o',f'mp3/{i}.mp3',m['url']],check=True)
    st=5 if i in('l1','l2') else 2
    r=2**(st/12)
    subprocess.run(['ffmpeg','-loglevel','error','-y','-i',f'mp3/{i}.mp3','-ac','1','-af',f'aresample=44100,asetrate={int(44100*r)},aresample=44100,atempo={1/r:.4f}',f'mp3/{i}.wav'],check=True)
    W[i]=[[w['text'],w['start'],w['end']] for w in m['words'] if w['type']=='word' and not w['text'].startswith('[')]
    print(i,m['duration_secs'],' '.join(f"{k}:{w[0]}" for k,w in enumerate(W[i])))
json.dump(W,open('words.json','w'))
