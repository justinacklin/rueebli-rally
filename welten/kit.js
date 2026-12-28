/* Werkzeugkasten für die Welten: Bauteile, die jede Strecke braucht. Eine Welt ist eine Datei mit Strecke, Farben, Gelände und bau(k) */
/* Kreisbogen für Streckenpunkte. a in Grad, wachsend heisst Rechtskurve. y und rollen laufen vom ersten zum zweiten Wert */
export const bogen=(cx,cz,r,a0,a1,n,y0,y1,w=11,r0=0,r1=r0,rr=r)=>Array.from({length:n},(_,i)=>{const q=n>1?i/(n-1):0,a=(a0+(a1-a0)*q)*Math.PI/180,R=r+(rr-r)*q,e=v=>Math.round(v*10)/10;return[e(cx+Math.cos(a)*R),e(y0+(y1-y0)*q),e(cz+Math.sin(a)*R),w,Math.round(r0+(r1-r0)*q),0]});
export const hash=(x,y=0)=>{const s=Math.sin(x*127.1+y*311.7)*43758.5453;return s-Math.floor(s)};
/* Weiches Rauschen, 0 bis 1 */
export const rausch=(x,y)=>{const i=Math.floor(x),j=Math.floor(y),f=x-i,g=y-j,a=f*f*(3-2*f),b=g*g*(3-2*g);return(hash(i,j)*(1-a)+hash(i+1,j)*a)*(1-b)+(hash(i,j+1)*(1-a)+hash(i+1,j+1)*a)*b};
/* Bake, das sich die Teile merkt und je nach Grösse und Anzahl gröbere Formen nimmt. Spart auf dem Handy Millionen Dreiecke */
let STUFEN=null;
function sparBake({THREE,G,Bake,ART,spar}){
 if(!STUFEN){const S=(w,h)=>new THREE.SphereGeometry(1,w,h),C=(a,n)=>new THREE.CylinderGeometry(a,1,1,n),k=S(6,4),h=(w,q)=>new THREE.SphereGeometry(1,w,q,0,6.2832,0,1.6),T=(a,b)=>new THREE.TorusGeometry(1,.22,a,b),P=(a,b)=>new THREE.CapsuleGeometry(1,2,a,b),rb=new THREE.BoxGeometry(1,1,1),c5=C(1,5),k5=new THREE.ConeGeometry(1,1,5);
  STUFEN=new Map([[G.sph,[G.sph,G.mit,G.kug,k]],[G.fein,[G.fein,G.sph,G.mit,k]],[G.mit,[G.mit,G.mit,G.kug,k]],[G.kug,[G.kug,G.kug,k,k]],[G.cap,[G.cap,P(2,8),P(2,6),P(1,5)]],[G.tor,[G.tor,T(6,16),T(5,12),T(3,8)]],[G.half,[G.half,h(12,6),h(10,4),h(7,3)]],[G.cyl,[G.cyl,C(1,12),G.cyl8,c5]],[G.cyl8,[G.cyl8,G.cyl8,G.cyl8,c5]],[G.cone,[G.cone,new THREE.ConeGeometry(1,1,12),G.cone6,k5]],[G.cone6,[G.cone6,G.cone6,G.cone6,k5]],[G.rb,[G.rb,G.rb,rb,rb]],[G.lo,[G.lo,G.lo,G.stein,new THREE.IcosahedronGeometry(1,0)]],[G.krone,[G.krone,G.krone,G.busch,G.busch]],[G.knolle,[G.knolle,G.knolle,new THREE.IcosahedronGeometry(1,2),G.kug]]]);
  for(const s of STUFEN.values())s.forEach((g,i)=>{if(g.index)s[i]=g.toNonIndexed()})}
 const M=new THREE.Matrix4(),N=new THREE.Matrix3(),E=new THREE.Euler(),Q=new THREE.Quaternion(),P=new THREE.Vector3(),S=new THREE.Vector3(),F=new THREE.Color(),roh=new Map(),flach=g=>{if(!g.index)return g;if(!roh.has(g))roh.set(g,g.toNonIndexed());return roh.get(g)};
 return class extends Bake{constructor(){super();this.t=[]}
  get leer(){return!this.t.length}
  add(g,f,x=0,y=0,z=0,sx=1,sy=1,sz=1,rx=0,ry=0,rz=0){this.t.push([g,f,this.k??null,x,y,z,sx,sy,sz,rx,ry,rz]);this.p.length=1;return this}
  geo(n=1){const w=this.t.map(([g,f,k,,,,a,b,c])=>{const s=STUFEN.get(g===G.krone&&(k??c0(f))!==ART.laub?G.knolle:g);if(!s)return flach(g);const[,m1,m2]=[Math.abs(a),Math.abs(b),Math.abs(c)].sort((x,y)=>x-y),r=n<10?m2:Math.min(m2,m1*1.6),q=n<10?(r<.6?2:r<1.5?1:0):r<(n>100?2:n>30?1:.7)?3:r<3||n>60?2:1;return s[spar&&(n>=10||r<3)?Math.min(3,q+1):q]}),A=w.reduce((a,g)=>a+g.attributes.position.count,0),p=new Float32Array(A*3),v=new Float32Array(A*3),c=new Float32Array(A*3),m=new Float32Array(A),st=[];let o=0;
   this.t.forEach(([,f,k,x,y,z,sx,sy,sz,rx,ry,rz],i)=>{const g=w[i],a=g.attributes.position.array,b=g.attributes.normal.array,e=N.getNormalMatrix(M.compose(P.set(x,y,z),Q.setFromEuler(E.set(rx,ry,rz)),S.set(sx,sy,sz))).elements,h=M.elements;F.set(f);const mt=k??c0(f);for(let j=0;j<a.length;j+=3,o++){const X=a[j],Y=a[j+1],Z=a[j+2],U=b[j],V=b[j+1],W=b[j+2],nx=e[0]*U+e[3]*V+e[6]*W,ny=e[1]*U+e[4]*V+e[7]*W,nz=e[2]*U+e[5]*V+e[8]*W,l=1/(Math.hypot(nx,ny,nz)||1),q=o*3;p[q]=h[0]*X+h[4]*Y+h[8]*Z+h[12];p[q+1]=h[1]*X+h[5]*Y+h[9]*Z+h[13];p[q+2]=h[2]*X+h[6]*Y+h[10]*Z+h[14];v[q]=nx*l;v[q+1]=ny*l;v[q+2]=nz*l;c[q]=F.r;c[q+1]=F.g;c[q+2]=F.b;m[o]=mt}st.push(o)});
   const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(p,3));g.setAttribute('normal',new THREE.Float32BufferAttribute(v,3));g.setAttribute('color',new THREE.Float32BufferAttribute(c,3));g.setAttribute('mt',new THREE.Float32BufferAttribute(m,1));if(n===1)g.userData.teile=this;g.userData.stueck=st;return g}};
 function c0(f){return MATF?.[f]??0}}
