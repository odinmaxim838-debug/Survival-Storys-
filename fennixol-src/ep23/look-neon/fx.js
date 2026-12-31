// ================= FX: 12 Render-Effekte, Pflicht in JEDER Folge (siehe fennixol-src/RENDER.md) =================
import {ShaderPass} from 'three/addons/postprocessing/ShaderPass.js';
import {Reflector} from 'three/addons/objects/Reflector.js';
const FXT={value:0};
const FXQ=Object.assign({msaa:2,depth:1,mirror:1},globalThis.FXQ||{});
// 01 Procedural Noise -> kachelbare Textur: RG = 02 Normal Map, B = 03 Roughness Map, A = Albedo-Sprenkel
function noiseMap(S=256){
 const h=(x,y,p,s)=>{const v=Math.sin((((x%p)+p)%p)*127.1+(((y%p)+p)%p)*311.7+s*74.7)*43758.5453;return v-Math.floor(v)};
 const vn=(u,v,p,s)=>{const x=u*p,y=v*p,i=Math.floor(x),j=Math.floor(y);let a=x-i,b=y-j;a=a*a*(3-2*a);b=b*b*(3-2*b);
  return (h(i,j,p,s)*(1-a)+h(i+1,j,p,s)*a)*(1-b)+(h(i,j+1,p,s)*(1-a)+h(i+1,j+1,p,s)*a)*b};
 const fbm=(u,v,s)=>vn(u,v,8,s)*.5+vn(u,v,16,s)*.3+vn(u,v,48,s)*.2;
 const H=new Float32Array(S*S);for(let y=0;y<S;y++)for(let x=0;x<S;x++)H[y*S+x]=fbm(x/S,y/S,1);
 const d=new Uint8Array(S*S*4),at=(x,y)=>H[((y+S)%S)*S+((x+S)%S)],c=v=>Math.max(0,Math.min(255,v*255));
 for(let y=0;y<S;y++)for(let x=0;x<S;x++){const i=(y*S+x)*4;d[i]=c(.5+(at(x-1,y)-at(x+1,y))*5);d[i+1]=c(.5+(at(x,y-1)-at(x,y+1))*5);d[i+2]=c(fbm(x/S,y/S,7));d[i+3]=c(fbm(x/S,y/S,13))}
 const t=new THREE.DataTexture(d,S,S);t.wrapS=t.wrapT=THREE.RepeatWrapping;t.magFilter=THREE.LinearFilter;t.minFilter=THREE.LinearMipmapLinearFilter;t.generateMipmaps=true;t.anisotropy=2;t.needsUpdate=true;return t}
