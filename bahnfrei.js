/* Freie Bahn: keine Deko in der Fahrbahn oder in der Flugbahn, und Landungen, die wie gebaut aussehen statt aus dem Nichts anzufangen.
   raum() merkt sich, wo gefahren und geflogen wird. raeumen() schiebt Bäume, Häuser und andere Reihen von dort weg oder nimmt sie heraus.
   landungen() baut Fundament, Anlaufkante und Markierung an jedes Strassenende neben einem Loch. Prüfen: werkzeug/geister.js */
const Z=9,key=(a,b,c)=>a*73856093^b*19349663^c*83492791;
/* Kugeln und Querschnitte in einem Raster. fluege: Liste von Punkten [x,y,z] aus Probeflügen */
export function raum(tr,fluege){
 const H=new Map(),put=(p,o,r)=>{const a=Math.floor((p.x-r)/Z),b=Math.floor((p.y-r)/Z),c=Math.floor((p.z-r)/Z),A=Math.floor((p.x+r)/Z),B=Math.floor((p.y+r)/Z),C=Math.floor((p.z+r)/Z);for(let i=a;i<=A;i++)for(let j=b;j<=B;j++)for(let l=c;l<=C;l++){const q=key(i,j,l);let e=H.get(q);if(!e)H.set(q,e=[]);e.push(o)}};
 for(const t of[tr,tr.cut])if(t)for(let i=t===tr?0:9;i<(t===tr?t.n:t.n-9);i++)if(!t.gap[i])put(t.C[i],{c:t.C[i],T:t.T[i],N:t.N[i],B:t.B[i],w:t.W[i]+(t===tr?t.S[i]-.4:.1),i:t.W[i]-.2},t.W[i]+t.S[i]+1);
 for(const p of fluege)put(p,{p},2.4);
 // Trifft der Punkt? Gibt das Hindernis zurück
 const an=(x,y,z,innen)=>{const e=H.get(key(Math.floor(x/Z),Math.floor(y/Z),Math.floor(z/Z)));if(!e)return null;for(const o of e){if(o.p){if((x-o.p.x)**2+(y-o.p.y)**2+(z-o.p.z)**2<5)return o;continue}const X=x-o.c.x,Y=y-o.c.y,W=z-o.c.z;if(Math.abs(X*o.T.x+Y*o.T.y+W*o.T.z)>1.2)continue;const h=X*o.N.x+Y*o.N.y+W*o.N.z;if(h<.3||h>4.7)continue;if(Math.abs(X*o.B.x+Y*o.B.y+W*o.B.z)<(innen?o.i:o.w))return o}return null};
 const kiste=b=>{for(let i=Math.floor(b.min.x/Z);i<=Math.floor(b.max.x/Z);i++)for(let j=Math.floor(b.min.y/Z);j<=Math.floor(b.max.y/Z);j++)for(let l=Math.floor(b.min.z/Z);l<=Math.floor(b.max.z/Z);l++)if(H.has(key(i,j,l)))return true;return false};
 return{an,kiste}}