let MATF=null;
export function Kit(c){MATF=c.MF;
 const{THREE,V,G,PILZ,vMat,stoff,ART,tr,sc,newF,clamp,lerp,damp,cam,hemi,sun,th}=c,ticks=[],Bake=sparBake(c),K={...c,Bake};
 // Viele gleiche Dinge brauchen weniger Ecken als ein einzelnes grosses
 const leicht=(g,n)=>g instanceof Bake?g.geo(n):g.userData.teile?g.userData.teile.geo(n):g;
 // Nach Gegend aufteilen, damit nur gezeichnet wird, was im Bild oder im Schatten liegt
 const teilen=im=>{const n=im.count;if(n<20||im.geometry.attributes.position.count*n<9000){return im}const Z=new Map(),M=new THREE.Matrix4(),g=new THREE.Group(),a=im.instanceMatrix.array;for(let i=0;i<n;i++){const s=Math.floor(a[i*16+12]/190)+','+Math.floor(a[i*16+14]/190);(Z.get(s)||Z.set(s,[]).get(s)).push(i)}for(const l of Z.values()){const o=new THREE.InstancedMesh(im.geometry,im.material,l.length);l.forEach((i,j)=>{im.getMatrixAt(i,M);o.setMatrixAt(j,M)});o.castShadow=im.castShadow;o.receiveShadow=im.receiveShadow;o.computeBoundingSphere();g.add(o)}sc.remove(im);im.dispose();sc.add(g);return g};
 K.scatter=(g,n,...r)=>teilen(c.scatter(leicht(g,n),n,r[0],r[1],r[2],r[3],r[4],true));
 K.ticks=ticks;K.tick=f=>ticks.push(f);K.n=tr.n;
 K.add=(b,mat=vMat,schatten=true)=>{const m=new THREE.Mesh(b.geo(),mat);m.castShadow=schatten;m.receiveShadow=true;sc.add(m);return m};
 K.hell=new THREE.MeshBasicMaterial({vertexColors:true});K.leucht=b=>K.add(b,K.hell,false);
 K.frameAt=u=>tr.frame(u,newF());
 K.stell=(m,f)=>{m.matrixAutoUpdate=false;m.matrix.makeBasis(f.B,f.N,f.T.clone().negate()).setPosition(f.c);if(!m.parent)sc.add(m);return m};
 // Querschnitt aufrecht: folgt der Strasse, dreht sich aber nicht mit der Neigung mit. m ist die Höhe der Mitte über der Fahrbahn
 K.fest=(u,m=4)=>{const f=K.frameAt(u);f.N0=f.N.clone();f.c.addScaledVector(f.N,m);const up=V(0,1,0);up.addScaledVector(f.T,-up.dot(f.T)).normalize();f.N.copy(up);f.B.crossVectors(f.T,up).normalize();return f};
 K.P=(f,x,y=0,z=0)=>f.c.clone().addScaledVector(f.B,x).addScaledVector(f.N,y).addScaledVector(f.T,z);
 K.u=q=>q*tr.n;
 // Freie Stelle neben der Strecke, auf jeder Höhe
 K.weg=(x,z)=>{let m=1e9;for(let i=0;i<tr.n;i+=2){const p=tr.C[i],d=Math.hypot(p.x-x,p.z-z)-tr.W[i]-tr.S[i];if(d<m)m=d}if(tr.cut)for(const p of tr.cut.C)m=Math.min(m,Math.hypot(p.x-x,p.z-z)-8);return m};
 // Dasselbe, aber nur Strecke, die zwischen den Höhen a und b liegt
 K.weg3=(x,z,a,b)=>{let m=1e9;for(let i=0;i<tr.n;i+=2){const p=tr.C[i];if(p.y<a||p.y>b)continue;const d=Math.hypot(p.x-x,p.z-z)-tr.W[i]-tr.S[i];if(d<m)m=d}if(tr.cut)for(const p of tr.cut.C)if(p.y>a&&p.y<b)m=Math.min(m,Math.hypot(p.x-x,p.z-z)-8);return m};
 /* Für alles, was fliegt oder schwimmt: hebt die Höhe y sanft an, wo es sonst durch die Fahrbahn oder dicht darüber flöge. r ist der halbe Umfang des Dings, frei der Platz über der Strasse */
 let netz=null;const maschen=()=>{netz=new Map();for(const t of[tr,tr.cut])if(t)for(let i=0;i<t.n;i+=3){const p=t.C[i],w=t.W[i]+t.S[i],o=[p.x,p.y,p.z,w];for(let a=Math.floor((p.x-70)/40);a<=Math.floor((p.x+70)/40);a++)for(let b=Math.floor((p.z-70)/40);b<=Math.floor((p.z+70)/40);b++){const q=a*4096+b;(netz.get(q)||netz.set(q,[]).get(q)).push(o)}}};
 K.drueber=(x,y,z,r=4,frei=9)=>{if(!netz)maschen();const l=netz.get(Math.floor(x/40)*4096+Math.floor(z/40));if(!l)return y;let Y=y;for(let q=0;q<2;q++){const y0=Y;for(const[a,h,b,w]of l){const o=h+frei+r;if(y0>=o||y0<h-r-26)continue;const d=Math.hypot(a-x,b-z)-w-r;if(d<34){const f=d<=0?1:1-d/34;Y=Math.max(Y,y0+(o-y0)*f*f*(3-2*f))}}if(Y===y0)break}return Y};
 // Ist an dieser Stelle weder Fahrbahn noch der Raum darüber? r ist der halbe Umfang
 K.frei=(x,y,z,r=1)=>{if(!netz)maschen();for(const[a,h,b,w]of netz.get(Math.floor(x/40)*4096+Math.floor(z/40))||[])if(y+r>h-.5&&y-r<h+7&&Math.hypot(a-x,b-z)<w+r)return false;return true};
 // Senkt eine Fläche, die durch die Fahrbahn stossen würde, knapp unter die Strasse
 K.unter=(x,y,z,tief=1)=>{let m=1e9,f=null,W=0;for(const t of[tr,tr.cut])if(t)for(let i=0;i<t.n;i+=2){const p=t.C[i];if(y<p.y-6||y>p.y+9)continue;const d=(p.x-x)**2+(p.z-z)**2;if(d<m){m=d;f=[p,t.N[i]];W=t.W[i]+t.S[i]+7}}if(!f||m>W*W||f[1].y<.5)return y;const[p,n]=f;return Math.min(y,p.y-((x-p.x)*n.x+(z-p.z)*n.z)/n.y-tief)};
 /* Viele gleiche Dinge: Liste aus [x,y,z,Grösse,Drehung] oder Matrizen */
 K.viele=(geo,liste,mat=vMat,schatten=true)=>{if(!liste.length)return null;const im=new THREE.InstancedMesh(leicht(geo,liste.length),mat,liste.length),M=new THREE.Matrix4(),Q=new THREE.Quaternion(),Y=V(0,1,0);liste.forEach((p,i)=>im.setMatrixAt(i,p.isMatrix4?p:M.compose(V(p[0],p[1],p[2]),Q.setFromAxisAngle(Y,p[4]||0),typeof p[3]==='object'?V(...p[3]):V(p[3]??1,p[3]??1,p[3]??1))));im.castShadow=im.receiveShadow=schatten;im.frustumCulled=false;sc.add(im);return teilen(im)};
 /* Fläche aus Vierecken mit eigener Farbe und eigenem Material */
 K.flaeche=()=>{const p=[],f=[],m=[],C=new THREE.Color(),o={quad(a,b,d,e,farbe,art=0){C.set(farbe);for(const q of[a,b,d,a,d,e]){p.push(q.x,q.y,q.z);f.push(C.r,C.g,C.b);m.push(typeof art==='string'?ART[art]:art)}return o},
  mesh(mat=stoff({side:THREE.DoubleSide}),glatt=false,schatten=false){const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(p,3));g.setAttribute('color',new THREE.Float32BufferAttribute(f,3));g.setAttribute('mt',new THREE.Float32BufferAttribute(m,1));g.computeVertexNormals();g.userData.stueck=Array.from({length:p.length/18},(_,i)=>i*6+6);g.userData.flaeche=1;const M=new THREE.Mesh(g,mat);M.receiveShadow=true;M.castShadow=schatten;sc.add(M);return M},leer:()=>!p.length};return o};
 /* Röhre rund um die Strecke: Höhle, Gang oder Rohr.
    r Radius oder Funktion (Winkel, Anteil) → Radius, farbe(i,k,Winkel,Anteil), art Material, offen(Winkel,Anteil) lässt Löcher, rau Zufall der Wand */
 K.rohr=(q0,q1,{r=19,m=4,seg=22,schritt=3,farbe=()=>'#888',art='fels',offen,rau=0,mat,fest=true,schatten=true,dicke=0})=>{const u0=Math.round(q0*tr.n),u1=Math.round(q1*tr.n),F=K.flaeche(),R=[],nr=Math.max(1,Math.round((u1-u0)/schritt));
  for(let i=0;i<=nr;i++){const u=u0+(u1-u0)*i/nr,f=fest?K.fest(u,m):(()=>{const f=K.frameAt(u);f.c.addScaledVector(f.N,m);return f})(),z=[];for(let k=0;k<=seg;k++){const a=k/seg*Math.PI*2,ra=(typeof r==='function'?r(a,i/nr):r)+(rau?(hash(i*7.3,k%seg)-.5)*rau:0);z.push(K.P(f,Math.cos(a)*ra,Math.sin(a)*ra))}R.push(z)}
  for(let i=0;i<nr;i++)for(let k=0;k<seg;k++){const a=(k+.5)/seg*Math.PI*2;if(offen?.(a,(i+.5)/nr))continue;F.quad(R[i][k],R[i][k+1],R[i+1][k+1],R[i+1][k],farbe(i,k,a,(i+.5)/nr),art)}
  return F.mesh(mat||stoff({side:THREE.DoubleSide,shadowSide:THREE.DoubleSide}),false,schatten)};
 /* Fels hinter einer Steilwand, damit die Bahn nicht frei in der Luft steht */
 K.ruecken=(a,b,farben,{art='fels',mat=c.fMat,dick=11,deckel}={})=>{const B2=new Bake().als(art);for(let i=Math.floor(a*tr.n);i<b*tr.n;i+=3){const p=tr.C[i%tr.n],N=tr.N[i%tr.n];if(N.y>.72||N.y<-.3)continue;const h=Math.hypot(N.x,N.z)||1,nx=N.x/h,nz=N.z/h,o=dick,x=p.x-nx*o,z=p.z-nz*o,g=Math.max(-3,c.height(x-nx*6,z-nz*6)),weit=(y,r)=>(r+1.2+(y-p.y)*N.y)/h;let l=0; // so weit hinter die Steilwand, dass kein Stein durch die Fahrbahn schaut

   for(let y=p.y+tr.W[i%tr.n]-2;y>g-4;y-=7){const q=hash(i,l),w=1+l*.16,v=Math.max(o+l*2.4+q*3,weit(y,(7.5+q*2)*w));B2.add(G.lo,farben[Math.floor(q*farben.length)],p.x-nx*v,y,p.z-nz*v,(7.5+q*2)*w,6.5,(7.5+q*2)*w,0,q*6);l++}if(deckel){const y=p.y+tr.W[i%tr.n]+3,v=Math.max(o+2,weit(y,7));B2.add(G.lo,deckel,p.x-nx*v,y,p.z-nz*v,7,3.4,7,0,hash(i)*3)}}if(B2.p.length)K.add(B2,mat)};
 /* Gemauerter Unterbau unter der Strasse von a bis b. tor(A) gibt eine Unterkante, wo etwas durchführt. zinnen setzt Blöcke auf den Rand */
 K.mauer=(a,b,farben,{art='fels',ab=1.2,tor,zinnen}={})=>{const F=K.flaeche(),n=tr.n;for(let i=Math.floor(a*n);i<b*n;i++){if(tr.gap[i%n])continue;const j=(i+1)%n,A0=tr.C[i%n],Z0=tr.C[j];for(const s of[-1,1]){const w=tr.W[i%n]+tr.S[i%n]+.5,A=A0.clone().addScaledVector(tr.B[i%n],s*w),Z=Z0.clone().addScaledVector(tr.B[j],s*w);let g=Math.min(c.height(A.x,A.z),c.height(Z.x,Z.z))-2;g=tor?.(A,g)??g;const H=A.y-ab-g,dy=Z.y-A.y;for(let l=0;l<Math.ceil(H/5);l++){const y1=A.y-ab-l*5,y2=Math.max(g,y1-5),e=y2===g?0:dy;F.quad(V(A.x,y1,A.z),V(Z.x,y1+dy,Z.z),V(Z.x,y2+e,Z.z),V(A.x,y2,A.z),farben[(l+Math.floor(i/2)*2+l%2)%farben.length],art)}}}
  if(!F.leer())F.mesh();if(zinnen){const l=[];for(let i=Math.floor(a*n);i<b*n;i+=3){if(tr.gap[i%n])continue;for(const s of[-1,1]){const p=tr.C[i%n],w=tr.W[i%n]+tr.S[i%n]+1.5,B=tr.B[i%n];l.push([p.x+B.x*s*w,p.y+B.y*s*w+.6,p.z+B.z*s*w,1,Math.atan2(tr.T[i%n].x,tr.T[i%n].z)])}}K.viele(zinnen,l)}};
 /* Stab von A nach B */
 K.stab=(b,g,farbe,A,B,r,r2=r)=>{const D=B.clone().sub(A),L=D.length(),e=new THREE.Euler().setFromQuaternion(new THREE.Quaternion().setFromUnitVectors(V(0,1,0),D.divideScalar(L||1)));b.add(g,farbe,(A.x+B.x)/2,(A.y+B.y)/2,(A.z+B.z)/2,r,L,r2,e.x,e.y,e.z);return b};
 /* Belag, Rand und Wegweiser für die Abkürzung. belag(i,x) gibt die Farbe von Feld x (0 bis 7), pfosten(b,p,i,Seite) baut den Rand */
 K.nebenweg=({belag,art='sand',mat,pfosten,schild=['#8a5a30','#fff3dc','#ff7417'],jeder=2,hoehe=-.06})=>{const w=tr.cut;if(!w)return;const t=V(),q=(i,x,h=0)=>w.C[i].clone().addScaledVector(w.B[i],x).addScaledVector(w.N[i],h),drin=(p,m=.5)=>{const[i]=tr.nearest(p.x,p.z);t.copy(p).sub(tr.C[i]);return Math.abs(t.y)<8&&Math.abs(t.dot(tr.B[i]))<tr.W[i]+tr.S[i]+m},F=K.flaeche(),b=new Bake();
  for(let i=5;i<w.n-6;i++)for(let x=0;x<8;x++){const a=w.W[i]+1.8,z=w.W[i+1]+1.8,y=x/4-1,A=[q(i,y*a,hoehe),q(i,(y+.25)*a,hoehe),q(i+1,(y+.25)*z,hoehe),q(i+1,y*z,hoehe)];if(A.every(p=>drin(p,-.6)))continue;F.quad(...A,belag(i,x),art)}
  F.mesh(mat);if(pfosten)for(let i=8;i<w.n-8;i+=jeder)for(const e of[-1,1]){const p=q(i,e*(w.W[i]+1.9));if(drin(p,1.6))continue;const z=q(Math.min(i+jeder,w.n-1),e*(w.W[Math.min(i+jeder,w.n-1)]+1.9));pfosten(b,p,i,e,Math.atan2(w.T[i].x,w.T[i].z),drin(z,1.6)?null:z)}
  if(b.p.length)K.add(b);const f=K.frameAt(w.u0-13),s=tr.sg,B2=PILZ(new Bake().als('lack').add(G.cyl8,schild[0],0,1.6,0,.28,4.4,.28).add(G.rb,schild[1],0,3.7,0,5.6,2,.4).als(null).add(G.box,schild[2],s*1.1,3.7,.24,2,.45,.1).add(G.cone6,schild[2],s*2.4,3.7,.24,.7,1.1,.1,0,0,-s*Math.PI/2),-s*1.4,2.95,.35,.75);f.c.addScaledVector(f.B,s*(f.w+f.sh+3.6));K.stell(K.add(B2),f);return{q,drin}};
 /* Drinnen und draussen: Licht, Himmel und Nebel gehen weich ineinander über. wo(p) gibt 0 bis 1 */
 K.drinnen=(wo,{sonne=.2,licht=2.6,oben,unten,nebel})=>{const si=th.si,ai=th.ai,h0=new THREE.Color(th.am),g0=new THREE.Color(th.ag),f0=new THREE.Color(th.fog),h1=new THREE.Color(oben||th.am),g1=new THREE.Color(unten||th.ag),f1=new THREE.Color(nebel||th.fog);let d=0;ticks.push(dt=>{const z=clamp(wo(cam.position));d=dt>0?lerp(d,z,damp(5,dt)):z;sun.intensity=si*(1-d*(1-sonne));hemi.intensity=lerp(ai,licht,d);hemi.color.lerpColors(h0,h1,d);hemi.groundColor.lerpColors(g0,g1,d);sc.fog.color.lerpColors(f0,f1,d)})};
 /* In welchem Abschnitt der Runde ist die Kamera? Weich an den Enden. Für drinnen() */
 K.abschnitt=(a,b,weit=22)=>p=>{let m=1e9,bi=0;for(let i=Math.floor(a*tr.n);i<=b*tr.n;i+=3){const d=tr.C[i%tr.n].distanceToSquared(p);if(d<m){m=d;bi=i}}if(m>weit*weit)return 0;return clamp(Math.min(bi-a*tr.n,b*tr.n-bi)/6)};
 // Teilchen an einem Ort, nur wenn man in der Nähe ist
 K.spritz=(p,weit,rate,f)=>{let z=0;ticks.push(dt=>{if(!(dt>0)||cam.position.distanceToSquared(p)>weit*weit)return;z+=dt*rate;while(z>1){z--;f(c.race().parts)}})};
 K.fertig=()=>(dt,t)=>{for(const f of ticks)f(dt,t)};
 K.kristalle=()=>{const kr=c.kristalle(tr,sc);ticks.push((dt,t)=>{for(const m of kr){m.rotation.y=t*1.8;m.scale.setScalar(1+Math.sin(t*4+m.id)*.05)}})};
 return K}
