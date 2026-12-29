/* Strecken von A nach B und alles, was auf dem Wasser anders fährt. Eine Welt schaltet es mit eigenen Feldern ein (Beispiel: welten/bach.js):
   etappen {vor, ziel, tore, steil}: vor, ziel und tore sind Nummern der Streckenpunkte. vor ist die Startlinie, davor steht das Startfeld,
     nach ziel kommt der Auslauf. Es gibt keine Runden, tore teilen die Fahrt in Etappen.
   strom [{a, b, v, q, l}]: Strömung von a bis b (Anteil der Strecke), v Meter pro Sekunde mit der Fahrt, q zur Seite (plus ist rechts), l [von, bis] seitlich
   insel [[a, b, w]]: Insel in der Mitte, w halbe Breite. Links und rechts davon liegt je eine Spur
   schleuse [{u, oben, takt}]: Tor im Gleitflug, das auf und zu geht. Offen gibt es Schub, geschlossen muss man darüber */
const mod=(a,n)=>((a%n)+n)%n,klemm=(x,a=0,b=1)=>Math.max(a,Math.min(b,x)),w3=x=>{x=klemm(x);return x*x*(3-2*x)};
export const inselW=(s,u,tr)=>{const d=mod(u-s.a,tr.n)*tr.ds,e=(s.b-s.a)*tr.ds;return d>e?0:s.w*Math.min(w3(d/22),w3((e-d)/16))};
// Torflügel: wie weit das Tor offen ist, in Metern von der Mitte aus. auf 0 bis 1
export const torAt=(s,t)=>{const p=mod(t/s.takt+s.o,1),auf=p<.4?1:p<.52?1-w3((p-.4)/.12):p<.86?0:w3((p-.86)/.14);return{p,auf,w:1+auf*s.w,warn:p>.3&&p<.52}};
export function einrichten(tr,W){const n=tr.n;tr.strom=(W.strom||[]).map(s=>({...s,a:s.a*n,b:s.b*n,q:s.q||0,l:s.l||[-99,99]}));tr.insel=(W.insel||[]).map(([a,b,w])=>({a:a*n,b:b*n,w}));tr.schleusen=(W.schleuse||[]).map(s=>({o:0,takt:13,w:15,...s,u:s.u*n}))}
export const stromAt=(tr,u,lat)=>tr.strom.find(s=>u>=s.a&&u<=s.b&&lat>s.l[0]&&lat<s.l[1]);
/* Ein Rechenschritt für ein Kart, läuft am Ende von Kart.fahr. F ist der Querschnitt an der Stelle, u0 der Ort davor */
export function fliessen(k,tr,F,u0,dt,t,top){
 if(!k.air){const s=stromAt(tr,k.u,k.lat);if(s){const e=klemm(Math.min(k.u-s.a,s.b-k.u)*tr.ds/14);k.pos.addScaledVector(F.T,s.v*e*dt).addScaledVector(F.B,s.q*e*dt);k.nass=.25}}
 if(k.nass>0)k.nass-=dt;
 if(k.h<2.2)for(const s of tr.insel){const w=inselW(s,k.u,tr);if(w<=0)continue;const L=w+.85;if(Math.abs(k.lat)<L){const g=k.lat<0?-1:1,o=-k.fwd.dot(F.B)*g;k.pos.addScaledVector(F.B,g*(L-Math.abs(k.lat)));k.lat=g*L;
  if(o>0){if(o>.12&&k.wallT<=0){k.ev.push('wall');k.wallT=.3;k.v*=1-Math.min(.3,o*o*.6)}k.fwd.addScaledVector(F.B,g*o*1.1).normalize();if(k.slip*g<0)k.slip*=.6;if(o>.45){k.drift=0;k.charge=0}}}}
 for(const s of tr.schleusen){const d0=mod(u0-s.u+tr.n/2,tr.n)-tr.n/2,d=mod(k.u-s.u+tr.n/2,tr.n)-tr.n/2;if(d0>=0||d<0||d>6||!k.air)continue;const a=torAt(s,t),y=s.y-k.pos.y;
  if(y<=0)continue; // darüber weg
  if(Math.abs(k.lat)<a.w){if(a.auf>.5){k.boost(.9,1.28);k.ev.push('spinboost')}continue}
  // Am Tor: das Kart rutscht aussen hinauf, verliert Tempo und fliegt oben weiter
  k.pos.addScaledVector(F.T,-(d-d0)*tr.ds-.2);k.u=mod(u0-.1,tr.n);k.dist-=mod(d-d0+.1,tr.n);k.vh=Math.max(k.vh,Math.min(20,8+y));if(k.wallT<=0){k.ev.push('wall');k.v*=.8}k.wallT=.3}}
