/* Gemeinsame Helfer für die neueren Welten: Deko neben der Strecke verteilen, Rüebli Figuren, Böden, Zimmer und Tore */
import{hash}from'./kit.js?v=3';
const OR='#ff8a1a',GN='#3aa84a',WE='#ffffff',AN='#1e1a28';
export function Deko(k,orte){
 const{V,G,Bake,sc,THREE,height,cam,own}=k,bel=[],D=[],o={D};
 const passt=(x,z,r)=>{if(k.weg(x,z)<r+2||orte.some(([a,b,R])=>Math.hypot(x-a,z-b)<r+R)||bel.some(q=>Math.hypot(q[0]-x,q[1]-z)<q[2]+r))return false;bel.push([x,z,r]);return true};
 /* Neues Modell mit Platzbedarf r */
 o.neu=(m,r)=>{D.push([m,r,[]]);return m};
 /* Augenpaar */
 o.auge=(m,y,z,s=1,x=1.1)=>{m.als('lack');for(const u of[-1,1])m.add(G.sph,WE,u*x*s,y,z,.7*s,.9*s,.35*s).add(G.sph,AN,u*(x-.1)*s,y-.1*s,z+.28*s,.32*s,.46*s,.15*s);return m};
 /* Reihe am Strassenrand und Feld dazwischen. luecke: Abschnitte ohne Reihe */
 o.stelle=(reihe,feld,{cx,cz,w,d,n=150,m=480,luecke=[],tief=.2,gr=.7})=>{
  for(let i=0;i<n;i++){const q=(i/n+.003)%1,s=i%2?1:-1,e=D[reihe[(i+(i>>3))%reihe.length]];if(luecke.some(([a,b])=>q>a&&q<b))continue;const f=k.fest(k.u(q),0),r=e[1],p=k.P(f,s*(f.w+f.sh+r+2),0),y=height(p.x,p.z);if(p.y-y>8||!passt(p.x,p.z,r))continue;e[2].push([p.x,Math.max(y,p.y-5)-tief,p.z,1,Math.atan2(-s*f.B.x,-s*f.B.z)+(hash(i)-.5)*.3])}
  for(let i=0;i<(own?m:m*.3);i++){const x=cx+(hash(i,31)-.5)*w,z=cz+(hash(i,32)-.5)*d,e=D[feld[i%feld.length]],g=1+hash(i,33)*gr;if(!passt(x,z,e[1]*g))continue;e[2].push([x,height(x,z)-tief,z,g,hash(i,34)*6])}
  D.forEach(([m,,l])=>{if(l.length)k.viele(m,l)})};
 /* Gleiche Teile verschoben und vergrössert in ein Modell setzen */
 o.skal=(m,x,y,z,s=1)=>{const w={als(a){m.als(a);return w},add(g,c,X=0,Y=0,Z=0,a=1,b=1,d=1,...r){m.add(g,c,x+X*s,y+Y*s,z+Z*s,a*s,b*s,d*s,...r);return w}};return w};
 /* Rüebli Figur: Körper von 0 bis 42, Gesicht nach vorne (z) */
 o.ruebli=(w,{farbe=OR,kraut=GN,mund=1}={})=>{w.als('lack').add(G.cone,farbe,0,15,0,10.4,30,9.8,Math.PI).add(G.fein,farbe,0,29,0,10.9,12,10.2);for(const s of[-1,1])w.add(G.sph,WE,s*4.2,32,8.6,3.5,4.3,2.1).add(G.sph,AN,s*3.7,31.8,10.2,1.6,2.3,.8).add(G.sph,WE,s*4.2,33,10.9,.65,.75,.35).add(G.sph,'#ff9a80',s*7.9,26.6,6.8,2,1.4,1.1);if(mund)w.add(G.sph,AN,0,24.6,9.2,4,2.6,1.4).add(G.sph,'#ff5868',0,23.6,10,2.5,1.2,.8).add(G.box,WE,0,26.2,10.1,4,.9,.6);if(kraut)for(let i=0;i<7;i++)w.add(G.cap,kraut,Math.cos(i*.9)*2.4,44+(i%3)*1.4,Math.sin(i*.9)*2.4,1.3,3,1.3,Math.sin(i*.9)*.5,0,-Math.cos(i*.9)*.5);return w};
 /* Wahrzeichen, das sich zur Kamera dreht. tanz(gruppe,t,drehung) bewegt es */
 o.held=(x,y,z,m,tanz)=>{const g=new THREE.Group();g.position.set(x,y,z);sc.add(g);g.add(k.add(m));let w=0;k.tick((dt,t)=>{const a=Math.atan2(cam.position.x-x,cam.position.z-z),d=((a-w+9.4248)%6.2832+6.2832)%6.2832-3.1416;w+=d*(dt>0?1-Math.exp(-1.1*dt):1);g.rotation.y=w;tanz?.(g,t)});return g};
 o.bild=(n,h,malen)=>{const c=document.createElement('canvas');c.width=n;c.height=h;malen(c.getContext('2d'),n,h);const T=new THREE.CanvasTexture(c);T.colorSpace=THREE.SRGBColorSpace;T.wrapS=T.wrapT=THREE.RepeatWrapping;T.anisotropy=8;return T};
 /* Boden mit gemaltem Muster */
 o.teppich=(x,z,w,d,rep,malen,farbe='#f0ece8',y=4.2)=>{const T=o.bild(512,512,malen);T.repeat.set(rep,rep*d/w);const m=new THREE.Mesh(new THREE.PlaneGeometry(w,d).rotateX(-1.5708),new THREE.MeshLambertMaterial({map:T,color:farbe}));m.position.set(x,y,z);m.receiveShadow=true;sc.add(m);return m};
 /* Vier Wände und Decke */
 o.zimmer=(x,z,w,d,h,rep,malen,farbe,decke)=>{const T=o.bild(512,512,malen);[[0,-d/2,w,0],[0,d/2,w,Math.PI],[-w/2,0,d,Math.PI/2],[w/2,0,d,-Math.PI/2]].forEach(([a,b,l,r],i)=>{const t=T.clone();t.needsUpdate=true;t.repeat.set(Math.round(rep*l/w),rep*h/w);const m=new THREE.Mesh(new THREE.PlaneGeometry(l,h),new THREE.MeshBasicMaterial({map:t,color:farbe[i%2]}));m.position.set(x+a,4+h/2,z+b);m.rotation.y=r;sc.add(m)});if(decke){const m=new THREE.Mesh(new THREE.PlaneGeometry(w,d).rotateX(1.5708),new THREE.MeshBasicMaterial({color:decke}));m.position.set(x,4+h,z);sc.add(m)}};
 /* Tore über der Strasse. bau(m,w) zeichnet um die Mitte, Boden bei 0 */
 o.tore=(qs,bau)=>{for(const q of qs){const f=k.fest(k.u(q),0),m=new Bake();bau(m,f.w+f.sh+4,f);k.stell(k.add(m),f)}};
 return o}