const NOISE=noiseMap();
const SKIN=new Set([0xedbb8a,0xd9a272,0xf0c090,0xe8b078,0xd99a5b,0x8a5330,0xffd7ae,0xe0a878]);
const EMIT=new Map([[0xfff0b0,2.2],[0xfff36a,3],[0x66e0ff,1.6],[0x9fd4ff,1.35],[0xfff3b8,2.6]]);
function patch(mat,{skin,character}){
 if(mat.userData.fx)return;mat.userData.fx=1;
 const rim=character?.9:.2, bump=skin?.012:character?.03:.045, spk=skin?.015:character?.025:.035;
 mat.onBeforeCompile=sh=>{
  sh.uniforms.fxMap={value:NOISE};
  sh.vertexShader=sh.vertexShader.replace('#include <common>','#include <common>\nvarying vec3 vFxP;varying vec3 vFxN;varying vec3 vFxX;varying vec3 vFxY;varying vec3 vFxZ;')
   .replace('#include <begin_vertex>','#include <begin_vertex>\n{vec3 s=vec3(length(modelMatrix[0].xyz),length(modelMatrix[1].xyz),length(modelMatrix[2].xyz));vFxP=position*s;vFxN=normal;vFxX=normalize(normalMatrix*vec3(1.,0.,0.));vFxY=normalize(normalMatrix*vec3(0.,1.,0.));vFxZ=normalize(normalMatrix*vec3(0.,0.,1.));}');
  sh.fragmentShader=sh.fragmentShader.replace('#include <common>',`#include <common>
   varying vec3 vFxP;varying vec3 vFxN;varying vec3 vFxX;varying vec3 vFxY;varying vec3 vFxZ;uniform sampler2D fxMap;
   vec2 fxUv(){vec3 a=abs(vFxN);return a.x>a.y&&a.x>a.z?vFxP.zy:(a.y>a.z?vFxP.xz:vFxP.xy);}`)
   .replace('#include <color_fragment>',`#include <color_fragment>
   vec4 fxS=texture2D(fxMap,fxUv()*.23);vec4 fxB=texture2D(fxMap,fxUv()*.055);
   diffuseColor.rgb*=1.+(fxS.a-.5)*${spk.toFixed(3)}*2.+(fxB.a-.5)*${spk.toFixed(3)}*1.5;`)
   .replace('#include <roughnessmap_fragment>',`#include <roughnessmap_fragment>
   roughnessFactor=clamp(roughnessFactor+(fxS.b-.5)*${skin?'.1':'.22'},.12,1.);`)
   .replace('#include <normal_fragment_maps>',`#include <normal_fragment_maps>
   {vec3 q=abs(vFxN);vec2 n=texture2D(fxMap,fxUv()*.42).rg*2.-1.;
    vec3 d=q.x>q.y&&q.x>q.z?vFxZ*n.x+vFxY*n.y:(q.y>q.z?vFxX*n.x+vFxZ*n.y:vFxX*n.x+vFxY*n.y);
    normal=normalize(normal+d*${bump.toFixed(3)});}`)
   .replace('#include <opaque_fragment>',`
   {vec3 V=geometryViewDir;
    // 09 Fresnel Rim Light
    float fr=pow(1.-clamp(dot(normal,V),0.,1.),3.);
    outgoingLight+=fr*${rim.toFixed(2)}*vec3(.55,.72,1.)*(.35+diffuseColor.rgb);
    ${skin?`// 06 Subsurface Scattering (Wrap-Licht + Durchschein)
    #if NUM_DIR_LIGHTS>0
    for(int i=0;i<NUM_DIR_LIGHTS;i++){vec3 Ld=directionalLights[i].direction;float nl=dot(normal,Ld);
     float wrap=clamp((nl+.6)/1.6,0.,1.)-clamp(nl,0.,1.);float back=pow(clamp(dot(V,-Ld),0.,1.),3.);
     outgoingLight+=diffuseColor.rgb*vec3(1.,.32,.2)*directionalLights[i].color*(wrap*.2+back*.14);}
    #endif`:''}
   }
   #include <opaque_fragment>`);
 };
 mat.customProgramCacheKey=()=>'fx'+rim+'_'+bump+'_'+(skin?1:0);mat.needsUpdate=true}
function fxMaterials(scene,characters){
 const chars=new Set();characters.forEach(c=>c.traverse(o=>chars.add(o)));
 scene.traverse(o=>{if(!o.isMesh||!o.material||Array.isArray(o.material))return;const m=o.material,hex=m.color?m.color.getHex():-1;
  if(m.isMeshStandardMaterial){const skin=SKIN.has(hex);patch(m,{skin,character:skin||chars.has(o)})}
  // 11 Emissive Bloom: Lichtquellen ueber 1.0 heben
  else if(m.isMeshBasicMaterial&&!m.map&&EMIT.has(hex)&&!m.userData.fx){m.userData.fx=1;m.color.multiplyScalar(EMIT.get(hex))}})}
// 07 Planar Reflection + 08 Water Caustics
const caustic=`
 float fxCa(vec2 p,float t){vec2 i=p;float c=1.;for(int n=0;n<4;n++){float tt=t*(1.-3.5/float(n+1));i=p+vec2(cos(tt-i.x)+sin(tt+i.y),sin(tt-i.y)+cos(tt+i.x));c+=1./length(vec2(p.x/(sin(i.x+tt)/.005),p.y/(cos(i.y+tt)/.005)));}
  c/=4.;c=1.17-pow(c,1.4);return clamp(pow(abs(c),8.),0.,1.);}`;
