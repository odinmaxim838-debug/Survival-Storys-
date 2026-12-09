# Local tool lookup. ffmpeg: PATH first, else the copy that ships with CapCut (no libx264 there, so use a hardware/MF encoder).
import os,glob,shutil,subprocess
def ffmpeg():
    p=shutil.which('ffmpeg')
    if p:return p
    c=sorted(glob.glob(os.path.join(os.environ.get('LOCALAPPDATA',''),'CapCut','Apps','*','ffmpeg.exe')))
    if c:return c[-1]
    raise SystemExit('ffmpeg not found')
FF=ffmpeg()
def encoders():
    o=subprocess.run([FF,'-hide_banner','-encoders'],capture_output=True,text=True).stdout
    return [e for e in('libx264','h264_nvenc','h264_qsv','h264_amf','h264_mf') if ' '+e+' ' in o]
def wav(src,dst,sr=48000,ch=1):
    subprocess.run([FF,'-loglevel','error','-y','-i',src,'-ar',str(sr),'-ac',str(ch),dst],check=True)
