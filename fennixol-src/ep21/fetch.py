# python3 fetch.py <gespeicherte Datei aus creative_get_flow_run_status> ; Zuordnung P: id -> Satzanfang (ohne Audio-Tag)
import json,subprocess,re,sys,os
os.makedirs('mp3',exist_ok=True);s=open(sys.argv[1]).read();d=json.loads(s[s.index('{'):])
assert d['all_completed'] and not d['has_failures']
P=[('hook','In this town'),('a','This guy'),('b','Now everybody'),('c','The teacher'),('d','This waiter'),('e','But who'),('e2','So tonight'),('f','The mayor'),('f2','He hugs'),('g','So I grab'),('h','Wake up'),('m','Huh? What'),('i','Sleeping is'),('j','They even'),('l','Then the mayor'),('k','Fine. You')]  # je Folge anpassen
W={}
for i,p in P:
    m=[x for x in d['media'] if re.sub(r'\[[^\]]*\] *','',x['prompt']).strip().startswith(p)][0]
    subprocess.run(['curl','-sS','-f','-o',f'mp3/{i}.mp3',m['url']],check=True)
    st=-3 if i in('k','m') else 2; r=2**(st/12)  # Held +2 Halbtoene, Buergermeister -3
    subprocess.run(['ffmpeg','-loglevel','error','-y','-i',f'mp3/{i}.mp3','-ac','1','-af',f'aresample=44100,asetrate={int(44100*r)},aresample=44100,atempo={1/r:.4f}',f'mp3/{i}.wav'],check=True)
    W[i]=[[w['text'],w['start'],w['end']] for w in m['words'] if w['type']=='word' and not w['text'].startswith('[')]
json.dump(W,open('words.json','w'))