function mirror(w,d,x,y,z,parent,strength=.3){
 const r=new Reflector(new THREE.PlaneGeometry(w,d),{textureWidth:360,textureHeight:640,clipBias:.003,shader:{name:'fxMirror',
  uniforms:{color:{value:null},tDiffuse:{value:null},textureMatrix:{value:null},fxT:{value:0},k:{value:strength}},
  vertexShader:`uniform mat4 textureMatrix;varying vec4 vUv;varying vec3 vW;void main(){vUv=textureMatrix*vec4(position,1.);vW=(modelMatrix*vec4(position,1.)).xyz;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
  fragmentShader:`uniform sampler2D tDiffuse;uniform float k;uniform float fxT;uniform vec3 color;varying vec4 vUv;varying vec3 vW;
   void main(){vec4 uv=vUv;uv.xy+=vec2(sin(vW.x*1.7+vW.z*.9),cos(vW.z*2.1-vW.x*.6))*.0035*uv.w;
    vec3 c=vec3(0.);for(int i=-2;i<=2;i++)c+=texture2DProj(tDiffuse,uv+vec4(float(i)*.0025*uv.w,float(i)*.004*uv.w,0.,0.)).rgb;c/=5.;
    vec3 V=normalize(cameraPosition-vW);float f=.35+.65*pow(1.-clamp(V.y,0.,1.),3.);gl_FragColor=vec4(c,k*f*1.6);}`}});
 r.visible=!!FXQ.mirror;r.rotation.x=-Math.PI/2;r.position.set(x,y,z);r.material.transparent=true;r.material.depthWrite=false;parent.add(r);return r}
const puddleMat=()=>new THREE.ShaderMaterial({transparent:true,depthWrite:false,uniforms:{fxT:FXT},
 vertexShader:`varying vec2 vU;varying vec3 vW;void main(){vU=uv;vW=(modelMatrix*vec4(position,1.)).xyz;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
 fragmentShader:`uniform float fxT;varying vec2 vU;varying vec3 vW;${caustic}
  void main(){vec2 q=(vU-.5)*2.;float a=atan(q.y,q.x);float edge=.82+.1*sin(a*3.+1.)+.06*sin(a*7.);float m=1.-smoothstep(edge-.08,edge,length(q));if(m<.01)discard;
   float c=fxCa(vW.xz*1.25,fxT*.9);float rip=sin(length(q)*26.-fxT*9.)*.5+.5;
   vec3 col=vec3(.1,.36,.62)+vec3(.55,.95,1.)*c*1.5+vec3(.5,.7,.9)*pow(rip,12.)*.18;gl_FragColor=vec4(col,m*(.45+c*.5));}`});
const PUD=[];
function fxWater(scene,i,x,z,r){let p=PUD[i];if(!p){p=PUD[i]=new THREE.Mesh(new THREE.PlaneGeometry(2,2),puddleMat());p.rotation.x=-Math.PI/2;p.renderOrder=4;scene.add(p)}
 p.visible=r>.05;p.position.set(x,.2+i*.004,z);p.scale.set(r,r*.7,1);return p}
// 04 Ambient Occlusion + 10 Volumetric Fog (ein Pass ueber den Tiefenpuffer)
const DepthFX={name:'fxDepth',uniforms:{tDiffuse:{value:null},tDepth:{value:null},ipm:{value:new THREE.Matrix4()},pm:{value:new THREE.Matrix4()},vmi:{value:new THREE.Matrix4()},camP:{value:new THREE.Vector3()},sun:{value:new THREE.Vector3(40,50,30).normalize()},res:{value:new THREE.Vector2(1080,1920)},fxT:FXT,focus:{value:14},dof:{value:1},fogAmt:{value:1},aoAmt:{value:1}},
 vertexShader:`varying vec2 vUv;void main(){vUv=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
 fragmentShader:`uniform sampler2D tDiffuse,tDepth;uniform mat4 ipm,pm,vmi;uniform vec3 camP,sun;uniform vec2 res;uniform float fxT,fogAmt,aoAmt,focus,dof;varying vec2 vUv;
  vec3 vpos(vec2 u){float d=texture2D(tDepth,u).x;vec4 p=ipm*vec4(u*2.-1.,d*2.-1.,1.);return p.xyz/p.w;}
  float hs(vec2 p){return fract(sin(dot(p,vec2(12.9898,78.233)))*43758.5453);}
  float n3(vec3 p){vec3 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);float n=i.x+i.y*57.+i.z*113.;
   vec4 a=fract(sin(vec4(n,n+1.,n+57.,n+58.))*43758.5453),b=fract(sin(vec4(n+113.,n+114.,n+170.,n+171.))*43758.5453);
   vec4 c=mix(a,b,f.z);vec2 e=mix(c.xz,c.yw,f.x);return mix(e.x,e.y,f.y);}
  float coc(float z){return clamp((z-focus-5.)/(focus*2.2),0.,1.)*dof;}
  void main(){vec3 col=texture2D(tDiffuse,vUv).rgb;float d=texture2D(tDepth,vUv).x;vec3 P=vpos(vUv);float rnd=hs(vUv*res);
   float c0=d>.9999?0.:coc(-P.z);if(c0>.02){vec3 ac=col;float aw=1.;for(int i=0;i<40;i++){float a=float(i)*2.39996,r=sqrt((float(i)+.5)/40.)*19.*c0;vec2 u=vUv+vec2(cos(a),sin(a))*r/res;float cz=coc(-vpos(u).z);if(cz<.02)continue;vec3 s=min(texture2D(tDiffuse,u).rgb,vec3(6.));float w=cz*(1.+dot(s,vec3(.5)));ac+=s*w;aw+=w;}col=ac/aw;}
   if(d<.99999&&-P.z<140.){
    vec2 px=1./res;vec3 a=vpos(vUv+vec2(px.x,0.))-P,b=P-vpos(vUv-vec2(px.x,0.)),c=vpos(vUv+vec2(0.,px.y))-P,e=P-vpos(vUv-vec2(0.,px.y));
    vec3 N=normalize(cross(abs(a.z)<abs(b.z)?a:b,abs(c.z)<abs(e.z)?c:e));
    float R=1.3,occ=0.;float sr=R*pm[1][1]/(-P.z)*.5;
    for(int i=0;i<9;i++){float t=(float(i)+.5)/9.,an=float(i)*2.39996+rnd*6.283;vec2 o=vec2(cos(an),sin(an))*sr*t*vec2(res.y/res.x,1.);
     vec3 v=vpos(vUv+o)-P;float l=length(v)+1e-4;occ+=max(0.,dot(N,v/l)-.08)*(1.-smoothstep(R*.6,R*1.6,l));}
    col*=1.-clamp(occ/9.*2.1,0.,.62)*aoAmt;}
   // Raymarch: Bodennebel + Lichtschaechte entlang der Sonne
   vec3 W=(vmi*vec4(P,1.)).xyz;vec3 ro=camP,rd=W-ro;float len=min(length(rd),90.);rd=normalize(rd);
   vec3 s1=normalize(cross(sun,vec3(0.,1.,0.))),s2=cross(sun,s1);float ds=len/8.,acc=0.,shaft=0.,tr=1.;
   for(int i=0;i<8;i++){vec3 p=ro+rd*ds*(float(i)+rnd);
    float h=exp(-max(p.y,0.)*.34);float nz=n3(p*.22+vec3(fxT*.12,0.,fxT*.07));
    float dens=(.0034*h*(.35+1.3*nz))*fogAmt;
    float beam=smoothstep(.56,.82,n3(vec3(dot(p,s1)*.3,dot(p,s2)*.3,fxT*.1)))*smoothstep(-1.,6.,p.y)*(1.-smoothstep(16.,30.,p.y));
    acc+=dens*ds*tr;tr*=exp(-dens*ds);shaft+=beam*ds;}
   col=col*tr+vec3(.75,.35,1.)*acc*.5;
   col+=vec3(1.,.45,.8)*shaft*.0007*(.55+.45*pow(max(dot(rd,sun),0.)+.3,2.))*fogAmt;
   gl_FragColor=vec4(col,1.);}`};
function makeFX(scene,cam,characters){
 const rt=new THREE.WebGLRenderTarget(1080,1920,{type:THREE.HalfFloatType,samples:FXQ.msaa});rt.depthTexture=new THREE.DepthTexture(1080,1920);
 const composer=new EffectComposer(renderer,rt);composer.setSize(1080,1920);
 composer.addPass(new RenderPass(scene,cam));
 const dp=new ShaderPass(DepthFX);const r0=dp.render.bind(dp);
 dp.render=(rn,wb,rb,dt,mask)=>{dp.uniforms.tDepth.value=rb.depthTexture;r0(rn,wb,rb,dt,mask)};
 if(FXQ.depth)composer.addPass(dp);
 composer.addPass(new UnrealBloomPass(new THREE.Vector2(1080,1920),.34,.55,.95));   // 11 Emissive Bloom
 composer.addPass(new OutputPass());                                               // 12 ACES Tone Mapping
 fxMaterials(scene,characters);
 const frame=t=>{FXT.value=t;const u=dp.uniforms;cam.updateMatrixWorld();u.ipm.value.copy(cam.projectionMatrixInverse);u.pm.value.copy(cam.projectionMatrix);u.vmi.value.copy(cam.matrixWorld);u.camP.value.copy(cam.position)};
 return{composer,u:dp.uniforms,render(t){frame(t);composer.render()}}}
