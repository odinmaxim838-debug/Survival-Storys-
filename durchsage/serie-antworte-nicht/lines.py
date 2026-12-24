import json,subprocess
js="import e from './episodes.mjs';const o=[];for(const ep of e)ep.b.forEach((b,i)=>{if(b[0]!=='-'&&!(b[5]&&b[5].silent))o.push({id:`e${String(ep.n).padStart(2,'0')}_${String(i).padStart(2,'0')}`,sp:b[0],text:b[1].replace(/\\*/g,'')})});console.log(JSON.stringify(o))"
open('x.mjs','w').write(js)
L=json.loads(subprocess.check_output(['node','x.mjs']))
V={'D':'nqO87B8fCWbsLW3EbuFi','B':'lnseCGUzFJXJGyvJ0gwP','A':'eJIdIGpgJC6TJQ0vRgMk','rB':'lnseCGUzFJXJGyvJ0gwP','rA':'eJIdIGpgJC6TJQ0vRgMk'}
TAG={'D':'[calm, cold announcement] ','B':'[tense] ','A':'[scared] ','rB':'[slow, soft, eerie] ','rA':'[slow, soft, eerie] '}
for l in L: l['voice_id']=V[l['sp']]; l['prompt']=TAG[l['sp']]+l['text']
json.dump(L,open('lines.json','w'),ensure_ascii=False,indent=0)
print(len(L),'Zeilen',sum(len(l['prompt']) for l in L),'Zeichen')
