import sys,subprocess
from PIL import Image
fs=sys.argv[2:];out=sys.argv[1]
ims=[Image.open(f).resize((405,720)) for f in fs]
W=Image.new('RGB',(405*len(ims),720))
for i,im in enumerate(ims):W.paste(im,(405*i,0))
W.save(out)
