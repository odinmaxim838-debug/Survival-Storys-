import sys
from PIL import Image
n=int(sys.argv[1]);out=sys.argv[2]
ims=[Image.open(f'st{i:02d}.jpg').resize((270,480)) for i in range(n)]
c=6;r=(n+c-1)//c
s=Image.new('RGB',(270*c,480*r))
for i,im in enumerate(ims): s.paste(im,((i%c)*270,(i//c)*480))
s.save(out)
