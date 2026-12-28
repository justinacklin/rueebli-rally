/* Laufbänder für alle Strecken: grün läuft mit, rot läuft gegen dich. Wechselbänder blinken gelb, bevor sie drehen, und blitzen beim Wechsel auf */
export function Baender({THREE,G,Bake,vMat,tr,sc,cam,newF,mod,bandV,bandRest,raceT,fx,nah}){
 if(!tr.baender.length)return()=>{};
 const BD=[];
 const k=document.createElement('canvas');k.width=k.height=128;const x=k.getContext('2d');x.fillStyle='#4a4f58';x.fillRect(0,0,128,128);x.fillStyle='#ffffff';x.beginPath();x.moveTo(20,84);x.lineTo(64,34);x.lineTo(108,84);x.lineTo(108,110);x.lineTo(64,60);x.lineTo(20,110);x.fill();
  for(const b of tr.baender){const m=Math.ceil(b.l/tr.ds),p=[],u=[],I=[],f=newF();for(let i=0;i<=m;i++){const q=Math.min(i*tr.ds,b.l);tr.frame(b.u+q/tr.ds,f);for(const s of[-1,1]){const P=f.c.clone().addScaledVector(f.B,b.lat+s*b.w).addScaledVector(f.N,.07);p.push(P.x,P.y,P.z);u.push(s>0?1:0,q/8)}if(i)I.push(i*2-2,i*2-1,i*2,i*2-1,i*2+1,i*2)}
   const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(p,3));g.setAttribute('uv',new THREE.Float32BufferAttribute(u,2));g.setIndex(I);const t=new THREE.CanvasTexture(k);t.colorSpace=THREE.SRGBColorSpace;t.wrapS=t.wrapT=THREE.RepeatWrapping;t.anisotropy=4;
   const mat=new THREE.MeshBasicMaterial({map:t,side:THREE.DoubleSide});sc.add(new THREE.Mesh(g,mat));
   // Ampel über dem Anfang jeder Spur
   const F=tr.frame(b.u,newF()),a=new THREE.MeshBasicMaterial({color:'#58e06a'}),o=new THREE.Mesh(new THREE.BoxGeometry(b.w*2-.6,1,.5),a);o.position.copy(F.c).addScaledVector(F.B,b.lat).addScaledVector(F.N,7.2);o.quaternion.setFromRotationMatrix(new THREE.Matrix4().makeBasis(F.B,F.N,F.T.clone().negate()));sc.add(o);
   BD.push({b,t,mat,a,y:0,p:tr.frame(b.u+b.l/2/tr.ds,newF()).c.clone()})}
  // Bogen, an dem die Ampeln hängen
  const da=new Set();for(const b of tr.baender){if(da.has(Math.round(b.u)))continue;da.add(Math.round(b.u));const f=tr.frame(b.u,newF()),w=f.w+f.sh+.8,q=new Bake().als('lack');for(const s of[-1,1])q.add(G.rb,'#1f7a6c',s*w,3.9,-.1,1.1,9,1.1);q.add(G.rb,'#1f7a6c',0,8.3,-.1,w*2+1.1,.9,1);const m=new THREE.Mesh(q.geo(),vMat);m.castShadow=true;m.matrixAutoUpdate=false;m.matrix.makeBasis(f.B,f.N,f.T.clone().negate()).setPosition(f.c);sc.add(m)}
 const GR=new THREE.Color('#5fdc6c'),RO=new THREE.Color('#ff5a48'),GE=new THREE.Color('#ffd23d'),WE=new THREE.Color('#ffffff'),VOR=1.6,HZ=2.5,c=new THREE.Color();let an=false; // höchstens 3 Blitze pro Sekunde, sonst ist es für manche Augen gefährlich
 return dt=>{const t=raceT();let hell=false,p=null,d=1e9;for(const z of BD){const v=bandV(z.b,t),h=v>=0,r=bandRest(z.b,t),neu=9-r;z.y=mod(z.y-Math.abs(v)*dt/8,1);z.t.repeat.y=h?1:-1;z.t.offset.y=z.y;c.copy(h?GR:RO);
   if(t>0&&r<VOR){if(mod((VOR-r)*HZ,1)<.5){c.copy(GE);hell=true;const q=z.p.distanceTo(cam.position);if(q<d){d=q;p=z.p}}}else if(t>1&&neu>=0&&neu<.45)c.lerp(WE,.85*(1-neu/.45));
   z.mat.color.copy(c);z.a.color.copy(c)}
  if(hell&&!an&&dt>0)fx('tick',nah(p)*1.2);an=hell}}
