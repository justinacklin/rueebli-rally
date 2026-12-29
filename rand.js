/* Streckenrand: Pfosten und Reflektoren an den Banden, Pfeiltafeln in Kurven, Gras, Blumen, Steine und Zuschauer.
   Läuft für jede Strecke von selbst, je nach Boden (saum[i].art). Was höher ist als Gras, steht immer hinter der Bande
   und nie näher als Breite plus Rand plus Abstand an irgendeinem Stück Strasse, auch nicht darüber oder darunter.
   Alles sind viele gleiche Teile in einem Zeichenaufruf, nach Gegend aufgeteilt, damit nur gezeichnet wird, was in der Nähe ist. */
const BLUME={gras:['#ffffff','#ffd23d','#ff6f9f','#8a6bff'],sand:['#ff8a5a','#fff3dc'],schnee:['#dcebfb']};
export function randDeko({THREE,G,Bake,ART,stoff,vMat,sMat,tr,sc,WL,th,saum,height,free,rand,dicht,cam}){
 const V=THREE.Vector3,n=tr.n,ds=tr.ds,M=new THREE.Matrix4(),Q=new THREE.Quaternion(),P=new V(),S=new V(),O=new V(0,1,0),hoch=o=>th.night?new THREE.Color(o).multiplyScalar(.8):new THREE.Color(o),ticks=[],gruppen=[];
 // Viele gleiche Teile: L sind {m Matrix, f Farbe}. fern: ab dieser Entfernung unsichtbar
 const viele=(geo,L,mat,{schatten=true,fern=260}={})=>{const Z=new Map();for(const e of L){const k=Math.floor(e.m.elements[12]/70)+','+Math.floor(e.m.elements[13]/90)+','+Math.floor(e.m.elements[14]/70);(Z.get(k)||Z.set(k,[]).get(k)).push(e)}
  for(const l of Z.values()){const o=new THREE.InstancedMesh(geo,mat,l.length);l.forEach((e,i)=>{o.setMatrixAt(i,e.m);if(e.f)o.setColorAt(i,e.f)});o.castShadow=schatten&&dicht>.7;o.receiveShadow=true;o.computeBoundingSphere();gruppen.push([o,o.boundingSphere,dicht<.7?fern*.5:fern]);sc.add(o)}};
 // Frei von allen anderen Strassenstücken in drei Richtungen?
 const abstand=(p,i,m)=>{for(let j=0;j<n;j+=2){const d=Math.abs(j-i),e=Math.min(d,n-d);if(e*ds<26)continue;const C=tr.C[j],w=tr.W[j]+tr.S[j]+m;if(Math.abs(C.x-p.x)<w&&Math.abs(C.z-p.z)<w&&Math.hypot(C.x-p.x,C.z-p.z)<w&&Math.abs(C.y-p.y)<14)return false}return!tr.cut||tr.cut.C.every((C,j)=>Math.hypot(C.x-p.x,C.z-p.z)>tr.cut.W[j]+3+m||Math.abs(C.y-p.y)>12)};
 const bande=(i,g)=>!tr.gap[i]&&!tr.open[i]&&!(tr.frei[i]&&g===tr.sg)&&!(tr.offen&&tr.offen[g>0?1:0][i]);
 const auf=(i,lat,h,dreh=0,s=1)=>{M.makeBasis(tr.B[i],tr.N[i],P.copy(tr.T[i]).negate());Q.setFromRotationMatrix(M);if(dreh)Q.multiply(new THREE.Quaternion().setFromAxisAngle(O,dreh));P.copy(tr.C[i]).addScaledVector(tr.B[i],lat).addScaledVector(tr.N[i],h);return new THREE.Matrix4().compose(P,Q,S.setScalar(s))};

 const art=i=>saum[i]?.art,plaetze=[];

 /* Zuschauer auf einer kleinen Tribüne am Start, wenn dort Platz ist. Sie hüpfen, wenn man in der Nähe ist */
 // Strahlen von oben zeigen, ob am Platz schon etwas gebaut ist
 {const ray=new THREE.Raycaster(),ab=new V(0,-1,0),besetzt=(x,z,h)=>{ray.set(new V(x,h+61,z),ab);ray.far=60;return ray.intersectObjects(sc.children,true).some(t=>t.object.isMesh&&!t.object.isSprite)};sc.updateMatrixWorld(true);
 if(tr.d.theme!=='papier'&&['gras','sand','schnee','putz','fels'].includes(art(0)))for(const g of[-1,1])for(const u of[Math.round(n-34/ds),Math.round(16/ds)]){const i=((u%n)+n)%n,lat=g*(tr.W[i]+tr.S[i]+5.4),m0=auf(i,lat,0),p=new V().setFromMatrixPosition(m0);let ok=tr.N[i].y>.96;for(const a of[-8,0,8])for(const c of[-1,1,5]){const x=p.x+tr.T[i].x*a+tr.B[i].x*g*c,z=p.z+tr.T[i].z*a+tr.B[i].z*g*c,h=height(x,z);if(!free(x,z,1.6)||h>tr.C[i].y+.8||h<tr.C[i].y-5)ok=false}if(!ok||!abstand(p,i,9))continue;for(const a of[-9.5,-7.5,-4,0,4,7.5,9.5])for(const c of[-1,1.5,3.6,5])if(besetzt(p.x+tr.T[i].x*a+tr.B[i].x*g*c,p.z+tr.T[i].z*a+tr.B[i].z*g*c,p.y))ok=false;if(!ok)continue;plaetze.push(p);
   const gp=new THREE.Group(),b=new Bake(),R=3;gp.matrixAutoUpdate=false;gp.matrix.copy(m0);
   for(let r=0;r<R;r++)b.als('holz').add(G.box,r%2?'#c98a52':'#b87a40',g*(r*1.5),.5+r*.75,0,1.5,.14,15).add(G.box,'#8a5a30',g*(r*1.5-.7),.15+r*.75,0,.1,.75,15);
   for(const z of[-7.2,-2.4,2.4,7.2])b.als('metall').add(G.box,'#8e97a3',g*1.5,-1.6,z,3.8,.14,.14).add(G.box,'#8e97a3',g*3.4,-.7,z,.16,5.2,.16).add(G.box,'#8e97a3',g*-.6,-1.8,z,.16,4,.16);
   b.als('stoff');for(let k=0;k<10;k++)b.add(G.box,k%2?th.kerb[0]:'#ffffff',g*-.82,.42,-6.75+k*1.5,.06,.62,1.5);
   for(const z of[-7.5,7.5])b.als('metall').add(G.cyl8,'#dfe4ea',g*3.4,3.4,z,.06,5,.06).als('stoff').add(G.eck,th.kerb[0],g*3.4,5.2,z,1.7*g,1,1.1,Math.PI/2);
   const T=new THREE.Mesh(b.geo(),vMat);T.castShadow=T.receiveShadow=true;gp.add(T);sc.add(gp);
   // Einfache Tierchen: Bauch, Kopf, Ohren, Arme
   const I1=new THREE.SphereGeometry(1,10,7),I0=new THREE.SphereGeometry(1,6,4),k=new Bake().als('stoff').add(I1,'#ffffff',0,.34,0,.3,.36,.26).als('haut').add(I1,'#ffe2c4',0,.86,0,.3,.29,.28);for(const s of[-1,1])k.add(I0,'#ffe2c4',s*.2,1.12,0,.09,.13,.06).add(I0,'#ffe2c4',s*.33,.74,.03,.07,.2,.07,0,0,-s*2.6).als('glas').add(I0,'#17191d',s*.11,.9,.25,.04,.06,.03).als('haut');k.add(I0,'#7a2a30',0,.76,.25,.08,.05,.03);
   const N=Math.round(30*(dicht<.7?.6:1)),im=new THREE.InstancedMesh(k.geo(),vMat,N),pl=[],FA=['#ff7a5a','#ffd23d','#5ab4ff','#8fdc6a','#ff9fc8','#c8a0ff','#ffffff'];for(let j=0;j<N;j++){const r=j%R;pl.push([g*(r*1.5+.1),.57+r*.75,-6.9+(j/N)*13.8+rand()*.4,rand()*6.3,.85+rand()*.35]);im.setColorAt(j,new THREE.Color(FA[Math.floor(rand()*FA.length)]))}im.frustumCulled=false;im.castShadow=false;gp.add(im);
   const seh=new THREE.Quaternion().setFromAxisAngle(O,g>0?-Math.PI/2:Math.PI/2),setz=t=>{pl.forEach(([x,y,z,o,s],j)=>{const h=Math.abs(Math.sin(t*(4+o*.4)+o));im.setMatrixAt(j,M.compose(P.set(x,y+h*.34*(o>3?1:.35),z),seh,S.set(s,s*(.94+h*.1),s)))});im.instanceMatrix.needsUpdate=true};setz(0);
   ticks.push(t=>{const d=cam.position.distanceToSquared(p);gp.visible=d<90000;if(d<8100)setz(t)})}}

 /* Pfosten mit Reflektor, alle vier Meter aussen an der Bande */
 {const b=new Bake().als('metall').add(G.box,'#8e97a3',0,.42,0,.2,1.5,.26).add(G.box,'#c3cad3',0,1.14,0,.32,.1,.36).add(G.box,'#6b7078',0,.72,-.13,.045,.045,.03).add(G.box,'#6b7078',0,.3,-.13,.045,.045,.03).als('glas').add(G.box,'#ffffff',0,1.0,.135,.12,.16,.03).add(G.box,'#ff5a3a',0,1.0,-.135,.12,.16,.03).geo(),L=[],k=Math.max(1,Math.round(4.2/ds));
  for(let i=0;i<n;i+=k)for(const g of[-1,1])if(bande(i,g)&&bande((i+1)%n,g)&&bande((i+n-1)%n,g)){const m=auf(i,g*(tr.W[i]+tr.S[i]+.52),0);if(abstand(P.setFromMatrixPosition(m),i,.5))L.push({m})};viele(b,L,vMat,{fern:130})}

 /* Pfeiltafeln aussen in engen Kurven */
 {const F=th.kerb||['#ff7417','#ffffff'],b=new Bake().als('lack').add(G.box,'#23262e',0,1.75,0,2.5,1.5,.12).add(G.box,F[0],0,1.75,.03,2.36,1.36,.12);for(const x of[-.62,0,.62])for(const s of[-1,1])b.add(G.box,F[1]===F[0]?'#ffffff':F[1],x,1.75+s*.21,.1,.62,.2,.03,0,0,s*-.78);b.als('metall');for(const s of[-1,1])b.add(G.cyl8,'#8e97a3',s*.85,.5,-.06,.07,1.7,.07).add(G.box,'#dfe4ea',s*1.08,2.28,.1,.07,.07,.04).add(G.box,'#dfe4ea',s*1.08,1.22,.1,.07,.07,.04);const g=b.geo(),RE=[],LI=[],k=Math.max(2,Math.round(9/ds)),w=Math.max(2,Math.round(7/ds));
  for(let i=0;i<n;i+=k){const a=tr.T[i],z=tr.T[(i+w)%n],q=P.copy(z).sub(a).dot(tr.B[i])/(w*ds);if(Math.abs(q)<.017||tr.N[i].y<.75)continue;const s=q>0?-1:1;if(!bande(i,s))continue;const m=auf(i,s*(tr.W[i]+tr.S[i]+1.9),0,s*-.35);P.setFromMatrixPosition(m);if(!abstand(P,i,2.4))continue;(q>0?RE:LI).push({m:s>0?m.multiply(new THREE.Matrix4().makeRotationZ(0)):m})}
  // Die Pfeile zeigen nach rechts, für Linkskurven gespiegelte Form
  const li=g.clone();{const p=li.attributes.position,N=li.attributes.normal;for(let i=0;i<p.count;i++){p.setX(i,-p.getX(i));N.setX(i,-N.getX(i))}if(li.index){const a=li.index.array;for(let i=0;i<a.length;i+=3){const t=a[i];a[i]=a[i+1];a[i+1]=t}}else for(const A of[p,N,li.attributes.color])for(let i=0;i<A.count;i+=3){const t=[A.getX(i),A.getY(i),A.getZ(i)];A.setXYZ(i,A.getX(i+1),A.getY(i+1),A.getZ(i+1));A.setXYZ(i+1,...t)}}
  if(RE.length)viele(g,RE,vMat,{fern:220});if(LI.length)viele(li,LI,vMat,{fern:220})}

 /* Bewuchs. Halme dürfen auf den Rand, alles andere steht hinter der Bande */
 const halme=(f1,f2,m,hoehe,breit)=>{const p=[],no=[],c=[],t=[],A=new THREE.Color(f1).multiplyScalar(.62),B=new THREE.Color(f2);for(let i=0;i<m;i++){const a=i*2.4,q=.05+.3*Math.sqrt(i/m),x=Math.cos(a)*q,z=Math.sin(a)*q,h=hoehe*(.6+(i*7%5)*.14),b=a*1.7,cx=Math.cos(b)*breit,cz=Math.sin(b)*breit,k=1.35+(i%3)*.25;
   // zwei Abschnitte pro Halm, oben gebogen
   const K=[[x-cx,0,z-cz],[x+cx,0,z+cz],[x*k-cx*.7,h*.6,z*k-cz*.7],[x*k+cx*.7,h*.6,z*k+cz*.7],[x*k*1.55,h,z*k*1.55]];for(const[r,s]of[[0,0],[1,0],[2,.6],[1,0],[3,.6],[2,.6],[2,.6],[3,.6],[4,1]]){p.push(...K[r]);no.push(x*.8,1,z*.8);const C=A.clone().lerp(B,s);c.push(C.r,C.g,C.b);t.push(ART.laub)}}
  const g=new THREE.BufferGeometry();for(const[k,a,m]of[['position',p,3],['normal',no,3],['color',c,3],['mt',t,1]])g.setAttribute(k,new THREE.Float32BufferAttribute(a,m));return g};
 const boden=(x,z,s,d)=>new THREE.Matrix4().compose(P.set(x,height(x,z)-.06*s,z),Q.setFromAxisAngle(O,d),S.setScalar(s));
 const L={halm:[],hoch:[],blume:[],stein:[],busch:[],pilz:[],haufen:[],tanne:[]},w=Math.max(1,Math.round(1.6/ds));
 for(let i=0;i<n;i+=w){if(tr.gap[i]||tr.open[i]||tr.N[i].y<.8)continue;const A=art(i);for(const g of[-1,1]){const w0=tr.W[i],s0=tr.S[i];
   // Halme auf dem Rand, zur Bande hin dichter
   if(A==='gras')for(let q=0;q<Math.round(3*dicht);q++){const e=1-rand()*rand()*.75;L.halm.push({m:auf(i,g*(w0+.4+(s0-.7)*e),0,rand()*6.28,.42+rand()*.35)})}
   if(!['gras','sand','schnee','fels'].includes(A))continue;
   // Dahinter
   for(let q=0;q<4*dicht;q++){const z=1.8+rand()*rand()*20,x=tr.C[i].x+tr.B[i].x*g*(w0+s0+z)+(rand()-.5)*2,y=tr.C[i].z+tr.B[i].z*g*(w0+s0+z)+(rand()-.5)*2;if(!free(x,y,1.3)||plaetze.some(p=>Math.hypot(p.x-x,p.z-y)<9.5))continue;const h=height(x,y);if(Math.abs(h-tr.C[i].y)>16||WL?.wasser&&h<WL.wasser[1]+.25)continue;const r=rand(),d=rand()*6.28,B=BLUME[A]||BLUME.gras;
    if(A==='gras'){if(r<.5)L.hoch.push({m:boden(x,y,.7+rand()*.7,d)});else if(r<.8){L.blume.push({m:boden(x,y,.8+rand()*.6,d),f:hoch(B[Math.floor(rand()*rand()*B.length+ (i%n/n)*B.length)%B.length])})}else if(r<.9)L.stein.push({m:boden(x,y,.22+rand()*rand()*.7,d)});else if(r<.97){if(z>4)L.busch.push({m:boden(x,y,.5+rand()*.6,d)})}else L.pilz.push({m:boden(x,y,.3+rand()*.3,d)})}
    else if(A==='schnee'){if(r<.45)L.haufen.push({m:boden(x,y,.4+rand()*.9,d)});else if(r<.6)L.stein.push({m:boden(x,y,.25+rand()*.7,d)});else if(r<.72&&z>6)L.tanne.push({m:boden(x,y,.5+rand()*.5,d)})}
    else if(r<.4)L.stein.push({m:boden(x,y,.15+rand()*rand()*(A==='fels'?1.2:.8),d)});else if(A==='sand'&&r<.6)L.hoch.push({m:boden(x,y,.5+rand()*.5,d)})}}}
 const gr=th.ground,g2=th.ground2,sd=(saum.find(s=>s?.art==='gras')||{}).sh||gr,sandig=!saum.some(s=>s?.art==='gras');
 viele(halme(sd,sd,9,.62,.035),L.halm,sMat,{schatten:false,fern:75});
 viele(halme(sandig?'#8a7a3a':gr,sandig?'#d8c06a':g2,13,1.0,.045),L.hoch,sMat,{schatten:false,fern:120});
 {const p=[],no=[],c=[],t=[],E=(x,y,z,f,m)=>{p.push(x,y,z);no.push(0,1,0);const C=new THREE.Color(f);c.push(C.r,C.g,C.b);t.push(m)};
  for(let i=0;i<3;i++){const a=i*2.1+.4,X=Math.cos(a)*.17,Z=Math.sin(a)*.17,h=.36+i*.1,S=(x1,y1,z1,x2,y2,z2,x3,y3,z3,f,m)=>{E(x1,y1,z1,f,m);E(x2,y2,z2,f,m);E(x3,y3,z3,f,m)};
   S(X-.015,0,Z,X+.015,0,Z,X,h,Z,'#3f8f3a',ART.laub);S(X,0,Z-.015,X,0,Z+.015,X,h,Z,'#3f8f3a',ART.laub);S(X,.02,Z,X+.16,h*.5,Z+.03,X+.05,h*.42,Z+.09,'#58a63f',ART.laub);S(X,.02,Z,X-.14,h*.45,Z-.05,X-.04,h*.4,Z-.1,'#4c9a3a',ART.laub);
   for(let k=0;k<6;k++){const w=k*1.047,q=.13,x=Math.cos(w),z=Math.sin(w);S(X,h,Z,X+x*q*.8-z*.05,h+.035,Z+z*q*.8+x*.05,X+x*q*.8+z*.05,h+.035,Z+z*q*.8-x*.05,'#ffffff',ART.haut);S(X+x*q*.8-z*.05,h+.035,Z+z*q*.8+x*.05,X+x*q*1.15,h+.015,Z+z*q*1.15,X+x*q*.8+z*.05,h+.035,Z+z*q*.8-x*.05,'#ffffff',ART.haut);const v=w+1.047;S(X+x*.045,h+.03,Z+z*.045,X,h+.055,Z,X+Math.cos(v)*.045,h+.03,Z+Math.sin(v)*.045,'#c9a020',ART.haut)}}
  const g=new THREE.BufferGeometry();for(const[k,a,m]of[['position',p,3],['normal',no,3],['color',c,3],['mt',t,1]])g.setAttribute(k,new THREE.Float32BufferAttribute(a,m));viele(g,L.blume,sMat,{schatten:false,fern:90})}
 {const f={schnee:'#8a9ac0',fels:th.ground2,sand:'#b89a70'}[saum[0]?.art]||'#8d9088',b=new Bake().als('fels').add(G.lo,f,0,.35,0,1,.75,.85,.2,.5).add(G.stein,f,.75,.15,.4,.45,.35,.4,.4,1.7).add(G.stein,f,-.7,.1,.5,.35,.26,.3,1,.3);if(saum[0]?.art==='schnee')b.als('schnee').add(G.mit,'#ffffff',0,.82,0,.7,.26,.6);viele(b.geo(),L.stein,vMat,{fern:170})}
 {const b=new Bake().als('laub').add(G.busch,gr,0,.7,0,1.1,.95,1.05).add(G.busch,g2,.85,.5,.35,.7,.62,.7).add(G.busch,gr,-.7,.45,.4,.75,.6,.7);viele(b.geo(),L.busch,vMat,{fern:160})}
 {const b=new Bake().als('haut').add(G.cyl8,'#fff3dc',0,.4,0,.2,.9,.2).als('lack').add(G.half,'#b8562f',0,.75,0,.62,.5,.62).als('haut').add(G.cyl8,'#e8d8b8',.6,.2,.3,.12,.5,.12).als('lack').add(G.half,'#c96a3a',.6,.4,.3,.36,.3,.36);for(let i=0;i<6;i++)b.add(G.kug,'#fff3dc',Math.cos(i*1.05)*.42,1.08,Math.sin(i*1.05)*.42,.08,.05,.08);viele(b.geo(),L.pilz,vMat,{schatten:false,fern:90})}
 viele(new Bake().als('schnee').add(G.kug,'#ffffff',0,.1,0,1.2,.55,1).add(G.kug,'#eef5ff',.8,.05,.4,.7,.35,.6).geo(),L.haufen,vMat,{schatten:false,fern:150});
 {const b=new Bake().als('holz').add(G.cyl8,'#5e4634',0,.5,0,.18,1.2,.18);for(let i=0;i<4;i++)b.als('laub').add(G.cone,'#2f6e55',0,1.3+i*.75,0,1.35-i*.28,1.35,1.35-i*.28).als('schnee').add(G.cone,'#ffffff',0,1.62+i*.75,0,1.02-i*.23,.85,1.02-i*.23);viele(b.geo(),L.tanne,vMat)}

 let nr=0;return{weit:1,tick(t){// Weit Entferntes ausblenden, reihum geprüft
  for(let j=0;j<Math.min(40,gruppen.length);j++){const[o,k,f]=gruppen[nr=(nr+1)%gruppen.length];const d=cam.position.distanceTo(k.center)-k.radius;o.visible=d<f*this.weit}for(const f of ticks)f(t)}}}