export function raeumen(THREE,sc,R,uhr){
 const V=()=>new THREE.Vector3,M=new THREE.Matrix4,A=V(),B=V(),C=V(),box=new THREE.Box3,weg=new Map(),L=[],ort=(x,z)=>Math.round(x*20)+','+Math.round(z*20);sc.updateMatrixWorld(true);
 sc.traverse(o=>{if(o.isInstancedMesh&&o.count&&!o.userData.fest)L.push(o)});
 const trifft=(g,m,innen)=>{const p=g.attributes.position,ix=g.index,n=ix?ix.count:p.count,e=m.elements,P=(v,j)=>v.fromBufferAttribute(p,ix?ix.getX(j):j).applyMatrix4(m);for(let j=0;j<n;j+=3){P(A,j);P(B,j+1);P(C,j+2);const s=Math.min(60,Math.max(1,Math.ceil(Math.max(A.distanceTo(B),A.distanceTo(C),B.distanceTo(C))/1.6)));for(let a=0;a<=s;a++)for(let b=0;b<=s-a;b++){const u=a/s,v=b/s,w=1-u-v,t=R.an(A.x*w+B.x*u+C.x*v,A.y*w+B.y*u+C.y*v,A.z*w+B.z*u+C.z*v,innen);if(t)return t}}return null};
 for(const o of L){const g=o.geometry;if(!g.boundingBox)g.computeBoundingBox();for(let i=0;i<o.count;i++){o.getMatrixAt(i,M);M.premultiply(o.matrixWorld);const e=M.elements,k=ort(e[12],e[14]);if(weg.has(k)||Math.abs(e[0])+Math.abs(e[1])+Math.abs(e[2])<.01)continue;if(!R.kiste(box.copy(g.boundingBox).applyMatrix4(M)))continue;const t=trifft(g,M);if(!t)continue;
   // Neben der Strasse: nach aussen schieben, sonst heraus damit
   let neu=null;if(t.c){const d=(e[12]-t.c.x)*t.B.x+(e[14]-t.c.z)*t.B.z,s=Math.sign(d)||1,h=Math.hypot(t.B.x,t.B.z);if(h>.8)for(let q=2;q<=12&&!neu;q+=2){const N=M.clone();N.elements[12]+=t.B.x/h*s*q;N.elements[14]+=t.B.z/h*s*q;if(!trifft(g,N))neu=[t.B.x/h*s*q,t.B.z/h*s*q]}}
   weg.set(k,neu)}}
 // Rumpf, Lichter und Schmuck desselben Dings stehen am gleichen Ort und gehen gemeinsam
 if(weg.size)for(const o of L){let neu=false;for(let i=0;i<o.count;i++){o.getMatrixAt(i,M);const e=M.elements,k=ort(e[12]+o.matrixWorld.elements[12],e[14]+o.matrixWorld.elements[14]);if(!weg.has(k))continue;const d=weg.get(k);if(d){e[12]+=d[0];e[14]+=d[1]}else M.makeScale(0,0,0).setPosition(e[12],-500,e[14]);o.setMatrixAt(i,M);neu=true}if(neu){o.instanceMatrix.needsUpdate=true;if(o.boundingSphere)o.computeBoundingSphere()}}
 return weg.size+stuecke(THREE,sc,R,uhr,trifft)}
/* Aus Teilen zusammengesetzte Bauten: kleine Stücke (Pfosten, Steine, Lämpchen), die in die Bahn ragen, fallen weg. Was sich bewegt, bleibt. In Flächen wie Mauern öffnet sich nur, was wirklich in der Fahrbahn oder Flugbahn steht */
function stuecke(THREE,sc,R,uhr,trifft){
 const L=[];sc.traverse(o=>{if(o.isMesh&&!o.isInstancedMesh&&o.geometry.userData.stueck?.length>1&&!o.userData.fest)L.push([o,o.matrixWorld.clone()])});
 try{for(const t of[1,7.3]){uhr?.(0,t);sc.updateMatrixWorld(true);for(const e of L)if(!e[0].matrixWorld.equals(e[1]))e[0]=null;for(let i=L.length;i--;)if(!L[i][0])L.splice(i,1)}}catch(e){console.warn('stuecke',e);return 0}
 const b=new THREE.Box3,v=new THREE.Vector3,g=new THREE.BufferGeometry;let z=0;
 for(const[o,m]of L){const p=o.geometry.attributes.position;if(!o.geometry.boundingBox)o.geometry.computeBoundingBox();if(!R.kiste(b.copy(o.geometry.boundingBox).applyMatrix4(m)))continue;let a=0,neu=false;for(const e of o.geometry.userData.stueck){const s=a;a=e;b.makeEmpty();for(let i=s;i<e;i++)b.expandByPoint(v.fromBufferAttribute(p,i));if(b.getSize(v).length()>(o.geometry.userData.flaeche?24:16))continue;b.applyMatrix4(m);if(!R.kiste(b))continue;g.setAttribute('position',new THREE.BufferAttribute(p.array.subarray(s*3,e*3),3));if(!trifft(g,m,o.geometry.userData.flaeche))continue;for(let i=s*3;i<e*3;i+=3){p.array[i]=p.array[s*3];p.array[i+1]=p.array[s*3+1];p.array[i+2]=p.array[s*3+2]}neu=true;z++}if(neu)p.needsUpdate=true}
 return z}
