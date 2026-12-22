// ---------- camera & overlays ----------
const cam=new THREE.PerspectiveCamera(48,1080/1920,.1,900);
const composer=new EffectComposer(renderer,new THREE.WebGLRenderTarget(1080,1920,{type:THREE.HalfFloatType,samples:4}));composer.setSize(1080,1920);composer.addPass(new RenderPass(town,cam));composer.addPass(new UnrealBloomPass(new THREE.Vector2(1080,1920),.3,.6,.85));composer.addPass(new OutputPass());
function look(p,t,fov=48){cam.position.copy(p);cam.fov=fov;cam.updateProjectionMatrix();cam.lookAt(t)}
const Hx=HX;
function setup(){for(const c of[hero,mia,mayor,lily]){c.rest();c.g.rotation.set(0,0,0);c.g.visible=true;c.body.position.y=0}
 gary.visible=true;gary.scale.setScalar(.72);for(const c of[cH,cL,cM])c.visible=false;umb.visible=blow.visible=bolt.visible=false;hearts.forEach(h=>h.visible=false)}
window.renderFrame=function(mode){setup();const m=Math.floor(mode);
 const place=(c,x,ry,face)=>{c.g.position.set(Hx+x,0,4);c.g.rotation.y=ry;c.set(face)};
 if(m==0){place(hero,-6.2,.2,'smile');place(lily,-2.1,.1,'smile');place(mia,2.1,-.1,'smile');place(mayor,6.2,-.2,'smile');gary.visible=false;
  look(V(Hx,7,46),V(Hx,5,4),50)}
 if(m==1){place(hero,0,0,'smile');for(const c of[lily,mia,mayor]){c.g.visible=false}gary.visible=false;look(V(Hx,5.9,12.5),V(Hx,5.5,4),40)}
 if(m==2){place(hero,0,.7,'smile');for(const c of[lily,mia,mayor]){c.g.visible=false}gary.visible=false;look(V(Hx+6,6.4,11),V(Hx,5.6,4),40)}
 if(m==3){place(lily,0,0,'smile');for(const c of[hero,mia,mayor]){c.g.visible=false}gary.visible=false;look(V(Hx,5.9,12.5),V(Hx,5.5,4),40)}
 if(m==4){place(lily,0,-.7,'smile');for(const c of[hero,mia,mayor]){c.g.visible=false}gary.visible=false;look(V(Hx-6,6.4,11),V(Hx,5.6,4),40)}
 if(m==5){place(hero,0,3.14,'smile');for(const c of[lily,mia,mayor]){c.g.visible=false}gary.visible=false;look(V(Hx,6,-4.5),V(Hx,5.5,4),40)}
 if(m==6){place(hero,0,0,'happy');for(const c of[lily,mia,mayor]){c.g.visible=false}gary.visible=false;look(V(Hx,5.9,12.5),V(Hx,5.5,4),40)}
 if(m==7){place(hero,0,0,'ah');for(const c of[lily,mia,mayor]){c.g.visible=false}gary.visible=false;look(V(Hx,5.9,12.5),V(Hx,5.5,4),40)}
 if(m==8){place(hero,0,0,'shock');for(const c of[lily,mia,mayor]){c.g.visible=false}gary.visible=false;look(V(Hx,5.9,12.5),V(Hx,5.5,4),40)}
 cam.updateMatrixWorld();const sun=town.userData.sun;sun.target.position.set(cam.position.x,0,4);sun.position.copy(sun.target.position).add(V(40,50,30));composer.render()}
window.ready=true;
