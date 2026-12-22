import json
def p(s):
    o=[]
    for it in s.split(';'):
        w,a,b=it.rsplit('|',2);o.append([w,float(a),float(b)])
    return o
R={
'hook':p("[excited]|0|0.2;One|0.24|0.4;giant|0.56|0.96;duck,|1.04|1.52;or|1.68|1.84;a|1.92|2;hundred|2.04|2.4;tiny|2.48|2.8;horses?|2.84|3.68"),
'cta':p("[excited]|0|0.067;Comment|0.08|0.4;A|0.64|0.88;or|0.96|1.04;B!|1.2|1.92"),
'rh1':p("[curious]|0|0.128;Round|0.16|0.4;two|0.64|0.88;is|0.96|1.04;even|1.2|1.36;dumber.|1.44|2.16;[whispers]|2.4|2.464;Wait|2.48|2.72;for|2.8|2.96;it.|3.04|3.52"),
'r1w':p("[sarcastic]|0|0.137;Either|0.16|0.4;you|0.48|0.56;commute|0.64|0.96;on|1.04|1.12;a|1.2|1.36;duck,|1.44|1.92;[laughs]|2.08|2.6;or|2.64|2.72;you|2.8|2.88;herd|2.96|3.12;a|3.2|3.28;hundred|3.32|3.76;ponies|3.88|4.24;out|4.28|4.32;of|4.4|4.48;your|4.6|4.72;sink.|4.92|5.36"),
'br':p("What|0|0.24;did|0.32|0.4;you|0.44|0.48;pick?|0.56|1.08;[excited]|1.28|1.408;Round|1.44|1.76;two.|1.92|2.72"),
'r2q':p("[curious]|0|0.192;Rubber|0.24|0.48;teeth|0.56|0.8;for|0.88|0.96;life,|1.12|1.68;or|1.76|2.08;pizza|2.4|2.72;rain|2.88|3.2;every|3.36|3.68;single|3.84|4.08;day?|4.24|4.8;[whispers]|5.04|5.104;Would|5.12|5.28;you|5.36|5.44;really?|5.6|6.24"),
'r2w':p("[sarcastic]|0|0.137;Every|0.16|0.4;bite|0.56|0.8;goes|0.88|1.2;boing.|1.36|2.12;[laughs]|2.24|2.84;Or|2.88|3.12;every|3.44|3.68;umbrella|3.8|4.24;gets|4.32|4.56;extra|4.64|4.96;cheese.|5.12|5.92"),
'rh3':p("[serious]|0|0.128;Now|0.16|0.32;pick|0.4|0.56;your|0.64|0.8;side.|0.88|1.56;Comment|1.84|2.24;A|2.4|2.64;or|2.88|2.96;B.|3.12|3.68"),
'pun':p("[dramatic]|0|0.133;Duck|0.16|0.4;or|0.56|0.64;ponies.|0.8|1.6;Boing|1.76|2.24;or|2.32|2.4;cheese.|2.56|3.28;Which|3.44|3.52;would|3.6|3.68;you|3.76|3.84;pick?|3.92|4.24;Tell|4.56|4.72;us|4.8|4.88;in|4.92|4.96;the|5|5.04;comments.|5.12|5.92"),
}
json.dump(R,open('rawwords.json','w'))
