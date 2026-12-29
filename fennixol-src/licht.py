# Licht-Messung: python3 licht.py video.mp4 [start ende]  -> Vergleich in Zahlen statt Gefuehl (20 Bilder)
import sys,cv2,numpy as np
def mess(p,a=0,b=None,n=20):
    c=cv2.VideoCapture(p);f=c.get(5);N=c.get(7)/f;b=b or N-.5;R=[]
    for t in np.linspace(a+.3,b-.3,n):
        c.set(0,t*1000);ok,im=c.read()
        if not ok:continue
        im=cv2.resize(im,(270,480));h=cv2.cvtColor(im,cv2.COLOR_BGR2HSV).astype(float);y=cv2.cvtColor(im,cv2.COLOR_BGR2GRAY)/255.
        R.append([y.mean(),(y<.25).mean()*100,(y>.96).mean()*100,np.percentile(y,2),y.std(),h[...,1].mean()/2.55])
    return np.mean(R,0)
if __name__=='__main__':
    v=mess(sys.argv[1],*map(float,sys.argv[2:4]))
    print(' | '.join(f'{k} {x:.2f}' for k,x in zip(['Helligkeit','dunkle Flaeche %','ausgebrannt %','Schwarzwert','Kontrast','Saettigung %'],v)))
