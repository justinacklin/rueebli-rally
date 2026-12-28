/* Itemboxen und Schanzen. Hier steht nur das Aussehen, die Regeln bleiben in index.html.
   Itembox: taumelnder Glaswürfel mit schillernden Kanten, das Fragezeichen darin schaut immer zur Kamera.
   Schanze: Leuchtfeld mit laufenden Pfeilen in einem Metallrahmen. Orange heisst Sprung, Blau heisst Gleiter. */
const GR=1.42,HOCH=.3; // Kantenlänge der Box, und wie viel höher sie schwebt als der Punkt, an dem man sie einsammelt
/* Hängt eigenen Code an den gemeinsamen Shader aus stoffe.js an */
const dazu=(m,name,v,f)=>{const alt=m.onBeforeCompile,k=m.customProgramCacheKey();m.onBeforeCompile=(s,r)=>{alt(s,r);v&&v(s);f(s)};m.customProgramCacheKey=()=>k+name;return m};

function fragezeichen(THREE){
 const L=[];for(let i=0;i<=16;i++){const a=(178-i/16*226)*Math.PI/180;L.push([Math.cos(a)*.215,.17+Math.sin(a)*.215])}
 L.push([.065,-.055],[.012,-.115],[0,-.175],[0,-.225]);
 const teil=(b,d,z,f)=>{const l=[],r=[];L.forEach((p,i)=>{const q=L[Math.max(0,i-1)],s=L[Math.min(L.length-1,i+1)],x=s[0]-q[0],y=s[1]-q[1],n=Math.hypot(x,y),e=i===0?b-.082:i===L.length-1?.082-b:0,k=i===0?-e:e; // die Enden wachsen mit dem Rand
    const X=p[0]+x/n*k,Y=p[1]+y/n*k;l.push(new THREE.Vector2(X-y/n*b,Y+x/n*b));r.unshift(new THREE.Vector2(X+y/n*b,Y-x/n*b))});
  const pu=new THREE.Shape();pu.absarc(0,-.4,b*1.12,0,Math.PI*2);const g=new THREE.ExtrudeGeometry([new THREE.Shape([...l,...r]),pu],{depth:d,bevelEnabled:true,bevelSize:.018,bevelThickness:.03,bevelSegments:2,curveSegments:10});g.translate(0,.04,z);
  const P=g.attributes.position,N=g.attributes.normal,c=[];for(let i=0;i<P.count;i++)f(N.getX(i),N.getY(i),N.getZ(i),P.getY(i),c);return[P.array,N.array,c]};
 const A=[teil(.13,.04,-.09,(x,y,z,h,c)=>{const k=.5+.5*Math.max(0,y);c.push(.045*k,.07*k,.24*k)}),teil(.082,.06,-.01,(x,y,z,h,c)=>{const k=Math.min(1,.52+.42*z+.3*y-.12*x),t=Math.max(0,.1-h)*.35;c.push(k*(1-t),k*(1-t*.6),k)})];
 const g=new THREE.BufferGeometry();[['position',3],['normal',3],['color',3]].forEach(([n,s],i)=>g.setAttribute(n,new THREE.Float32BufferAttribute(A.flatMap(a=>[...a[i]]),s)));return g}

