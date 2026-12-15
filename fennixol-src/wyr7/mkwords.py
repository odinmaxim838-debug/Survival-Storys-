import json,subprocess
TEMPO=1.18
R={
'hook':"Hear 0.08 0.32|seventy 0.48 0.8|thousand 0.88 1.28|thoughts, 1.36 2.04|or 2.08 2.24|let 2.36 2.48|seventy 2.56 2.92|thousand 2.96 3.36|hear 3.48 3.6|yours? 3.64 4.4",
'cta':"Comment 0.08 0.4|A 0.64 0.88|or 0.96 1.04|B! 1.2 1.92",
'r1w':"Pick 0.16 0.32|A: 0.48 1|seventy 1.28 1.72|thousand 1.84 2.24|voices 2.32 2.72|in 2.8 2.88|your 2.96 3.04|head. 3.12 3.467|Every 4 4.4|secret. 4.64 5.44|Pick 5.76 5.92|B: 6 6.6|seventy 6.88 7.2|thousand 7.28 7.68|people 7.76 8.08|hear 8.16 8.4|yours. 8.48 9.36",
'r2q':"Round 0.16 0.4|two. 0.56 1.16|A 1.36 1.52|hundred 1.6 1.92|years, 2.08 2.52|every 2.64 2.96|day 3.04 3.28|identical. 3.44 4.44|Or 4.48 4.8|forty-five 4.96 5.6|years, 5.76 6.08|a 6.24 6.32|new 6.4 6.56|adventure 6.64 7.12|every 7.2 7.52|week. 7.6 8.08",
'r2w':"A 0.16 0.24|hundred 0.32 0.72|years: 0.88 1.92|thirty-six 2 2.56|thousand, 2.64 3.2|five 3.36 3.52|hundred 3.6 3.84|identical 4 4.56|days. 4.72 5.227|Or 5.76 5.84|forty-five 6 6.64|years: 6.8 7.6|two 7.68 7.76|thousand, 7.84 8.48|three 8.56 8.64|hundred 8.72 8.96|forty 9.2 9.44|adventures. 9.52 10.4",
'r3q':"Round 0.16 0.4|three. 0.56 1.16|Your 1.36 1.6|favorite 1.68 2.08|dinner, 2.12 2.64|every 2.72 2.96|night 3.04 3.28|for 3.4 3.52|fifty 3.6 3.92|years. 4.08 4.72|Or 4.88 5.04|a 5.12 5.16|surprise, 5.2 6.08|and 6.2 6.32|one 6.36 6.4|in 6.48 6.64|ten 6.8 6.96|you 7.04 7.28|hate. 7.413 7.84",
'r3w':"Eighteen 0.16 0.48|thousand, 0.72 1.24|two 1.28 1.36|hundred 1.44 1.68|fifty 1.84 2.16|dinners: 2.24 3.12|all 3.2 3.36|your 3.44 3.6|favorite. 3.68 4.36|Or 4.64 4.88|eighteen 5.2 5.6|hundred 5.68 5.84|twenty-five 6 6.72|you 6.8 6.96|hate. 7.12 7.76",
'pun':"Seventy 0.32 0.72|thousand 0.8 1.2|minds, 1.36 2.08|or 2.24 2.4|yours. 2.56 3.32|A 3.52 3.68|hundred 3.76 4.08|identical 4.16 4.72|years, 4.88 5.4|or 5.52 5.6|forty-five 5.76 6.4|wild 6.56 6.88|ones. 6.96 7.6|Favorite 7.84 8.16|dinner, 8.24 8.72|or 8.88 8.96|surprise. 9.08 9.92|Which 10.16 10.24|would 10.32 10.48|you 10.56 10.64|pick? 10.8 11.16|Tell 11.36 11.52|us 11.56 11.6|in 11.68 11.72|the 11.76 11.84|comments. 12.12 12.64",
'fin':"Send 0.16 0.32|this 0.4 0.48|to 0.56 0.64|a 0.72 0.8|friend. 1.04 1.44|See 1.6 1.68|what 1.76 1.84|they 1.92 2|pick. 2.08 2.64"}
W={}
for k,v in R.items():
    W[k]=[[w,round(float(s)/TEMPO,3),round(float(e)/TEMPO,3)] for w,s,e in (x.rsplit(' ',2) for x in v.split('|'))]
    subprocess.check_call(['ffmpeg','-loglevel','error','-y','-i',f'mp3/{k}.mp3','-af',f'atempo={TEMPO}','-ar','44100','-ac','1',f'mp3/{k}.wav'])
json.dump(W,open('words.json','w'))
print('ok')