// Bots halten sich eine Spur neben der Insel und fliegen durch die Mitte des Tors
export function spur(k,tr,lane,w){for(const s of tr.insel){const d=(s.a-k.u)*tr.ds;if(d<60&&k.u<s.b){const m=s.w+(w-s.w)/2+.3;if(Math.abs(lane)<m-1.4||lane*k.lat<0&&d<20)lane=(d<20?k.lat<0:k.lane<0)?-m:m}}
 if(k.air)for(const s of tr.schleusen){const d=(s.u-k.u)*tr.ds;if(d>-4&&d<170)lane*=.25}return lane}
// Bots im Gleitflug: Ist das Tor bei der Ankunft zu, ziehen sie hoch und fliegen darüber
export function torNase(k,tr,t,nase){for(const s of tr.schleusen){const d=(s.u-k.u)*tr.ds;if(d>0&&d<150){if(torAt(s,t+d/Math.max(12,k.v)).auf<.55)return k.pos.y<s.y+2.5?1:0;if(k.pos.y>s.y-2)return-.5}}return nase}

/* ---------- Zeichnen ---------- */
const bild=(THREE,mal)=>{const c=document.createElement('canvas');c.width=128;c.height=512;mal(c.getContext('2d'));const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;t.wrapS=t.wrapT=THREE.RepeatWrapping;t.anisotropy=8;return t};
const zufall=s=>()=>{s=s*16807%2147483647;return s/2147483647};
export function stromBau({THREE,tr,sc,newF,cam,parts,race,rnd}){
 if(!tr.strom.length)return()=>{};
 const r=zufall(77),streif=(x,n,a,b,lmin,lmax,f)=>{for(let i=0;i<n;i++){const X=r()*128,Y=r()*512,l=lmin+r()*(lmax-lmin),w=a+r()*(b-a);x.fillStyle=f(r());for(const dx of[-128,0,128])for(const dy of[-512,0,512]){x.beginPath();x.ellipse(X+dx,Y+dy,w,l,0,0,7);x.fill()}}};
 const grund=bild(THREE,x=>{x.fillStyle='#18a6cf';x.fillRect(0,0,128,512);streif(x,70,3,9,40,120,q=>`rgba(${q<.5?'10,120,180':'70,215,235'},.22)`)}),
  schaum=bild(THREE,x=>{streif(x,46,.7,2.2,14,60,q=>`rgba(255,255,255,${.35+q*.6})`);streif(x,20,1.5,3.4,5,12,q=>`rgba(225,252,255,${.5+q*.5})`)});
 const L=[];for(const s of tr.strom){const m=Math.ceil((s.b-s.a)),f=newF(),vorn=tr.strom.some(o=>Math.abs(o.b-s.a)<1),hint=tr.strom.some(o=>Math.abs(o.a-s.b)<1);
  for(const[ar,h]of[[0,.09],[1,.12]]){const p=[],u=[],c=[],I=[],Q=14;for(let i=0;i<=m;i++){const U=Math.min(s.a+i,s.b);tr.frame(U,f);const lo=Math.max(s.l[0],-f.w-f.sh),hi=Math.min(s.l[1],f.w+f.sh),e=klemm(Math.min(vorn?9:i,hint?9:m-i)/5);for(let q=0;q<=Q;q++){const l=lo+(hi-lo)*q/Q,P=f.c.clone().addScaledVector(f.B,l).addScaledVector(f.N,h);p.push(P.x,P.y,P.z);u.push(l/9,i*tr.ds/26);const rand=ar&&(q<1||q>=Q);c.push(1,1,1,e*(ar?1:.93))}if(i)for(let q=0;q<Q;q++){const o=i*(Q+1)+q,z=o-Q-1;I.push(z,z+1,o,z+1,o+1,o)}}
   const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(p,3));g.setAttribute('uv',new THREE.Float32BufferAttribute(u,2));g.setAttribute('color',new THREE.Float32BufferAttribute(c,4));g.setIndex(I);const t=(ar?schaum:grund).clone();t.needsUpdate=true;
   const M=new THREE.Mesh(g,new THREE.MeshBasicMaterial({map:t,transparent:true,vertexColors:true,depthWrite:false,side:THREE.DoubleSide,polygonOffset:true,polygonOffsetFactor:-1-ar*.5,polygonOffsetUnits:-2-ar*2}));M.renderOrder=ar?2:1;sc.add(M);L.push({t,s,ar})}}
 return dt=>{for(const{t,s,ar}of L){const v=(s.v+7)*(ar?1:.6);t.offset.y=mod(t.offset.y-v*dt/26,1);t.offset.x=mod(t.offset.x-s.q*(ar?1:.6)*dt/9,1)}
  if(!(dt>0))return;const R=race();if(!R)return;for(const k of R.karts)if(!k.air&&k.v>6&&k.pos.distanceToSquared(cam.position)<6400&&stromAt(tr,k.u,k.lat)&&Math.random()<dt*(k===R.me?95:38)){const f=tr.frame(k.u,F0||=newF()),g=Math.random()<.5?-1:1;
   parts.emit(k.pos.x+f.B.x*g*.85-k.fwd.x*.9,k.pos.y+f.B.y*g*.85-k.fwd.y*.9+.1,k.pos.z+f.B.z*g*.85-k.fwd.z*.9,k.fwd.x*k.v*.5+(f.B.x*g+f.N.x*.8)*rnd(5,2),k.fwd.y*k.v*.5+(f.B.y*g+f.N.y*.8)*rnd(5,2),k.fwd.z*k.v*.5+(f.B.z*g+f.N.z*.8)*rnd(5,2),.55,rnd(.42,.24),Math.random()<.6?'#ffffff':'#bfeef8',9)}}}