/* Strassenenden an Löchern: vorne eine gewölbte Kante, darunter ein Fundament bis zum Boden, auf der Strasse Balken und Pfeile, an den Ecken Leuchten */
export function landungen({KF,THREE,G,Bake,stoff,ART,tr,th,WL,sc,height,vMat,farben,art}){
 const V=(x=0,y=0,z=0)=>new THREE.Vector3(x,y,z),n=tr.n,p=[],f=[],m=[],F=new THREE.Color(),b=new Bake(),l=new Bake(),mod=i=>((i%n)+n)%n;
 const quad=(a,c,d,e,farbe,ma)=>{F.set(farbe);for(const q of[a,c,d,a,d,e]){p.push(q.x,q.y,q.z);f.push(F.r,F.g,F.b);m.push(ma)}};
 for(const{r,u:s0,l:kl}of tr.kanten){const ds=tr.ds,a=mod(Math.ceil(r.u+10/ds));
  for(const[i0,g]of[[s0,1],[a,-1]]){const Fb=farben(i0/n),land=g>0,t=tr.T[i0],hor=V(t.x,0,t.z).normalize(),w=tr.W[i0],s=w+tr.S[i0]+.45,P=(i,x,y)=>tr.C[mod(i)].clone().addScaledVector(tr.B[mod(i)],x).addScaledVector(tr.N[mod(i)],y);
   // Führt darunter eine andere Strasse durch, bleibt der Rumpf kurz
   let frei=1;const W2=s+8;for(let j=0;j<n;j++){const d=Math.min(mod(j-i0),mod(i0-j));if(d*ds<46)continue;const c=tr.C[j];if(c.y<tr.C[i0].y-2&&Math.hypot(c.x-tr.C[i0].x,c.z-tr.C[i0].z)<W2+16+tr.W[j]+tr.S[j])frei=0}if(tr.cut)for(const c of tr.cut.C)if(c.y<tr.C[i0].y-2&&Math.hypot(c.x-tr.C[i0].x,c.z-tr.C[i0].z)<W2+20)frei=0;
   const nr=8,len=land?kl:0,tief=(q,x,oben)=>{const d=V(q.x,0,q.z),h=height(q.x,q.z)-1.5,T=oben-q.y;return frei&&oben-h<44?h:oben-(frei?13:4.5)*(1-Math.abs(x)*.35)};
   // Oberkante: von der Strasse aus nach vorne gewölbt hinunter
   const rand=q=>{const x0=[-1,-w/s,-w/s*.5,0,w/s*.5,w/s,1];const v=i0-q*len/ds,i=Math.floor(v),y=-KF*q*q*len-(len?.02:.9);return x0.map(x=>P(i,x*s,y).lerp(P(i+1,x*s,y),v-i))};
   const K=[];for(let k=0;k<=5;k++)K.push(rand(k/5));if(len)for(let k=0;k<5;k++)for(let x=0;x<6;x++)quad(K[k][x],K[k][x+1],K[k+1][x+1],K[k+1][x],x===0||x===5?Fb.sh:k%2?Fb.road:Fb.streif,x===0||x===5?art.rand:ART.bande);
   // Fundament: Front, dann den Seiten entlang unter die Strasse zurück
   const front=K[len?5:0],U=front.map((q,x)=>V(q.x+(frei?0:hor.x*g*3),tief(q,x/3-1,q.y),q.z+(frei?0:hor.z*g*3))),lag=(A,B,C,D,c)=>{const H=Math.max(A.y-D.y,B.y-C.y),z=Math.max(1,Math.min(7,Math.round(H/4.5)));for(let q=0;q<z;q++){const L=(a,b,t)=>a.clone().lerp(b,t);quad(L(A,D,q/z),L(B,C,q/z),L(B,C,(q+1)/z),L(A,D,(q+1)/z),(q+c)%2?Fb.wand:Fb.wand2,art.wand)}};
   for(let x=0;x<6;x++)lag(front[x],front[x+1],U[x+1],U[x],x);
   const tiefe=Math.ceil((land?r.f?26:14:12)/ds);
   for(const sg of[0,6]){let A=front[sg],B=U[sg];const xx=sg?1:-1;for(let k=0;k<=tiefe;k+=2){const i=i0+g*k;if(k&&(tr.gap[mod(i)]))break;const S=tr.W[mod(i)]+tr.S[mod(i)]+.45,q=P(i,xx*S,-.9),z=k/tiefe,fl=frei&&q.y-height(q.x,q.z)<44;let y=tief(q,xx,q.y);if(!fl)y=q.y+(y-q.y)*(1-z);lag(A,q,V(q.x,y,q.z),B,k/2);A=q;B=V(q.x,y,q.z)}}
   // Unterseite, wenn es schwebt
   if(!frei||front[3].y-height(front[3].x,front[3].z)>=44){const e=P(i0+g*tiefe,0,-1.3);for(let x=0;x<6;x++)quad(U[x],U[x+1],e,e,Fb.wand2,art.wand)}
   // Schwebt der Rumpf, tragen ihn Pfeiler bis auf den Grund, wo darunter keine Strasse durchführt
   for(const d of[5,tiefe*ds*.75])for(const q of[-.62,.62]){const i=mod(i0+g*Math.round(d/ds)),c=P(i,q*(tr.W[i]+tr.S[i]),-2.2),h=height(c.x,c.z)-1;if(c.y-h<6||c.y-h>90)continue;let platz=true;for(const o of[tr,tr.cut])if(o)for(let j=0;j<o.n&&platz;j++){const e=o.C[j];if(e.y<c.y-3&&Math.hypot(e.x-c.x,e.z-c.z)<o.W[j]+o.S[j]+3)platz=false}
    if(platz)b.als(null).add(G.cyl8,Fb.wand,c.x,(c.y+h)/2,c.z,1.7,c.y-h,1.7).add(G.cyl8,Fb.wand2,c.x,c.y-.9,c.z,2.6,1.8,2.6)}
   if(!land)continue;
   // Balken wie auf einer Landebahn, danach Pfeile in Fahrtrichtung
   const auf=(d,x)=>{const i=i0+Math.floor(d/ds),q=d/ds%1;return P(i,x,.035).lerp(P(i+1,x,.035),q)},streif=(d0,d1,x0,x1,y0=x0,y1=x1)=>{for(let d=d0;d<d1-.01;d+=2){const e=Math.min(d1,d+2),t=(d-d0)/(d1-d0),z=(e-d0)/(d1-d0),X=(a,b,t)=>a+(b-a)*t;quad(auf(d,X(x0,y0,t)),auf(d,X(x1,y1,t)),auf(e,X(x1,y1,z)),auf(e,X(x0,y0,z)),Fb.streif,ART.bande)}};
   for(let x=0;x<8;x++){const X=(x+.5)/4*w*.86-w*.86;streif(1.5,r.f?8.5:5,X-w*.062,X+w*.062)}
   if(r.f)for(const d of[12,18])for(const q of[-1,1])streif(d,d+5,q*w*.5-.8,q*w*.5+.8,-.8,.8);
   for(const q of[-1,1]){const o=P(i0,q*(s+.9),0),ry=Math.atan2(t.x,t.z);b.als('metall').add(G.cyl8,Fb.wand,o.x,o.y-.6,o.z,1,3.2,1).als('lack').add(G.cyl8,Fb.mast,o.x,o.y+2,o.z,.5,2.6,.5);l.add(G.kug,Fb.licht,o.x,o.y+3.7,o.z,.75,.75,.75);
    if(r.f)for(let k=1;k<4;k++){const u=P(i0+Math.round(k*7/ds),q*(tr.W[mod(i0+Math.round(k*7/ds))]+tr.S[mod(i0+Math.round(k*7/ds))]+.25),1.25);l.add(G.kug,Fb.licht,u.x,u.y,u.z,.3,.3,.3)}}
  }}
 if(!p.length)return;const g=new THREE.BufferGeometry();for(const[k,a,z]of[['position',p,3],['color',f,3],['mt',m,1]])g.setAttribute(k,new THREE.Float32BufferAttribute(a,z));g.computeVertexNormals();const M=new THREE.Mesh(g,stoff({side:THREE.DoubleSide}));M.receiveShadow=true;sc.add(M);
 if(b.p.length){const k=new THREE.Mesh(b.geo(),vMat);k.castShadow=true;sc.add(k);sc.add(new THREE.Mesh(l.geo(),new THREE.MeshBasicMaterial({vertexColors:true})))}}
