seed=21;
const hero=avatar({id:'hero',shirt:0x1238d8,stripe:0xf0a81c,hair:0x3a2214,pack:0x2a8a4a}),mia=avatar({id:'mia',shirt:0xe83b9c,pants:0x4a3a8a,hair:0x4a2a14,bun:true,skin:0xf0c090,pack:0xffd21c}),
 mayor=avatar({id:'mayor',shirt:0x1b9a52,stripe:0xffc81c,hair:0xd8d8e0,glasses:true,stache:true});
const mCrown=crown();mCrown.position.set(0,1.05,-.05);mayor.head.add(mCrown);
const teacher=avatar({shirt:0x8a1fd0,pants:0x20232e,hair:0xe4e4ee,bun:true,skin:0xe8b078});
const phoneMan=avatar({shirt:0x2a8cf0,pants:0x333a55,skin:0xd99a5b,hair:0x17110f});
const cops=[0,1].map(i=>{const c=avatar({shirt:0x1a2a6a,pants:0x141a3a,skin:i?0xf0c090:0x8a5330,hair:0x111111,stripe:0xffc81c});box(1.6,.5,1.5,0x1a2a6a,.15,0,.88,0,c.head);box(1.5,.12,.7,0x0a1240,.05,0,.7,.95,c.head);return c});
const npcs=Array.from({length:12},()=>avatar(looks()));
const ALL=[hero,mia,mayor,teacher,phoneMan,...cops,...npcs];
ALL.forEach(c=>town.add(c.g));
const gary=elephant();town.add(gary);
const policeCar=car(0xf4f4f8);policeCar.position.set(12,0,-77);policeCar.rotation.y=Math.PI/2+.3;town.add(policeCar);
const siren=[ell(.5,.35,.5,BAS(0xff2a2a),-.9,3.5,0,policeCar),ell(.5,.35,.5,BAS(0x2a6aff),.9,3.5,0,policeCar)];
const cup=box(.9,.8,.9,0xffffff,.2,0,0,0,town);cup.visible=false;
