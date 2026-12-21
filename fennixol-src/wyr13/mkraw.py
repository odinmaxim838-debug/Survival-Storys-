import json
def p(s):
    o=[];
    for it in s.split(';'):
        w,a,b=it.rsplit('|',2);o.append([w,float(a),float(b)])
    return o
R={
'hook':p("[excited]|0|0.133;Fifty|0.16|0.48;thousand|0.72|1.2;for|1.28|1.44;you.|1.52|1.88;Or|2.08|2.32;half|2.56|2.72;a|2.8|2.88;million|2.96|3.28;for|3.36|3.44;a|3.48|3.52;stranger?|3.6|4.48"),
'cta':p("[excited]|0|0.067;Comment|0.08|0.4;A|0.64|0.88;or|0.96|1.04;B!|1.2|1.84"),
'rh1':p("[curious]|0|0.128;Round|0.16|0.4;two|0.64|0.88;gets|0.96|1.2;personal.|1.28|2.12;[whispers]|2.4|2.464;Wait|2.48|2.64;for|2.72|2.8;the|2.84|2.88;number.|2.96|3.68"),
'r1w':p("[whispers]|0|0.2;Fifty|0.24|0.48;thousand|0.72|1.12;dollars,|1.28|2;in|2.16|2.24;your|2.32|2.48;pocket.|2.56|3.28;Or|3.6|3.76;half|3.84|4;a|4.08|4.12;million,|4.16|4.76;for|4.96|5.04;a|5.12|5.2;family|5.4|5.6;you'll|5.64|5.92;never|6.04|6.16;meet.|6.32|6.72"),
'br':p("What|0|0.16;did|0.24|0.32;you|0.36|0.4;pick?|0.48|1;[excited]|1.2|1.264;Round|1.28|1.6;two.|1.76|2.48"),
'r2q':p("Ten|0|0.24;minutes|0.32|0.56;with|0.64|0.72;your|0.8|0.96;eighty-year-old|1.04|1.68;self,|1.76|2.48;or|2.64|2.8;your|2.88|3.12;ten-year-old|3.24|3.76;self?|3.84|4.48;[curious]|4.72|4.768;What|4.784|4.8;would|4.88|4.96;you|5.04|5.12;say?|5.2|5.76"),
'r2w':p("[whispers]|0|0.24;Six|0.32|0.56;hundred|0.64|0.88;seconds|1.04|1.44;with|1.52|1.6;who|1.68|1.84;you'll|1.92|2.08;become.|2.16|2.64;Or|3.28|3.6;six|4.16|4.32;hundred|4.4|4.56;seconds|4.72|5.12;with|5.2|5.28;who|5.36|5.44;you|5.52|5.68;were.|5.84|6.32"),
'rh3':p("[serious]|0|0.128;Now|0.16|0.32;pick|0.4|0.56;your|0.64|0.8;side.|0.88|1.52;Comment|1.76|2.08;A|2.24|2.48;or|2.72|2.8;B.|2.96|3.52"),
'pun':p("[dramatic]|0|0.2;Yours,|0.24|0.92;or|1.04|1.2;theirs.|1.28|2.16;Old|2.4|2.64;you,|2.72|3.12;or|3.28|3.36;young|3.52|3.76;you.|3.84|4.36;Which|4.64|4.72;would|4.8|4.88;you|4.96|5.04;pick?|5.12|5.68;Tell|5.92|6;us|6.08|6.16;in|6.2|6.24;the|6.28|6.32;comments.|6.4|7.2"),
}
json.dump(R,open('rawwords.json','w'))
