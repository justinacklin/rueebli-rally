/* Oberflächenmuster: eine eigene, kachelbare Textur für jedes Material, beim Start auf der Grafikkarte gerechnet.
   Es wird kein Bild geladen. Eine Ebene der Textur gehört zu einer Nummer aus ART (stoffe.js).
   Kanäle: r und g Steigung (für das Relief), b Helligkeit (.5 ist neutral), a Höhe (Vertiefungen dunkel).
   Jede Funktion gibt vec2(Höhe, Helligkeit) zurück, beides 0 bis 1. q läuft von 0 bis 1 über eine Kachel. */
const KOPF=`precision highp float;precision highp int;
uint hu(uvec2 v){v=v*1664525u+1013904223u;v.x+=v.y*1664525u;v.y+=v.x*1664525u;v^=v>>16u;v.x+=v.y*1664525u;v.y+=v.x*1664525u;v^=v>>16u;return v.x;}
float r1(ivec2 p,ivec2 per,int s){p=((p%per)+per)%per;return float(hu(uvec2(p)+uvec2(uint(s)*7919u,uint(s)*104729u))&65535u)/65535.;}
vec2 r2(ivec2 p,ivec2 per,int s){return vec2(r1(p,per,s),r1(p,per,s+57));}
// Weiches Rauschen mit n Zellen pro Kachel
float vn(vec2 q,ivec2 n,int s){vec2 u=q*vec2(n);ivec2 i=ivec2(floor(u));vec2 f=fract(u);f=f*f*f*(f*(f*6.-15.)+10.);
 return mix(mix(r1(i,n,s),r1(i+ivec2(1,0),n,s),f.x),mix(r1(i+ivec2(0,1),n,s),r1(i+ivec2(1,1),n,s),f.x),f.y);}
float fb(vec2 q,ivec2 n,int o,int s){float a=.5,v=0.,w=0.;for(int i=0;i<o;i++){v+=a*vn(q,n,s+i*13);w+=a;a*=.52;n*=2;}return v/w;}
// Zellen: x Abstand zur nächsten, y zur zweitnächsten Mitte, z Zufall der Zelle
vec3 ze(vec2 q,ivec2 n,int s){vec2 u=q*vec2(n);ivec2 i=ivec2(floor(u));vec2 f=fract(u);vec3 o=vec3(9.,9.,0.);
 for(int y=-1;y<=1;y++)for(int x=-1;x<=1;x++){ivec2 c=ivec2(x,y);vec2 d=vec2(c)+.1+.8*r2(i+c,n,s)-f;float l=dot(d,d);if(l<o.x){o.y=o.x;o.x=l;o.z=r1(i+c,n,s+91);}else if(l<o.y)o.y=l;}return vec3(sqrt(o.xy),o.z);}
float ss(float a,float b,float x){return smoothstep(a,b,x);}
// Viele Striche übereinander: Halme, Haare, Blätter, Kratzer. l halbe Länge und b halbe Breite in Zellen, dreh Streuung um die Richtung ri
vec3 stri(vec2 q,ivec2 n,float l,float b,float ri,float dreh,float dichte,int s){vec2 u=q*vec2(n);ivec2 i=ivec2(floor(u));vec2 f=fract(u);vec3 o=vec3(0.);
 for(int y=-2;y<=2;y++)for(int x=-2;x<=2;x++){ivec2 c=ivec2(x,y);float z=r1(i+c,n,s+5);if(r1(i+c,n,s+9)>dichte)continue;vec2 d=f-vec2(c)-r2(i+c,n,s);float a=ri+(r1(i+c,n,s+3)-.5)*dreh;vec2 e=vec2(cos(a)*d.x+sin(a)*d.y,-sin(a)*d.x+cos(a)*d.y);
  e.y+=(z-.5)*.5*e.x*e.x/l;float t=e.x/l;if(abs(t)>1.)continue;float w=b*sqrt(1.-t*t)*(1.-.45*t),k=1.-abs(e.y)/max(w,.001);if(k<=0.)continue;float h=.25+.75*z;if(h>o.x)o=vec3(h,k,t);}return o;}
`;
const M=[
/* matt */`float a=fb(q,ivec2(5),6,1),b=vn(q,ivec2(180),4),c=ze(q,ivec2(70),3).x;float h=a*.55+b*.2+c*.25;return vec2(h,.5+(a-.5)*.9+(b-.5)*.22);`,
/* lack: feine Metallflocken und einzelne Kratzer */`float f=pow(r1(ivec2(floor(q*340.)),ivec2(340),2),9.),a=fb(q,ivec2(4),4,7);vec3 k=stri(q,ivec2(7),1.5,.012,.5,6.3,.45,3);return vec2(.5+(a-.5)*.4-k.y*step(.01,k.x)*.25,.44+f*.4+(a-.5)*.3+step(.01,k.x)*k.y*.4);`,
/* metall: gebürstet */`float a=vn(q,ivec2(3,300),1)*.5+vn(q,ivec2(7,420),2)*.3+vn(q,ivec2(2,90),3)*.35,b=fb(q,ivec2(4),5,8);vec3 k=stri(q,ivec2(6),1.6,.014,.2,1.4,.5,3);float r=step(.01,k.x)*k.y;return vec2(a*.8+b*.1-r*.3,.5+(a-.57)*.8+(b-.5)*.5+r*.35);`,
/* holz: Bretter mit Maserung und Ästen */`float br=floor(q.x*4.),z=r1(ivec2(int(br),0),ivec2(4,1),5);vec2 p=vec2(q.x,q.y+z);float w=fb(p,ivec2(3,2),4,11)*.55;vec3 a=ze(p,ivec2(4,3),21);float ast=step(.62,a.z)*exp(-a.x*a.x*16.);
 float ring=sin((q.x*9.+w*2.3+z*4.+ast*2.4)*6.2832);float fas=vn(p,ivec2(230,7),4)*.6+vn(p,ivec2(420,16),6)*.4;float f=fract(q.x*4.),fug=ss(.0,.022,f)*ss(1.,.978,f);
 float st=step(.985,fract(q.y+z*.83))+0.;fug*=1.-st*.8;float t=.5+ring*.13+(fas-.5)*.55-ast*.28+(z-.5)*.32;return vec2((.55+ring*.06+(fas-.5)*.5)*fug,mix(.08,t,fug));`,
/* stoff: Leinwandbindung */`vec2 u=q*46.;u+=(vec2(vn(q,ivec2(12),1),vn(q,ivec2(12),2))-.5)*.35;ivec2 i=ivec2(floor(u));vec2 f=fract(u)-.5;bool o=((i.x+i.y)&1)==0;vec2 g=o?f:f.yx;float h=sqrt(max(0.,1.-3.7*g.x*g.x))*(.6+.4*cos(g.y*3.1416));
 float fa=vn(q,o?ivec2(420,46):ivec2(46,420),9);return vec2(h*.85+fa*.15,.2+h*.42+(fa-.5)*.3+(vn(q,ivec2(5),6)-.5)*.2);`,
/* gummi */`float a=fb(q,ivec2(8),5,3),b=ze(q,ivec2(90),6).x;return vec2(a*.6+b*.4,.5+(a-.5)*.9+(b-.45)*.25);`,
/* fell: Haarbüschel */`vec2 p=q+vec2(vn(q,ivec2(6),1)-.5,vn(q,ivec2(6),2)-.5)*.05;vec3 a=stri(p,ivec2(26,20),1.75,.23,1.5708,.9,1.,4),b=stri(p,ivec2(40,30),1.7,.2,1.5708,1.1,1.,17);float h=max(a.x*(.55+.45*a.y),b.x*.8*(.55+.45*b.y));float s=vn(p,ivec2(300,14),5);return vec2(h*.8+s*.2,.24+h*.45+(s-.5)*.3);`,
/* fels: Schichten, Brüche, Risse */`float w=fb(q,ivec2(4),6,2);vec2 p=q+(vec2(w,fb(q,ivec2(4),5,9))-.5)*.16;vec3 a=ze(p,ivec2(5,8),5),b=ze(p,ivec2(13,19),7);float r=ss(.0,.12,a.y-a.x),r2=ss(0.,.16,b.y-b.x);float k=fb(q,ivec2(40),4,30);
 float s=.5+.5*sin((q.y*7.+w*3.)*6.2832);float h=(a.z*.34+b.z*.16+w*.22+s*.12+k*.2)*(.45+.55*r)*(.75+.25*r2);return vec2(h,.2+h*.55+(k-.5)*.45+(a.z-.5)*.12);`,
/* laub: Blätter übereinander */`vec3 a=stri(q,ivec2(12),.92,.44,.7,6.3,1.,3),b=stri(q+.037,ivec2(17),.95,.42,.2,6.3,1.,19);bool o=a.x>b.x*.85;vec3 c=o?a:b*vec3(.85,1.,1.);float ri=ss(.93,1.,c.y)*.16;float h=c.x*(.6+.4*c.y);return vec2(h,.12+c.x*.55+c.y*.12+ri+c.z*.07);`,
/* haut: Poren */`vec3 a=ze(q,ivec2(64),4);float b=fb(q,ivec2(6),5,9);return vec2(ss(0.,.45,a.x)*.6+b*.4,.4+ss(0.,.4,a.x)*.1+(b-.5)*.9);`,
/* asphalt: Splitt in Bitumen */`vec3 a=ze(q,ivec2(150),2),b=ze(q,ivec2(84),8);float st=ss(.52,.2,a.x)*(.35+.65*a.z),gr=ss(.42,.16,b.x)*step(.55,b.z);float w=fb(q,ivec2(5),6,4),k=vn(q,ivec2(400),6);float h=max(st*.7,gr)*.8+w*.2;return vec2(h,.2+st*.26*(.4+a.z)+gr*(b.z-.35)*.75+(w-.5)*.55+(k-.5)*.18);`,
/* sand: Rippeln und Körner */`float w=fb(q,ivec2(3),5,2);float ri=.5+.5*sin((q.y*15.+w*4.)*6.2832);ri=pow(ri,1.6);float k=r1(ivec2(floor(q*512.)),ivec2(512),4),k2=vn(q,ivec2(210),5);vec3 s=ze(q,ivec2(38),7);float st=ss(.2,.1,s.x)*step(.86,s.z);float h=ri*.42+w*.3+k2*.2+st*.5;return vec2(h*.8,.36+ri*.16+(w-.5)*.35+(k-.5)*.22+(k2-.5)*.18-st*.2);`,
/* eis: Sprünge und Bläschen */`float w=fb(q,ivec2(4),6,2);vec2 p=q+(vec2(w,vn(q,ivec2(5),8))-.5)*.12;vec3 a=ze(p,ivec2(4),5),b=ze(p,ivec2(11),6);float s=ss(.05,.0,a.y-a.x),s2=ss(.05,0.,b.y-b.x)*.5*step(.5,vn(q,ivec2(5),4));vec3 l=ze(q,ivec2(44),9);float bl=ss(.16,.08,l.x)*step(.8,l.z);return vec2(.6-s*.5-s2*.3+(w-.5)*.25,.36+w*.2+s*.5+s2*.5+bl*.35);`,
/* nass: glatter, dunkler Belag */`vec3 a=ze(q,ivec2(120),2);float w=fb(q,ivec2(4),6,4);float st=ss(.5,.2,a.x)*a.z;return vec2(st*.5+w*.5,.34+st*.22+(w-.5)*.75);`,
/* gras: Halme in drei Lagen */`vec3 a=stri(q,ivec2(34),1.9,.13,1.4,2.6,1.,3),b=stri(q+.21,ivec2(26),1.95,.12,1.8,2.8,1.,23),c=stri(q+.43,ivec2(44),1.8,.15,1.57,4.,1.,43);float h=max(max(a.x*(.7+.3*a.y),b.x*(.7+.3*b.y)),c.x*.7);float w=fb(q,ivec2(4),5,8);float sp=a.x>b.x?a.z:b.z;return vec2(h,.12+h*.5+sp*.09+(w-.5)*.45);`,
/* schnee */`float w=fb(q,ivec2(4),7,2);float g=pow(r1(ivec2(floor(q*400.)),ivec2(400),4),22.);float d=pow(vn(q+w*.1,ivec2(9,4),7),1.5);return vec2(w*.6+d*.4,.36+(w-.5)*.5+d*.22+g*.5);`,
/* putz: gespachtelt */`vec3 a=stri(q,ivec2(9),1.5,.5,.4,6.3,1.,3);float w=fb(q,ivec2(6),6,2),k=vn(q,ivec2(200),4);vec3 z=ze(q+(w-.5)*.1,ivec2(4),6);float r=ss(.02,0.,z.y-z.x)*step(.55,vn(q,ivec2(4),12));float h=a.x*a.y*.4+w*.35+k*.25;return vec2(h*(1.-r*.6),.4+a.x*.12+(w-.5)*.55+(k-.5)*.14-r*.25);`,
/* glas */`return vec2(.5);`,
/* bande: abgestossener Anstrich */`float w=fb(q,ivec2(5),6,2);vec3 k=stri(q,ivec2(8,14),1.7,.03,.0,.7,.7,3);float r=step(.01,k.x)*k.y,ab=ss(.63,.7,fb(q,ivec2(7),6,40));float n=vn(q,ivec2(160),5);return vec2(.6-ab*.4-r*.2+n*.12,.52+(w-.5)*.45-ab*.3+r*.22+(n-.5)*.08);`,
/* berg: grobe Rippen und Schutt */`float w=fb(q,ivec2(5),7,2);vec2 p=q+(vec2(w,fb(q,ivec2(5),6,17))-.5)*.2;float g=1.-abs(2.*fb(p,ivec2(9,5),6,6)-1.);vec3 a=ze(p,ivec2(18,12),8);float h=pow(g,3.)*.6+a.z*.2+w*.2;return vec2(h,.2+h*.6+(w-.5)*.5-ss(.08,0.,a.y-a.x)*.14);`,
/* plast: glatte Haut der neuen Figuren */`return vec2(.5);`];
// Grösste Steigung je Ebene, damit die acht Bit gut ausgenützt sind (steht auch in TAB)
export const STEIL=[24,14,40,40,44,30,34,26,20,24,60,34,26,40,40,14,26,1,24,26,1];
export function musterTextur(THREE,ren,N){
 const n=M.length,rt=new THREE.WebGLArrayRenderTarget(N,N,n,{depthBuffer:false}),t=rt.texture,gl=ren.getContext();
 t.wrapS=t.wrapT=THREE.RepeatWrapping;t.magFilter=THREE.LinearFilter;t.minFilter=THREE.LinearMipmapLinearFilter;t.generateMipmaps=false;t.anisotropy=Math.min(N>512?8:4,ren.capabilities.getMaxAnisotropy());t.colorSpace=THREE.NoColorSpace;
 const roh=new THREE.WebGLRenderTarget(N,N,{depthBuffer:false,minFilter:THREE.NearestFilter,magFilter:THREE.NearestFilter}),cam=new THREE.OrthographicCamera(-1,1,1,-1,0,1),sc=new THREE.Scene(),q=new THREE.Mesh(new THREE.PlaneGeometry(2,2));q.frustumCulled=false;sc.add(q);
 const vs='void main(){gl_Position=vec4(position.xy,0.,1.);}',mat=(f,u={})=>new THREE.RawShaderMaterial({glslVersion:THREE.GLSL3,vertexShader:'in vec3 position;'+vs,fragmentShader:f,uniforms:u,depthTest:false,depthWrite:false,blending:THREE.NoBlending});
 const zwei=mat(`precision highp float;uniform sampler2D t;uniform float K;out vec4 o;float h(ivec2 p){vec4 c=texelFetch(t,(p+${N})%${N},0);return c.r+c.g/255.;}
 void main(){ivec2 p=ivec2(gl_FragCoord.xy);vec2 g=vec2(h(p+ivec2(1,0))-h(p-ivec2(1,0)),h(p+ivec2(0,1))-h(p-ivec2(0,1)))*${(N/2).toFixed(1)}/K;o=vec4(clamp(g*.5+.5,0.,1.),texelFetch(t,p,0).b,h(p));}`,{t:{value:roh.texture},K:{value:1}});
 const ac=ren.autoClear,alt=ren.getRenderTarget();ren.autoClear=false;
 M.forEach((f,i)=>{const m=mat(KOPF+`out vec4 o;vec2 f(vec2 q){${f}}void main(){vec2 v=clamp(f(gl_FragCoord.xy/${N}.),0.,1.);float h=v.x*.996;o=vec4(floor(h*255.)/255.,fract(h*255.),v.y,1.);}`);q.material=m;ren.setRenderTarget(roh);ren.render(sc,cam);
  q.material=zwei;zwei.uniforms.K.value=STEIL[i];ren.setRenderTarget(rt,i);ren.render(sc,cam);m.dispose()});
 ren.setRenderTarget(alt);ren.autoClear=ac;
 // Verkleinerte Stufen für die Ferne. three rechnet sie bei Ebenen nicht selber
 ren.state.activeTexture(gl.TEXTURE0);ren.state.bindTexture(gl.TEXTURE_2D_ARRAY,ren.properties.get(t).__webglTexture);gl.generateMipmap(gl.TEXTURE_2D_ARRAY);ren.state.unbindTexture();
 roh.dispose();zwei.dispose();q.geometry.dispose();return t}
