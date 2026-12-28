/* Oberflächen, Himmel, Wasser und Leuchten. Alles wird beim Start gerechnet, es werden keine Bilder geladen.
   Die Muster der Materialien stehen in muster.js.
   Ein einziger Shader für die ganze Welt: Jede Ecke trägt im Attribut mt eine Nummer aus ART, die Werte dazu stehen in TAB.
   So bleiben viele Materialien in einem Zeichenaufruf und es braucht keine Verzweigung pro Bildpunkt. */
import{musterTextur,STEIL}from'./muster.js?v=2';
export const ART={matt:0,lack:1,metall:2,holz:3,stoff:4,gummi:5,fell:6,fels:7,laub:8,haut:9,asphalt:10,sand:11,eis:12,nass:13,gras:14,schnee:15,putz:16,glas:17,bande:18,berg:19,plast:20};
//  Körnung im Grossen, Fugen, frei | Massstab pro Meter, Stärke, Relief, Wind oder Pfützen | Glanz, Schärfe, Spiegelung, Metall (negativ = weicher Schimmer am Rand)
const TAB=[
 [.5,0,0, .35,.5,.006,0, .12,20,.03,0],
 [.15,0,0, .55,.12,.0004,0, 1.2,160,.52,0],
 [.2,0,0, .8,.4,.001,0, 1.2,70,.75,1],
 [.35,0,0, .42,1.0,.014,0, .2,28,.06,0],
 [.1,0,0, 1.6,.62,.0075,0, .03,8,0,-.55],
 [.2,0,0, 1.0,.5,.004,0, .24,20,.06,0],
 [.15,0,0, .95,.8,.011,0, .06,12,0,-.75],
 [.6,0,0, .15,1.25,.42,0, .14,18,.03,0],
 [.4,0,0, .34,1.25,.07,1, .16,16,.03,-.25],
 [.15,0,0, .7,.34,.0025,0, .5,46,.12,-.2],
 [.8,0,0, .3,.85,.008,.55, .14,22,.04,0],
 [.6,0,0, .22,.95,.05,.12, .06,10,.01,0],
 [.4,0,0, .16,.75,.02,0, .6,100,.5,0],
 [.6,0,0, .3,.75,.006,1, .18,40,.26,0],
 [.75,0,0, .2,1.15,.06,0, .06,12,0,-.16],
 [.45,0,0, .11,.42,.16,0, .35,40,.08,-.1],
 [.5,0,0, .27,.6,.02,0, .08,12,.01,0],
 [0,0,0, 1,0,0,0, 1.8,220,.6,0],
 [.45,1,0, .3,.62,.004,0, .7,80,.26,0],
 [.3,0,0, .011,1.1,6,0, .05,10,0,0],
 [0,0,0, 1,0,0,0, .42,34,.09,-.16]].map((t,i)=>[1/1,...t].map((x,k)=>k?x:STEIL[i]));

