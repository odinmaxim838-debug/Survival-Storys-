import wave, json, subprocess, sys
from piper import PiperVoice, SynthesisConfig
v = PiperVoice.load('/tmp/claude-0/-home-claude/7e253aae-4d85-548f-8016-a8a034fe2a36/scratchpad/piper/te.onnx', config_path='/tmp/claude-0/-home-claude/7e253aae-4d85-548f-8016-a8a034fe2a36/scratchpad/piper/te.onnx.json')
# (Text, Sprecher-Stil, Tempo, Pause danach, Kinderstimme)
L = [
("Ihre Hand war warm.", 7, 1.0, 0.25, 0),
("Sie ist seit drei Jahren tot.", 6, 0.95, 0.30, 0),
("Dann zog sie mich unter Wasser.", 6, 0.9, 0.30, 0),
("Ich rannte.", 6, 0.85, 0.20, 0),
("Zweihundert Stufen nach oben.", 6, 0.9, 0.20, 0),
("Hinter mir das Wasser.", 6, 0.9, 0.35, 0),
("Oben: drei Uhr zwei. Das Funkgerät.", 4, 0.95, 0.25, 0),
("Alles von vorn.", 7, 1.1, 0.35, 0),
("An der Wand: hundertdreiundvierzig Striche.", 4, 0.95, 0.25, 0),
("Der letzte ist noch nass.", 7, 1.1, 0.35, 0),
("Neben dem Funkgerät hängen neun Helme.", 4, 0.95, 0.25, 0),
("Auf jedem steht mein Name.", 7, 1.1, 0.35, 0),
("Im Fenster stehen neun von mir.", 4, 0.95, 0.20, 0),
("Und alle zählen mit.", 7, 1.1, 0.40, 0),
("Du bist zum zehnten Mal hier, Papa.", 7, 1.1, 0.40, 1),
("Sie hält mir meinen Helm hin.", 7, 1.1, 0.35, 0),
("Die Uhr springt auf drei Uhr zwölf.", 6, 0.9, 0.30, 0),
("Das Wasser ist schon da.", 6, 0.95, 0.55, 0),
("Was tust du?", 4, 1.0, 0.35, 0),
("A:", 4, 1.0, 0.30, 0),
("Ihr den Helm geben.", 4, 1.0, 0.35, 0),
("B:", 4, 1.0, 0.30, 0),
("Die Lampe anmachen.", 4, 1.0, 0.35, 0),
("Schreib A oder B in die Kommentare.", 6, 0.9, 0.0, 0),
]
SR = 44100
inputs, filt, segs, t = [], [], [], 0.0
for i, (txt, spk, ls, pause, child) in enumerate(L):
    f = f'assets/p{i:02d}.wav'
    with wave.open(f, 'wb') as w:
        v.synthesize_wav(txt, w, syn_config=SynthesisConfig(speaker_id=spk, length_scale=ls*0.88, noise_scale=0.85, noise_w_scale=0.9))
    g = f'assets/q{i:02d}.wav'
    af = 'aresample=44100,silenceremove=start_periods=1:start_threshold=-45dB,areverse,silenceremove=start_periods=1:start_threshold=-45dB,areverse'
    if child: af = 'rubberband=pitch=1.5:formant=preserved,' + af
    af += ',loudnorm=I=-19:TP=-2:LRA=7,aresample=44100'
    subprocess.run(['ffmpeg','-v','error','-y','-i',f,'-af',af,'-ac','1',g], check=True)
    d = float(subprocess.check_output(['ffprobe','-v','error','-show_entries','format=duration','-of','default=nw=1:nk=1',g]).decode())
    segs.append([round(t,3), round(t+d,3)]); t += d + pause
    inputs += ['-i', g]
    filt.append(f'[{i}:a]apad=pad_dur={pause}[a{i}]')
cat = ''.join(f'[a{i}]' for i in range(len(L))) + f'concat=n={len(L)}:v=0:a=1[o]'
subprocess.run(['ffmpeg','-v','error','-y']+inputs+['-filter_complex',';'.join(filt)+';'+cat,'-map','[o]','assets/voice.wav'], check=True)
json.dump(segs, open('assets/segs.json','w'))
print(len(segs), 'Stücke, Gesamt', round(t,2), 's'); print(segs)
