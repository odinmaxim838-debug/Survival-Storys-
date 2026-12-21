import json
T=json.load(open('timing.json'));L={l['id']:l for l in T['lines']}
w=lambda i,k:L[i]['words'][k]['s']
r=lambda a:[round(x,3) for x in a]
end=L['h']['end']
B={}
B['strikeHook']=r([0.4+i*.7 for i in range(5)])
B['strikeD']=r([L['d']['start']+.3+i*.62 for i in range(15)])
B['strikeC']=r([L['c']['start']+3.5+i*.45 for i in range(4)])
B['laugh']=r([L['c']['start']+.64,L['c']['start']+1.0,L['c']['start']+1.4])
B['hit']=round(w('e',5),3)
B['glowStart']=round(L['e']['start']+3.44,3)
B['glow']=round(L['e']['start']+5.12,3)
B['rise']=round(L['e']['start']+6.96,3)
B['flyA']=round(L['f']['start']+2.2,3)
B['flyB']=round(L['f']['start']+3.4,3)
B['coinTicks']=r([B['flyB']+.45+i*.5 for i in range(int((L['g']['end']+.4-(B['flyB']+.45))/.5))])
B['dive']=round(L['h']['start']+2.2,3)
B['gem']=round(L['h']['start']+5.0,3)
B['rh']=r([L['r%d'%i]['start'] for i in range(7)])
B['card']=round(end+3.0,3)
T['beats']=B;T['speech_end']=end
json.dump(T,open('timing.json','w'))
open('timing.js','w').write('window.TIMING='+json.dumps(T))
print(B)