/* fein: Bildpunkte pro Muster, 1024 am PC, 512 auf dem Handy und im geteilten Bild */
export function Stoffe(THREE,ren,fein=1024){
 /* ---------- Grobes Rauschen für Himmel, Wasser und Flecken: vier Kanäle, kachelbar ---------- */
 const N=512,D=new Uint8Array(N*N*4);{let s=90210;const z=()=>(s=s*16807%2147483647)/2147483647;
  const gitter=(gx,gy)=>{const a=new Float32Array(gx*gy).map(z);return(x,y)=>{const u=x/N*gx,v=y/N*gy,i=Math.floor(u),j=Math.floor(v),f=u-i,g=v-j,a0=f*f*(3-2*f),b0=g*g*(3-2*g),A=(p,q)=>a[(q%gy)*gx+p%gx];return(A(i,j)*(1-a0)+A(i+1,j)*a0)*(1-b0)+(A(i,j+1)*(1-a0)+A(i+1,j+1)*a0)*b0}};
  const mix=l=>{const f=l.map(([x,y,g])=>[gitter(x,y),g]),o=new Float32Array(N*N);let a=9,b=-9;for(let y=0;y<N;y++)for(let x=0;x<N;x++){let v=0;for(const[q,g]of f)v+=q(x,y)*g;o[y*N+x]=v;a=Math.min(a,v);b=Math.max(b,v)}return o.map(v=>(v-a)/(b-a))};
  const korn=mix([[128,128,1],[64,64,.8],[256,256,.7]]),holz=mix([[64,2,1],[128,4,.6],[20,3,.9],[8,2,.6]]),fleck=mix([[4,4,1],[8,8,.7],[16,16,.5],[32,32,.35],[64,64,.25]]);
  const c=document.createElement('canvas');c.width=c.height=N;const x=c.getContext('2d',{willReadFrequently:true});x.fillStyle='#808080';x.fillRect(0,0,N,N);for(let i=0;i<120;i++){const a=z()*N,b=z()*N,w=z()*6.283,l=8+z()*z()*90,k=(z()-.5)*20;x.strokeStyle=z()<.6?`rgba(255,255,255,${.2+z()*.6})`:`rgba(0,0,0,${.2+z()*.5})`;x.lineWidth=.5+z()*.8;for(const ox of[-N,0,N])for(const oy of[-N,0,N]){x.beginPath();x.moveTo(a+ox,b+oy);x.quadraticCurveTo(a+ox+Math.cos(w)*l/2+k,b+oy+Math.sin(w)*l/2,a+ox+Math.cos(w)*l,b+oy+Math.sin(w)*l);x.stroke()}}
  const kr=x.getImageData(0,0,N,N).data;for(let i=0;i<N*N;i++){D[i*4]=korn[i]*255;D[i*4+1]=holz[i]*255;D[i*4+2]=fleck[i]*255;D[i*4+3]=kr[i*4]}}
 const tex=new THREE.DataTexture(D,N,N,THREE.RGBAFormat);tex.wrapS=tex.wrapT=THREE.RepeatWrapping;tex.magFilter=THREE.LinearFilter;tex.minFilter=THREE.LinearMipmapLinearFilter;tex.generateMipmaps=true;tex.anisotropy=Math.min(4,ren.capabilities.getMaxAnisotropy());tex.needsUpdate=true;

 /* ---------- Gemeinsame Werte ---------- */
 const C=c=>new THREE.Color(c),U={uM:{value:tex},uA:{value:musterTextur(THREE,ren,fein)},uT:{value:0},uFein:{value:2},uLagen:{value:12},uNass:{value:0},uOben:{value:C('#3f9ede')},uRand:{value:C('#d9f1f5')},uBoden:{value:C('#79b63f')},uSonne:{value:C('#fff2d4')},uStadt:{value:0},
  uTab:{value:[0,1,2].flatMap(k=>TAB.map(t=>new THREE.Vector4(...t.slice(k*4,k*4+4))))},uLP:{value:[new THREE.Vector4(0,0,0,0),new THREE.Vector4(0,0,0,0)]},uLC:{value:[C(0),C(0)]}};
 const UMG=`uniform vec3 uOben,uRand,uBoden,uSonne;uniform float uStadt;
vec3 umgebung(vec3 r){vec3 c=mix(uRand,uOben,smoothstep(.02,.7,r.y));c+=uSonne*.35*smoothstep(.3,.42,r.y)*smoothstep(.62,.5,r.y);c=mix(uBoden*.45,c,smoothstep(-.12,.06,r.y));
 float a=atan(r.z,r.x),h=exp(-abs(r.y-.04)*9.);return c+uStadt*h*(vec3(1.,.42,.72)*(.5+.5*sin(a*7.))+vec3(.2,.9,.85)*(.5+.5*sin(a*11.+2.))+vec3(1.,.75,.3)*(.5+.5*sin(a*17.+1.)))*.7;}`;

 /* ---------- Der Shader ---------- */
 const umbau=(sh,art)=>{Object.assign(sh.uniforms,U);const L=TAB.length,W=art==='wasser',S=art==='strasse',P=art==='pelz';
  sh.vertexShader=`attribute float mt;flat varying int vI;${S?'attribute vec3 rp;varying vec3 vR;':''}${P?'varying float vH;uniform float uLagen;':''}uniform float uT;uniform vec4 uTab[${L*3}];varying vec3 vO,vOn;varying vec4 vA,vB,vC;\n`+sh.vertexShader.replace('#include <begin_vertex>',`#include <begin_vertex>
 int mi=int(mt+.5);vI=mi;vA=uTab[mi];vB=uTab[mi+${L}];vC=uTab[mi+${L*2}];vO=position;vOn=normal;${S?'vR=rp;':''}
 ${P?`{float L=mi==6?max(0.,mt-6.)*2.5:0.,h=(float(gl_InstanceID)+1.)/uLagen;vH=L>.02?h:2.;transformed+=normal*h*L*.05+vec3(sin(uT*3.+position.y*9.)*.004,-.022,-.012)*h*h*L;}`:''}${S||W||P?'':`if(mi==${ART.laub}){float ph=0.;
 #ifdef USE_INSTANCING
  ph=instanceMatrix[3].x*.4+instanceMatrix[3].z*.3;
 #endif
  float w=max(0.,position.y)*.022;transformed.x+=(sin(uT*1.7+ph+position.y*.4)+.4*sin(uT*5.1+ph*2.+position.x*2.))*w;transformed.z+=cos(uT*1.3+ph)*w*.7;}`}`);
  sh.fragmentShader=`precision highp sampler2DArray;uniform sampler2DArray uA;flat varying int vI;uniform sampler2D uM;uniform float uT,uFein,uNass;uniform vec4 uLP[2];uniform vec3 uLC[2];varying vec3 vO,vOn;varying vec4 vA,vB,vC;${S?'varying vec3 vR;':''}${P?`varying float vH;uniform float uLagen;
float zz(vec2 p){p=fract(p*vec2(.1031,.1030));p+=dot(p,p.yx+33.33);return fract((p.x+p.y)*p.x);}`:''}float nass,muster;vec2 dh;\n${UMG}\n`+sh.fragmentShader
  .replace('#include <color_fragment>',`#include <color_fragment>
 nass=0.;muster=.5;dh=vec2(0.);
 ${P?`{ // Einzelne Haare: Punkte in einem Raster, die nach aussen dünner werden
  if(vH>1.5)discard;vec3 n=abs(vOn);vec2 q=(n.y>n.x&&n.y>n.z?vO.xz:n.x>n.z?vO.zy:vO.xy)*82.,i=floor(q),f=fract(q)-.5;vec2 z=vec2(zz(i+7.),zz(i.yx+31.));float lang=.45+.55*zz(i+53.);f+=(z-.5)*.5;
  float r=.62*(1.-vH/lang);if(r<=0.||dot(f,f)>r*r)discard;diffuseColor.rgb*=mix(.7,1.12,vH)*(.9+.2*z.x);}`:''}
 ${W?'':S?`{vec2 q=vR.xy*vB.x,dx=dFdx(q),dy=dFdy(q);vec4 t=textureGrad(uA,vec3(q,float(vI)),dx,dy);muster=t.b;vec4 g=texture2D(uM,vR.xy*vec2(.021,.013)+.37),g2=texture2D(uM,vR.xy*vec2(.11,.07));float weit=length(vViewPosition);
  float l=abs(vR.x)/max(1.,vR.z),fahr=smoothstep(.34,.0,abs(l-.36)),belag=step(.3,vB.w);
  // Durchgezogene Linie am Rand der Fahrbahn
  diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.72,.72,.68),belag*smoothstep(.1,.07,abs(abs(vR.x)-vR.z+1.42)));
  // Aufgemalte Linien sind heller als der Belag und in den Vertiefungen abgerieben
  float farbe=belag*smoothstep(.42,.62,min(diffuseColor.r,min(diffuseColor.g,diffuseColor.b)))*step(l,.93);diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.11,.11,.12),farbe*smoothstep(.40,.27,t.a*.7+g2.b*.55-.1)*.7);
  diffuseColor.rgb*=1.+(muster-.5)*vB.y*1.7*(1.-farbe*.5);diffuseColor.rgb*=1.+((g.b-.5)*.5+(g2.b-.5)*.22)*vA.y*step(.01,vB.y);diffuseColor.rgb*=1.-fahr*.14*vB.w;
  float riss=smoothstep(.03,.0,abs(g.b-.52+(t.a-.5)*.03))*smoothstep(.5,.72,g2.r*.5+g2.b*.5)*vB.w;diffuseColor.rgb*=1.-riss*.45;
  // Fugen: Randsteine und Platten, ein Meter lang am Rand, vier in der Bahn
  float rand=step(vR.z-1.02,abs(vR.x)),ft=rand>.5?1.:4.,fy=abs(fract(vR.y/ft+.5)-.5)*ft,fw=max(fwidth(vR.y),.004),fuge=vA.z*smoothstep(.035+fw,.012,fy)*smoothstep(.5,.1,fw);diffuseColor.rgb*=1.-fuge*.55;
  // Gummiabrieb auf den Randsteinen
  diffuseColor.rgb*=1.-vA.z*rand*smoothstep(.5,.85,g2.r*.6+g2.b*.5)*.3;
  nass=smoothstep(.60,.70,g.b+uNass*.28+(.45-t.a)*.09)*min(1.,uNass*3.)*vB.w;diffuseColor.rgb*=1.-nass*.42;vec2 gr=(t.rg-.5)*2.*vA.x;dh=vec2(dot(gr,dx),dot(gr,dy))*vB.z*(1.-nass);}`
 :`if(vB.y>0.){vec3 n=abs(vOn),p=vO*vB.x,dx=dFdx(p),dy=dFdy(p);float L=float(vI),K=vA.x;
  // Von der Seite projiziert, an den Übergängen zwei Richtungen gemischt
  n/=max(n.x,max(n.y,n.z));vec3 w=clamp((n-.72)*3.6,0.,1.);if(uFein<1.5)w=step(vec3(.9999),n);w/=w.x+w.y+w.z;vec4 t=vec4(0.);
  if(w.y>.01){vec4 a=textureGrad(uA,vec3(p.xz,L),dx.xz,dy.xz);vec2 g=a.rg*2.-1.;t+=a*w.y;dh+=vec2(dot(g,dx.xz),dot(g,dy.xz))*w.y;}
  if(w.x>.01){vec4 a=textureGrad(uA,vec3(p.zy,L),dx.zy,dy.zy);vec2 g=a.rg*2.-1.;t+=a*w.x;dh+=vec2(dot(g,dx.zy),dot(g,dy.zy))*w.x;}
  if(w.z>.01){vec4 a=textureGrad(uA,vec3(p.xy,L),dx.xy,dy.xy);vec2 g=a.rg*2.-1.;t+=a*w.z;dh+=vec2(dot(g,dx.xy),dot(g,dy.xy))*w.z;}
  dh*=K*vB.z;muster=t.b;diffuseColor.rgb*=1.+(muster-.5)*vB.y*1.7;
  // Grosse Flecken, damit sich das Muster nicht sichtbar wiederholt
  if(uFein>.5&&vA.y>.3){vec2 q=(n.y>.7?p.xz:n.x>.7?p.zy:p.xy);float f=texture2D(uM,q*.13+.21).b;diffuseColor.rgb*=1.+(f-.5)*vA.y*.75;}}`}`)
  .replace('#include <normal_fragment_maps>',`#include <normal_fragment_maps>
 float weit=length(vViewPosition);
 ${W?`{float f=1./(1.+weit*.012);vec2 q=vO.xz;vec4 a=texture2D(uM,q*.035+uT*vec2(.011,.017)),b=texture2D(uM,q*.081-uT*vec2(.021,.012)),c=texture2D(uM,q*.24+uT*vec2(.03,-.04));
  vec3 wn=normalize(vec3((a.b-.5)*.5+(b.b-.5)*.42+(c.b-.5)*.22*f,1.6,(a.r-.5)*.1+(b.g-.5)*.2+(a.b*b.b-.25)*.9));normal=normalize((viewMatrix*vec4(wn,0.)).xyz);
  muster=a.b*b.b;diffuseColor.rgb*=.72+muster*1.1;float schaum=smoothstep(.40,.47,muster+c.b*.09)*smoothstep(.62,.45,muster);diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.86,.97,1.),schaum*.4*f);}`
 :`if(uFein>.5&&weit<90.&&vB.z>0.){vec3 sx=dFdx(-vViewPosition),sy=dFdy(-vViewPosition),r1=cross(sy,normal),r2=cross(normal,sx);float det=dot(sx,r1)*faceDirection;vec3 gr=sign(det)*(dh.x*r1+dh.y*r2)*smoothstep(90.,30.,weit);normal=normalize(abs(det)*normal-gr);}`}`)
  .replace('#include <lights_phong_fragment>',`#include <lights_phong_fragment>
 float glanz=mix(1.,.45+muster*1.1,.7);material.specularShininess=mix(vC.y,180.,nass);material.specularColor=mix(vec3(vC.x*glanz*.35),diffuseColor.rgb*vC.x,clamp(vC.w,0.,1.));material.specularColor=mix(material.specularColor,vec3(.35-.27*uStadt),nass);`)
  .replace('#include <opaque_fragment>',`{vec3 sicht=normalize(vViewPosition),nw=inverseTransformDirection(normal,viewMatrix),rw=inverseTransformDirection(reflect(-sicht,normal),viewMatrix);float fr=pow(1.-clamp(dot(sicht,normal),0.,1.),${W?'4.':'3.'});
  float sp=mix(vC.z,.75,nass);if(sp>.015){vec3 e=umgebung(rw);float metall=clamp(vC.w,0.,1.);float k=mix(sp*(.16+.84*fr)*glanz,sp*.85,metall);outgoingLight=mix(outgoingLight,e*mix(vec3(1.),diffuseColor.rgb*1.5,metall),clamp(k,0.,.92));}
  outgoingLight+=max(0.,-vC.w)*fr*(diffuseColor.rgb*.7+.12)*mix(uBoden,uRand,nw.y*.5+.5);
  for(int i=0;i<2;i++)if(uLP[i].w>0.){vec3 d=uLP[i].xyz+vViewPosition;float a=max(0.,1.-dot(d,d)/(uLP[i].w*uLP[i].w));if(a>0.)outgoingLight+=uLC[i]*a*a*(.25+.75*max(0.,dot(normal,normalize(d))))*(diffuseColor.rgb+.06+nass*.25);}}
 #include <opaque_fragment>`)};
 const stoff=(o={},art='')=>{const m=new THREE.MeshPhongMaterial({vertexColors:true,...o});m.onBeforeCompile=s=>umbau(s,art);m.customProgramCacheKey=()=>'stoff'+art;return m};

 /* ---------- Farbabstimmung: kräftige Mitten, weiche Lichter ---------- */
 THREE.ShaderChunk.tonemapping_pars_fragment=THREE.ShaderChunk.tonemapping_pars_fragment.replace('vec3 CustomToneMapping( vec3 color ) { return color; }',`vec3 CustomToneMapping( vec3 color ) { color*=toneMappingExposure;float l=dot(color,vec3(.2126,.7152,.0722));color=max(vec3(0.),mix(vec3(l),color,1.03));color=color*(.82+.5*color/(color+.35));vec3 h=max(color-.72,0.);return min(color,vec3(.72))+.28*(1.-exp(-h/.28)); }`);
 ren.toneMapping=THREE.CustomToneMapping;ren.toneMappingExposure=1;

 /* ---------- Himmel mit Wolken und Sonne ---------- */
 const SONNE=new THREE.Vector3(48,60,30).normalize();
 const himmel=th=>new THREE.Mesh(new THREE.SphereGeometry(1000,24,16),new THREE.ShaderMaterial({side:THREE.BackSide,fog:false,depthWrite:false,uniforms:{uM:U.uM,uT:U.uT,a:{value:C(th.top)},b:{value:C(th.bot)},s:{value:C(th.night?'#dfe2ff':'#fff1cc')},d:{value:SONNE},n:{value:th.night?1:0},o:{value:th.wolken??1}},
  vertexShader:'varying vec3 v;void main(){v=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
  fragmentShader:`uniform sampler2D uM;uniform float uT,n,o;uniform vec3 a,b,s,d;varying vec3 v;void main(){vec3 r=normalize(v);float y=max(r.y,0.);vec3 c=mix(b,a,clamp(pow(y,.62)*1.25,0.,1.));float q=max(0.,dot(r,d));c+=s*(pow(q,6.)*.16+pow(q,60.)*.3+smoothstep(.9988,.9993,q)*2.);
   if(o>1.5&&y>.02){vec2 u=r.xz/(y+.12)*.16;float w=texture2D(uM,u+uT*.004).b,w2=texture2D(uM,u*1.3-uT*.005+.3).b,z=pow(1.-min(1.,abs(w-w2)*5.),5.);c+=mix(b,vec3(1.),.6)*z*smoothstep(.1,.75,y)*.55;}
   else if(y>.015&&o>0.){vec2 u=r.xz/(y+.16)*.085+uT*.0012;float w=texture2D(uM,u).b*.62+texture2D(uM,u*2.7+uT*.0016).b*.38,w2=texture2D(uM,u+d.xz*.02).b*.62+texture2D(uM,u*2.7+.02).b*.38;float k=smoothstep(.5,.72,w)*smoothstep(.015,.2,y);vec3 hell=mix(b,vec3(1.),.8*(1.-n))+n*vec3(.12,.08,.2),dun=mix(a,b,.55);c=mix(c,mix(dun,hell,clamp(.62+(w-w2)*3.+(.75-w)*.6,0.,1.)),k*o*mix(.88,.5,n));}
   gl_FragColor=vec4(c,1.);
#include <tonemapping_fragment>
#include <colorspace_fragment>
}`}));

 /* ---------- Leuchten: helle Stellen des fertigen Bildes viertelgross weichzeichnen und dazugeben ---------- */
 const leucht=(()=>{let W=0,H=0,bild,a,b;const cam=new THREE.OrthographicCamera(-1,1,1,-1,0,1),sc=new THREE.Scene(),q=new THREE.Mesh(new THREE.PlaneGeometry(2,2));q.frustumCulled=false;sc.add(q);
  const vs='varying vec2 u;void main(){u=uv;gl_Position=vec4(position.xy,0.,1.);}',M=(fs,un,o={})=>new THREE.ShaderMaterial({vertexShader:vs,fragmentShader:'varying vec2 u;'+fs,uniforms:un,depthTest:false,depthWrite:false,toneMapped:false,...o});
  const hell=M('uniform sampler2D t;uniform vec2 p;uniform float g;void main(){vec3 c=(texture2D(t,u+p).rgb+texture2D(t,u-p).rgb+texture2D(t,u+vec2(p.x,-p.y)).rgb+texture2D(t,u+vec2(-p.x,p.y)).rgb)*.25;float m=max(c.r,max(c.g,c.b)),s=m-min(c.r,min(c.g,c.b));gl_FragColor=vec4(c*smoothstep(g,1.,m)*(.35+.65*s),1.);}',{t:{value:null},p:{value:new THREE.Vector2()},g:{value:.8}});
  const weich=M('uniform sampler2D t;uniform vec2 p;void main(){vec3 c=texture2D(t,u).rgb*.227;c+=(texture2D(t,u+p*1.385).rgb+texture2D(t,u-p*1.385).rgb)*.316+(texture2D(t,u+p*3.231).rgb+texture2D(t,u-p*3.231).rgb)*.0703;gl_FragColor=vec4(c,1.);}',{t:{value:null},p:{value:new THREE.Vector2()}});
  const dazu=M('uniform sampler2D t;uniform float k;void main(){gl_FragColor=vec4(texture2D(t,u).rgb*k,1.);}',{t:{value:null},k:{value:.6}},{blending:THREE.CustomBlending,blendSrc:THREE.OneFactor,blendDst:THREE.OneMinusSrcColorFactor,blendSrcAlpha:THREE.ZeroFactor,blendDstAlpha:THREE.OneFactor,transparent:true});
  const v=new THREE.Vector2(),null0=new THREE.Vector2(),pass=(m,z)=>{q.material=m;ren.setRenderTarget(z);ren.render(sc,cam)};
  return(staerke,grenze)=>{ren.getDrawingBufferSize(v);if(v.x!==W||v.y!==H){W=v.x;H=v.y;bild?.dispose();a?.dispose();b?.dispose();bild=new THREE.FramebufferTexture(W,H);bild.minFilter=bild.magFilter=THREE.LinearFilter;const o={depthBuffer:false,minFilter:THREE.LinearFilter,magFilter:THREE.LinearFilter};a=new THREE.WebGLRenderTarget(W>>2,H>>2,o);b=new THREE.WebGLRenderTarget(W>>2,H>>2,o)}
   const ac=ren.autoClear,sm=ren.shadowMap.autoUpdate;ren.autoClear=false;ren.shadowMap.autoUpdate=false;ren.copyFramebufferToTexture(null0,bild);
   hell.uniforms.t.value=bild;hell.uniforms.p.value.set(1/W,1/H);hell.uniforms.g.value=grenze;pass(hell,a);
   for(const r of[1,2.4]){weich.uniforms.t.value=a.texture;weich.uniforms.p.value.set(4*r/W,0);pass(weich,b);weich.uniforms.t.value=b.texture;weich.uniforms.p.value.set(0,4*r/H);pass(weich,a)}
   dazu.uniforms.t.value=a.texture;dazu.uniforms.k.value=staerke;pass(dazu,null);ren.autoClear=ac;ren.shadowMap.autoUpdate=sm}})();

 /* Werte der Landschaft übernehmen */
 const lichtP=new THREE.Vector3();
 return{U,stoff,himmel,leucht,SONNE,
  landschaft(th,nass){U.uOben.value.set(th.top);U.uRand.value.set(th.bot);U.uBoden.value.set(th.ground);U.uSonne.value.set(th.sun);U.uStadt.value=th.night?1:0;U.uNass.value=nass},
  /* Zwei mitfahrende Lichter: i 0 Turbo oder Funken, i 1 Scheinwerfer */
  licht(i,p,cam,r,f,k){const l=U.uLP.value[i];if(!(k>0)){l.w=0;return}lichtP.copy(p).applyMatrix4(cam.matrixWorldInverse);l.set(lichtP.x,lichtP.y,lichtP.z,r);U.uLC.value[i].set(f).multiplyScalar(k)}}}