let F0=null;
/* Bogen quer über die Strasse mit Schrift: Start, Etappe, Ziel */
export function bogen({THREE,G,Bake,vMat,sc,tr,newF},u,text,f1,f2,schrift='#ffffff'){const f=tr.frame(u,newF()),w=f.w+f.sh+1.1,g=new THREE.Group(),b=new Bake().als('lack');for(const s of[-1,1])b.add(G.rb,f1,s*w,3.9,0,1.3,11,1.6).add(G.rb,f2,s*w,.7,0,1.9,2.6,2.2).add(G.rb,f2,s*w,9.7,0,1.6,.6,1.9);b.add(G.rb,f1,0,8.4,0,w*2+1.2,2.6,.8);g.add(Object.assign(new THREE.Mesh(b.geo(),vMat),{castShadow:true}));
 const c=document.createElement('canvas');c.width=1024;c.height=160;const x=c.getContext('2d');x.fillStyle=f1;x.fillRect(0,0,1024,160);x.fillStyle=schrift;x.font='italic 900 112px "Exo 2",Impact,sans-serif';x.textAlign='center';x.textBaseline='middle';x.fillText(text,512,88);if(text==='ZIEL')for(const s of[0,1])for(let i=0;i<8;i++)for(let j=0;j<5;j++){x.fillStyle=(i+j)%2?'#16181d':'#ffffff';x.fillRect(s?1024-256+i*32:i*32,j*32,32,32)}
 const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;for(const s of[1,-1]){const m=new THREE.Mesh(new THREE.PlaneGeometry(Math.min(w*1.86,15),2.3),new THREE.MeshBasicMaterial({map:t}));m.position.set(0,8.4,s*.43);if(s<0)m.rotation.y=Math.PI;g.add(m)}
 g.matrixAutoUpdate=false;g.matrix.makeBasis(f.B,f.N,f.T.clone().negate()).setPosition(f.c);sc.add(g);return g}
