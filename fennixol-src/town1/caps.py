# Pixel-font captions (own 5x7 bitmap font, no font download). Word-synced chunks from timing.json.
# caps.strip_for(t) -> RGBA uint8 array (H,W,4) or None;  python caps.py T out.png -> test still on grey
import json,sys,numpy as np
G={'A':'01110 10001 10001 11111 10001 10001 10001','B':'11110 10001 10001 11110 10001 10001 11110','C':'01110 10001 10000 10000 10000 10001 01110',
'D':'11110 10001 10001 10001 10001 10001 11110','E':'11111 10000 10000 11110 10000 10000 11111','F':'11111 10000 10000 11110 10000 10000 10000',
'G':'01110 10001 10000 10111 10001 10001 01111','H':'10001 10001 10001 11111 10001 10001 10001','I':'111 010 010 010 010 010 111',
'J':'00111 00010 00010 00010 00010 10010 01100','K':'10001 10010 10100 11000 10100 10010 10001','L':'10000 10000 10000 10000 10000 10000 11111',
'M':'10001 11011 10101 10101 10001 10001 10001','N':'10001 11001 10101 10011 10001 10001 10001','O':'01110 10001 10001 10001 10001 10001 01110',
'P':'11110 10001 10001 11110 10000 10000 10000','Q':'01110 10001 10001 10001 10101 10010 01101','R':'11110 10001 10001 11110 10100 10010 10001',
'S':'01111 10000 10000 01110 00001 00001 11110','T':'11111 00100 00100 00100 00100 00100 00100','U':'10001 10001 10001 10001 10001 10001 01110',
'V':'10001 10001 10001 10001 10001 01010 00100','W':'10001 10001 10001 10101 10101 11011 10001','X':'10001 10001 01010 00100 01010 10001 10001',
'Y':'10001 10001 01010 00100 00100 00100 00100','Z':'11111 00001 00010 00100 01000 10000 11111',
'0':'01110 10001 10011 10101 11001 10001 01110','1':'010 110 010 010 010 010 111','2':'01110 10001 00001 00010 00100 01000 11111',
'3':'11110 00001 00001 01110 00001 00001 11110','4':'00010 00110 01010 10010 11111 00010 00010','5':'11111 10000 11110 00001 00001 10001 01110',
'6':'00110 01000 10000 11110 10001 10001 01110','7':'11111 00001 00010 00100 01000 01000 01000','8':'01110 10001 10001 01110 10001 10001 01110',
'9':'01110 10001 10001 01111 00001 00010 01100','.':'0 0 0 0 0 0 1',',':'00 00 00 00 00 01 10',"'":'1 1 0 0 0 0 0','!':'1 1 1 1 1 0 1',
'?':'01110 10001 00001 00010 00100 00000 00100','-':'000 000 000 111 000 000 000',':':'0 0 1 0 0 1 0','/':'00001 00001 00010 00100 01000 10000 10000',
'+':'000 000 010 111 010 000 000','#':'01010 01010 11111 01010 11111 01010 01010',' ':'000 000 000 000 000 000 000','@':'01110 10001 10111 10101 10111 10000 01110'}
PX=8;OUT=7;W=1080;H=7*PX+4*OUT+8
WHITE=(255,255,255);YEL=(255,214,48);RED=(255,64,64);GRN=(90,235,110);PUR=(190,120,255)
KEY={'MONEY':YEL,'CROWN':YEL,'SIX':YEL,'HUNDRED':YEL,'ROMAN':PUR,'EMPIRE':PUR,'SHOE':RED,'LAUGHED':RED,'DUG':YEL,'NIGHT':YEL,'TOOLS':YEL,
     'SCREAMED':RED,'UNIKAT':YEL,'RAREST':YEL,'MILLION':YEL,'RICHEST':YEL,'YOU':YEL,'DECEMBER':YEL,'ELEVENTH':YEL,'MUSEUM':YEL}
def clean(s):return ''.join(ch for ch in s.upper().replace('…','').replace('’',"'") if ch in G)
def word_mask(s):
    cols=[]
    for ch in s:
        rows=G[ch].split();g=np.array([[c=='1' for c in r] for r in rows],bool);cols.append(g);cols.append(np.zeros((7,1),bool))
    return np.concatenate(cols[:-1],1) if cols else np.zeros((7,0),bool)
def dilate(m,r):
    o=np.zeros_like(m);h,w=m.shape
    for dy in range(-r,r+1):
        for dx in range(-r,r+1):
            if dx*dx+dy*dy>r*r+r:continue
            ys=slice(max(0,dy),min(h,h+dy));yd=slice(max(0,-dy),min(h,h-dy));xs=slice(max(0,dx),min(w,w+dx));xd=slice(max(0,-dx),min(w,w-dx))
            o[ys,xs]|=m[yd,xd]
    return o
def render(words,PX=PX):                 # words: [(text,color)]
    parts=[];x=0;gap=4
    for s,col in words:
        m=word_mask(s);parts.append((x,m,col));x+=m.shape[1]+gap
    tw=x-gap;px=PX
    while tw*px>W-120 and px>4:px-=1
    fill=np.zeros((H,W),bool);rgb=np.zeros((H,W,3),np.uint8);x0=(W-tw*px)//2;y0=(H-7*px)//2
    for x,m,col in parts:
        big=np.kron(m,np.ones((px,px),bool));a=x0+x*px;sl=(slice(y0,y0+7*px),slice(a,a+big.shape[1]))
        fill[sl]|=big;rgb[sl][big]=col
    edge=dilate(fill,OUT);sh=np.roll(edge,5,0);sh[:5]=False
    out=np.zeros((H,W,4),np.uint8);out[...,3]=np.where(sh,150,0);out[edge]=(0,0,0,255);out[fill,:3]=rgb[fill];out[fill,3]=255
    return out
T=json.load(open('timing.json'));CH=[]
for l in T['lines']:
    c=[]
    for i,w in enumerate(l['words']):
        s=clean(w['s'])
        if s:c.append((s,KEY.get(''.join(ch for ch in s if ch.isalpha()),WHITE),w['a'],w['b']))
        if c and (len(c)>=3 or w['s'].rstrip()[-1:] in '.?!…,' or i==len(l['words'])-1):
            CH.append({'a':c[0][2],'b':c[-1][3],'img':render([(x[0],x[1]) for x in c]),'txt':' '.join(x[0] for x in c)});c=[]
for i,c in enumerate(CH):c['end']=min(CH[i+1]['a'],c['b']+.5) if i+1<len(CH) else c['b']+.5
def strip_for(t):
    for c in CH:
        if c['a']-.03<=t<c['end']:return c['img']
    return None
if __name__=='__main__':
    for c in CH:print(f"{c['a']:6.2f} {c['end']:6.2f} {c['txt']}")
