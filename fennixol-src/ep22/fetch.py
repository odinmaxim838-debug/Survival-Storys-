# python3 fetch.py <gespeicherte Datei aus creative_get_flow_run_status> ; Zuordnung P: id -> Satzanfang (ohne Audio-Tag)
import json,subprocess,re,sys,os
os.makedirs('mp3',exist_ok=True);s=open(sys.argv[1]).read();d=json.loads(s[s.index('{'):])
assert d['all_completed'] and not d['has_failures']
P=[('hook','In this town'),('a','This guy'),('b','Now math'),('c','Lunch'),('d','Even waiting'),('d2','I stopped'),('e','But who'),('f','I followed'),('g','The mayor was'),('h','Our steps'),('i','Everybody'),('i2','Now everybody'),('j','Busted'),('k','Fine')]  # je Folge anpassen
W={}
for i,p in P:
    m=[x for x in d['media'] if re.sub(r'\[[^\]]*\] *','',x['prompt']).strip().startswith(p)][0]
    subprocess.run(['curl','-sS','-f','-o',f'mp3/{i}.mp3',m['url']],check=True)
    st=-3 if i=='k' else 2; r=2**(st/12)  # Held +2 Halbtoene, Buergermeister -3
    subprocess.run(['ffmpeg','-loglevel','error','-y','-i',f'mp3/{i}.mp3','-ac','1','-af',f'aresample=44100,asetrate={int(44100*r)},aresample=44100,atempo={1/r:.4f}',f'mp3/{i}.wav'],check=True)
    W[i]=[[w['text'],w['start'],w['end']] for w in m['words'] if w['type']=='word' and not w['text'].startswith('[')]
json.dump(W,open('words.json','w'))
