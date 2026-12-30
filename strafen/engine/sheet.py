from PIL import Image,ImageDraw,ImageFont
F=lambda s:(lambda f:(f.set_variation_by_axes([900]),f)[1])(ImageFont.truetype('mont.ttf',s))
N=['VIKTOR','BARON','MADAME NOIR','DR. KRANK','DIREKTOR','TIMO'];U=['Goldzahn, kein Gewissen','Reich, arrogant, eiskalt','Lächelt, bevor sie zusticht','Dein Arzt. Leider.','Ihm gehört die Stadt','4 Mio. Follower, 0 Reue']
w,h,g=640,900,24;S=Image.new('RGB',(2*w+3*g,3*(h+130)+4*g),'#17110f');d=ImageDraw.Draw(S)
for i in range(6):
    x=g+(i%2)*(w+g);y=g+(i//2)*(h+130+g)
    a=Image.open(f'out/c{i}a.jpg').crop((0,330,1080,1849)).resize((w,h),1);S.paste(a,(x,y))
    b=Image.open(f'out/c{i}b.jpg').crop((60,470,1020,1430)).resize((230,230),1)
    m=Image.new('L',(920,920));ImageDraw.Draw(m).ellipse((0,0,919,919),fill=255);m=m.resize((230,230),1)
    d.ellipse((x+w-248,y+h-198,x+w-2,y+h+48),fill='#ffd23e');S.paste(b,(x+w-240,y+h-190),m)
    d.ellipse((x+16,y+16,x+116,y+116),fill='#ffd23e',outline='#17110f',width=8);d.text((x+66,y+64),str(i+1),font=F(62),fill='#17110f',anchor='mm')
    d.text((x+10,y+h+42),N[i],font=F(50),fill='#ffd23e',anchor='lm');d.text((x+10,y+h+94),U[i],font=F(28),fill='#fff6df',anchor='lm')
S.save('Schurken-Auswahl.png')
S.resize((S.width//2,S.height//2)).save('out/pv.jpg')