export function boxen({THREE,G,stoff,ART,sc,liste,cam}){
 const n=Math.max(1,liste.length),wg=G.rb.clone(),z=wg.attributes.position.count;wg.setAttribute('color',new THREE.Float32BufferAttribute(new Array(z*3).fill(1),3));wg.setAttribute('mt',new THREE.Float32BufferAttribute(new Array(z).fill(ART.glas),1));
 const glas=dazu(stoff({transparent:true,depthWrite:false,side:THREE.DoubleSide}),'box',s=>{s.vertexShader='varying float vPh;\n'+s.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\n vPh=instanceMatrix[3].x*.11+instanceMatrix[3].z*.07;')},
  s=>{s.fragmentShader='varying float vPh;\n'+s.fragmentShader.replace('#include <opaque_fragment>',`{vec3 q=abs(vO)*2.;float g=max(q.x,max(q.y,q.z)),e=q.x+q.y+q.z-g-min(q.x,min(q.y,q.z)),aa=fwidth(e);
  float kante=smoothstep(.82-aa,.84+aa,e),innen=smoothstep(.76-aa,.77+aa,e)*(1.-kante);vec3 si=normalize(vViewPosition);float f=1.-clamp(abs(dot(si,normal)),0.,1.);
  // Schillern: die Farbe wandert mit Blickwinkel, Ort auf der Fläche und Zeit
  float k=dot(vO,vec3(.5,.62,.38))+f*.55+vPh+uT*.16;vec3 reg=.5+.5*cos(6.2832*(k+vec3(0.,.33,.67)));
  float glanz=smoothstep(.10,.0,abs(fract(dot(vO,vec3(.7,1.,.5))*.55-uT*.35+vPh)-.5)-.05);
  vec3 fl=mix(vec3(.62,.80,1.),reg,.88),ka=mix(vec3(1.),reg,.62);
  vec3 c=mix(fl*(.62+.5*f)+outgoingLight*.35,ka*(.78+.3*f)+outgoingLight*.12,kante);float a=mix(.27+.5*f*f+glanz*.3,gl_FrontFacing?.8:1.,kante);c+=glanz*(1.-kante)*.35;c=mix(c,reg*.55,innen*.55);a+=innen*.2;
  if(!gl_FrontFacing){c*=.82;a*=.8;}outgoingLight=c;diffuseColor.a=a;}
 #include <opaque_fragment>`)});
 const mk=(g,m,o)=>{const i=new THREE.InstancedMesh(g,m,n);i.count=liste.length;i.frustumCulled=false;i.userData.fest=1;i.renderOrder=o;i.instanceMatrix.setUsage(THREE.DynamicDrawUsage);sc.add(i);return i};
 const fg=fragezeichen(THREE),fm=new THREE.MeshBasicMaterial({vertexColors:true});
 const sg=new THREE.CircleGeometry(1,20).rotateX(-Math.PI/2),c=sg.attributes.position.count,rgba=[];for(let i=0;i<c;i++)rgba.push(.02,.03,.08,i?0:.55);sg.setAttribute('color',new THREE.Float32BufferAttribute(rgba,4));
 const sm=new THREE.MeshBasicMaterial({vertexColors:true,transparent:true,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-2,polygonOffsetUnits:-2});
 const S=mk(sg,sm,1),F=mk(fg,fm,0),W=mk(wg,glas,3);
 // Splitter beim Einsammeln
 const NS=96,pg=new THREE.CylinderGeometry(.6,.6,.12,3).toNonIndexed(),pc=pg.attributes.position.count;pg.setAttribute('color',new THREE.Float32BufferAttribute(new Array(pc*3).fill(1),3));pg.setAttribute('mt',new THREE.Float32BufferAttribute(new Array(pc).fill(ART.glas),1));
 const P=new THREE.InstancedMesh(pg,stoff({transparent:true,opacity:.82,depthWrite:false,emissive:0x445066}),NS),sp=[...Array(NS)].map(()=>({t:0,p:new THREE.Vector3(),v:new THREE.Vector3(),a:new THREE.Vector3(),w:0,s:0,T:1}));P.frustumCulled=false;P.userData.fest=1;P.renderOrder=4;sc.add(P);let ns=0,lebt=0;
 const M=new THREE.Matrix4(),Q=new THREE.Quaternion(),E=new THREE.Euler(),q=new THREE.Quaternion(),v=new THREE.Vector3(),g=new THREE.Vector3(),Y=new THREE.Vector3(0,1,0),far=new THREE.Color();
 for(let i=0;i<NS;i++){P.setMatrixAt(i,M.makeScale(0,0,0));P.setColorAt(i,far.set('#ffffff'))}
 return{hoch:HOCH,
  splitter(p,m=14){for(let i=0;i<m;i++){const o=sp[ns],r=()=>Math.random()*2-1;o.T=o.t=.45+Math.random()*.4;o.p.copy(p).addScaledVector(Y,HOCH).add(v.set(r(),r(),r()).multiplyScalar(.5));o.v.set(r()*6,1.5+Math.random()*6,r()*6);o.a.set(r(),r(),r()).normalize();o.w=6+Math.random()*12;o.s=.16+Math.random()*.24;P.setColorAt(ns,far.setHSL((i/m+Math.random()*.1)%1,.85,.76));ns=(ns+1)%NS}P.instanceColor.needsUpdate=true;lebt=1},
  /* s: Grösse jeder Box, 0 = eingesammelt */
  tick(dt,t){liste.forEach((a,i)=>{const s=a.s,ph=i*1.7,o=a.oben?1:0;v.copy(a.p).addScaledVector(Y,HOCH+Math.sin(t*2.2+i*.9)*.09);
    Q.setFromEuler(E.set(t*(o?-.75:.8)+ph,t*(o?-1.25:1.1)+ph*.6,Math.sin(t*.7+ph)*.5));W.setMatrixAt(i,M.compose(v,q.copy(a.q).multiply(Q),g.setScalar(Math.max(1e-4,s*GR))));
    F.setMatrixAt(i,M.compose(v,cam.quaternion,g.setScalar(Math.max(1e-4,s*GR*.8*(1+.07*Math.sin(t*4.2+i))))));
    v.copy(a.boden);S.setMatrixAt(i,M.compose(v,a.q,g.setScalar(o?1e-4:Math.max(1e-4,s*GR*.92))))});for(const m of[S,F,W])m.instanceMatrix.needsUpdate=true;
   if(lebt){lebt=0;sp.forEach((o,i)=>{if(o.t<=0)return;o.t-=dt;if(o.t>0)lebt=1;o.v.y-=13*dt;o.p.addScaledVector(o.v,dt);P.setMatrixAt(i,M.compose(o.p,q.setFromAxisAngle(o.a,o.w*o.t),g.setScalar(o.t>0?o.s*Math.min(1,o.t/o.T*1.8):0)))});P.instanceMatrix.needsUpdate=true}}}}

/* Alle Schanzen einer Strecke in zwei Meshes: Gestell und Leuchtfeld */
export function schanzen({THREE,stoff,ART,vMat,sc,tr,newF,RAMP,RH,MINI}){
 const A={p:[],n:[],c:[],m:[]},L={p:[],n:[],c:[],m:[],s:[]},V=()=>new THREE.Vector3(),a=V(),b=V(),c=V(),d=V(),e1=V(),e2=V(),N=V(),cc=new THREE.Color();
 const vier=(D,P,farbe,mt,sp)=>{cc.set(farbe);e1.subVectors(P[2],P[0]);e2.subVectors(P[3],P[1]);N.crossVectors(e1,e2);if(N.lengthSq()<1e-9)return;N.normalize();for(const i of[0,1,2,0,2,3]){const p=P[i];D.p.push(p.x,p.y,p.z);D.n.push(N.x,N.y,N.z);D.c.push(cc.r,cc.g,cc.b);D.m.push(mt);sp&&D.s.push(...sp[i])}};
 /* ort(l,s,y,o): Punkt l quer, s der Länge nach, y über der Fahrfläche. boden(l,s,y,o): dasselbe über der Strasse */
 const bau=({ort,boden,w,l,h,seg,blau,klein})=>{const F=blau?{rahmen:'#e9f3fa',tief:'#123a55',feld:'#0660b0',hell:'#38d6ff',warn:['#1c86d8','#eaf8ff']}:{rahmen:'#f4efe6',tief:'#4a2412',feld:'#c93f00',hell:'#ffb01f',warn:['#ff7417','#fff3dc']};
  const r=klein?.26:.85,o=klein?.13:.36,sw=klein?.12:.4,wi=w-r,nk=Math.max(1,Math.round(wi*2/(klein?4:5.6))),kb=wi*2/nk;
  for(let z=0;z<seg;z++){const s0=z/seg*l,s1=(z+1)/seg*l,band=(D,l0,y0,l1,y1,f,m,sp,B0=ort,B1=ort)=>vier(D,[B0(l0,s0,y0,a),B1(l1,s0,y1,b),B1(l1,s1,y1,c),B0(l0,s1,y0,d)],f,m,sp);
   // Leuchtfeld
   const x0=Math.max(s0,sw),q=(x,s)=>[(x+wi)/kb,s,kb];if(s1>sw)for(let k=0;k<nk;k++){const l0=-wi+k*kb,l1=l0+kb;vier(L,[ort(l0,x0,.05,a),ort(l1,x0,.05,b),ort(l1,s1,.05,c),ort(l0,s1,.05,d)],F.feld,ART.gummi,[q(l0,x0),q(l1,x0),q(l1,s1),q(l0,s1)])}
   // Wangen: schräg angesetzt, oben ein Leuchtstreifen, aussen Warnstreifen
   for(const g of[1,-1]){const t=(D,l0,y0,l1,y1,f,m,sp,B0,B1)=>g>0?band(D,l0,y0,l1,y1,f,m,sp,B0,B1):band(D,-l1,y1,-l0,y0,f,m,sp,B1,B0),i=wi,k1=i+r*.22,k2=i+r*.42,k3=i+r*.66,k4=i+r*.86;
    t(A,i,.04,k1,o*.85,F.rahmen,ART.lack);t(A,k1,o*.85,k2,o,F.rahmen,ART.lack);t(L,k2,o+.005,k3,o+.005,F.hell,ART.matt,[[0,s0,-1],[0,s0,-1],[0,s1,-1],[0,s1,-1]]);t(A,k3,o,k4,o*.9,F.rahmen,ART.lack);t(A,k4,o*.9,w,o*.45,F.rahmen,ART.lack);
    t(A,w,o*.45,w,-.0,F.rahmen,ART.lack);t(A,w,0,w,-.02,z%2?F.warn[0]:F.warn[1],ART.lack,null,ort,(l,s,y,o)=>{ort(l,s,0,o);boden(l,s,.12,e1);return o.lerp(e1,.55)});
    t(A,w,0,w,-.1,'#2b303a',ART.metall,null,(l,s,y,o)=>{ort(l,s,0,o);boden(l,s,.12,e1);return o.lerp(e1,.55)},boden)}}
  // Schwelle vorne und Kante oben
  const quer=(D,s0,y0,s1,y1,f,m,sp,B0=ort,B1=ort,x=w)=>{const n=klein?4:Math.round(x);for(let k=0;k<n;k++){const l0=-x+k*2*x/n,l1=l0+2*x/n;vier(D,[B0(l0,s0,y0,a),B0(l1,s0,y0,b),B1(l1,s1,y1,c),B1(l0,s1,y1,d)],typeof f==='string'?f:f[k%2],m,sp)}},gl=[[0,l,-1],[0,l,-1],[0,l,-1],[0,l,-1]];
  quer(A,0,.0,sw*.5,.055,F.rahmen,ART.lack,null,boden,ort);quer(A,sw*.5,.055,sw,.055,'#2b303a',ART.gummi,null,ort,ort,wi);
  const kl=klein?.09:.26,rp=(l0,s,y,o)=>ort(l0,s,y,o);quer(L,l-kl,.056,l,.056,'#fff3c4'&&F.hell,ART.matt,gl,rp,rp,wi);
  // Rückseite: Kante, Leuchtband, dunkle Wand mit Rippen
  const hinten=(y,vor=0)=>(l0,s,_,o)=>{boden(l0,l,h*y+(y>=1?.05:0),o);if(vor){boden(l0,l+1,0,e1).sub(boden(l0,l,0,e2));o.addScaledVector(e1,vor)}return o},wand=(D,y0,v0,y1,v1,f,m,sp,x)=>quer(D,0,0,0,0,f,m,sp,hinten(y0,v0),hinten(y1,v1),x);
  const v=klein?.03:.12;wand(A,1,0,1,v,F.rahmen,ART.lack);wand(A,1,v,.86,v,F.rahmen,ART.lack);wand(A,.86,v,.86,0,F.rahmen,ART.lack);wand(L,.86,v*.3,.77,v*.3,F.hell,ART.matt,gl);wand(A,.77,v,.7,v,'#8e97a3',ART.metall);wand(A,.7,0,.12,0,F.tief,ART.metall);wand(A,.14,v,-.02,v,F.warn,ART.lack);wand(A,.14,0,.14,v,F.warn[0],ART.lack);
  if(!klein){const nr=Math.round(w*.8);for(let k=0;k<=nr;k++){const x=-w+.25+k*(2*w-.5)/nr;for(const[x0,v0,x1,v1]of[[-.14,0,-.09,v],[-.09,v,.09,v],[.09,v,.14,0]])vier(A,[hinten(.7,v0)(x+x0,0,0,a),hinten(.7,v1)(x+x1,0,0,b),hinten(.14,v1)(x+x1,0,0,c),hinten(.14,v0)(x+x0,0,0,d)],'#8e97a3',ART.metall)}}};
 const f=newF(),pkt=(u,q,y,o)=>{const x=tr.frame(u,f);return o.copy(x.c).addScaledVector(x.B,q).addScaledVector(x.N,y)};
 for(const r of tr.ramps){const w=tr.frame(r.u,newF()).w,w1=tr.frame(r.u+RAMP/tr.ds,newF()).w,lq=(l,s)=>l*(1+(w1/w-1)*s/RAMP);bau({w,l:RAMP,h:RH,seg:14,blau:r.f,boden:(l,s,y,o)=>pkt(r.u+s/tr.ds,lq(l,s),y,o),ort:(l,s,y,o)=>pkt(r.u+s/tr.ds,lq(l,s),y+RH*Math.pow(Math.min(1,s/RAMP),1.4),o)})}
 for(const m of tr.minis){const x=tr.frame(m.u,newF()),P=(l,s,y,o)=>o.copy(x.c).addScaledVector(x.B,m.lat+l).addScaledVector(x.T,s).addScaledVector(x.N,y);bau({klein:true,w:MINI.w,l:MINI.l,h:MINI.h,seg:5,boden:P,ort:(l,s,y,o)=>P(l,s,y+MINI.h*s/MINI.l,o)})}
 const feld=dazu(stoff({side:THREE.DoubleSide}),'schanze',s=>{s.vertexShader='attribute vec3 sp;varying vec3 vSp;\n'+s.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\n vSp=sp;')},
  s=>{s.fragmentShader='varying vec3 vSp;\n'+s.fragmentShader.replace('#include <opaque_fragment>',`{vec3 roh=vColor;float blau=step(roh.r,roh.b);
  if(vSp.z<0.){outgoingLight=roh*(1.12+.4*sin(vSp.y*1.3-uT*7.));}
  else{float x=(fract(vSp.x)-.5)*vSp.z,ax=abs(x),y=vSp.y,g=vSp.z*.5,ab=fwidth(vSp.x)*vSp.z,py=2.5,v=y+ax*.8-uT*3.6,p=fract(v/py)*py,av=min(fwidth(v),py*.4);
   float rand=smoothstep(g*.86+ab,g*.86-ab,ax),pf=smoothstep(.0,av+.02,p)*smoothstep(1.12+av,1.1,p)*rand,duenn=smoothstep(1.4,1.41+av,p)*smoothstep(1.66+av,1.65,p)*rand;
   float welle=.5+.5*sin(y*.55-uT*3.4),auf=clamp(y/10.,0.,1.);
   vec3 pfeil=mix(mix(vec3(1.,.62,.05),vec3(1.,.93,.42),auf*.7+welle*.3),mix(vec3(.62,.95,1.),vec3(1.),auf*.6+welle*.4),blau);
   vec3 grund=outgoingLight*.55+roh*(.3+.55*auf+.2*welle);
   float fuge=smoothstep(g-.10-ab,g-.05,ax)*smoothstep(g*2.,g,ax);grund*=1.-.6*fuge;
   float vorn=clamp(p/1.1,0.,1.);pfeil=mix(mix(vec3(1.,.40,.0),vec3(.10,.72,1.),blau),pfeil,smoothstep(0.,.75,vorn));outgoingLight=mix(grund*(1.-.35*rand*smoothstep(1.12,1.2,p)*smoothstep(1.4,1.3,p)),pfeil*(1.02+.18*welle),pf);outgoingLight=mix(outgoingLight,pfeil*.9,duenn*.75);}}
 #include <opaque_fragment>`)});
 const M=(D,m)=>{if(!D.p.length)return;const g=new THREE.BufferGeometry();for(const[k,x,n]of[['position',D.p,3],['normal',D.n,3],['color',D.c,3],['mt',D.m,1],...D.s?[['sp',D.s,3]]:[]])g.setAttribute(k,new THREE.Float32BufferAttribute(x,n));const o=new THREE.Mesh(g,m);o.userData.fest=1;o.receiveShadow=true;sc.add(o);return o};
 const K=M(A,vMat);if(K)K.castShadow=true;M(L,feld)}
