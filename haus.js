/* Rüebli Warenhaus: Halle, Läden, Wechselbänder, Paketturm und Dachgarten.
   Böden, Wände und Läden richten sich nach der Strecke: Wo Kart und Kamera durchmüssen, bleibt alles frei. */
export function Haus({THREE,V,G,Bake,PILZ,vMat,stoff,tr,sc,rand,newF,mod,lerp,clamp,damp,cam,bandV,raceT,hemi,sun,th}){
 const own=tr.d.id==='haus',X0=-225,X1=150,Z0=-190,Z1=104,innen=(x,z)=>own&&x>X0&&x<X1&&z>Z0&&z<Z1,E=[1.1,14.1,39.1],n=tr.n;
 // Alle Querschnitte, an denen gefahren wird: Punkt und halbe Breite. Das Raster macht die Suche schnell
 const R=tr.C.map((c,i)=>[c.x,c.y,c.z,tr.W[i]+tr.S[i],Math.sqrt(Math.max(0,1-tr.N[i].y**2))*(tr.W[i]+tr.S[i])]);if(tr.cut)tr.cut.C.forEach((c,i)=>R.push([c.x,c.y,c.z,tr.cut.W[i]+2,0]));
 const ZG=20,gr=new Map();for(const r of R)for(let a=-2;a<=2;a++)for(let b=-2;b<=2;b++){const k=(Math.floor(r[0]/ZG)+a)*1000+Math.floor(r[2]/ZG)+b;gr.has(k)?gr.get(k).push(r):gr.set(k,[r])}
 const nahe=(x,z,m,f)=>(gr.get(Math.floor(x/ZG)*1000+Math.floor(z/ZG))||[]).some(r=>(r[0]-x)**2+(r[2]-z)**2<(r[3]+m)**2&&f(r[1],r[4]));
 // Boden auf Höhe y möglich? Nicht dort, wo die Strecke knapp darunter durchgeht oder hindurchsteigt
 const boden=(x,z,y)=>!nahe(x,z,1.5,(h,q)=>h+q>y-10&&h-q<y-.1);
 const frei=(x,z,y,m)=>!nahe(x,z,m,h=>h>y-9&&h<y+12);

 function bau({scatter}){
  const add=(b,mat=vMat,schatten=true)=>{const m=new THREE.Mesh(b.geo(),mat);m.castShadow=schatten;m.receiveShadow=true;sc.add(m);return m},frameAt=u=>tr.frame(u,newF()),hell=new THREE.MeshBasicMaterial({vertexColors:true}),ticks=[];
  const stell=(m,f)=>{m.matrixAutoUpdate=false;m.matrix.makeBasis(f.B,f.N,f.T.clone().negate()).setPosition(f.c);sc.add(m);return m};
  // Bäume und Pakete draussen
  scatter(new Bake().add(G.cyl8,'#7a5230',0,1.4,0,.32,2.8,.32).add(G.krone,'#4f9c3a',0,4,0,2,1.9,2).add(G.krone,'#6bb544',.7,5.1,.3,1.4,1.3,1.4).geo(),90,5,.9,1.8,vMat,90);
  const paket=(b,x,y,z,w,h,d,c,ry=0)=>b.als('holz').add(G.rb,'#d8b07a',x,y+h/2,z,w,h,d,0,ry).als('lack').add(G.box,c,x,y+h/2,z,w*1.01,h*1.01,.5,0,ry).add(G.box,c,x,y+h/2,z,.5,h*1.012,d*1.012,0,ry);
  {const b=new Bake();paket(b,0,0,0,3.4,2.8,3,'#1f7a6c');paket(b,.4,2.8,0,2.2,1.8,2,'#ff7417',.4);scatter(b.geo(),26,5,.8,1.3,vMat,45)}
  baender();matratzen();
  if(!own)return null;

  /* ---------- Böden und Dach ---------- */
  const Q=5,NX=Math.round((X1-X0)/Q),NZ=Math.ceil((Z1-Z0)/Q),da=E.map(()=>new Set()),K=(i,j)=>i*1000+j;
  {const b=new Bake();E.forEach((y,l)=>{for(let j=0;j<NZ;j++){let a=-1;for(let i=0;i<=NX;i++){const x=X0+(i+.5)*Q,z=Z0+(j+.5)*Q;
     // Der erste Stock ist eine Galerie entlang der Strecke, in der Mitte bleibt die Halle offen. Im Dach sind Oberlichter
     const ok=i<NX&&boden(x,z,y)&&(l!==1||nahe(x,z,16,h=>Math.abs(h-15)<1.5))&&!(l===2&&licht(x,z)&&!nahe(x,z,3,h=>h>39));
     if(ok){da[l].add(K(i,j));if(a<0)a=i}else if(a>=0){const L=(i-a)*Q,X=X0+a*Q+L/2;
       if(l===2)b.als('gras').add(G.box,j%2?'#7fae4c':'#86b852',X,y-.15,z,L,.3,Q);b.als('putz').add(G.box,l===2?'#fff3dc':j%2?'#ead9bd':'#e2cfb0',X,y-.5,z,L,l===2?.4:1,Q);a=-1}}}});
   add(b,vMat,false)}
  function licht(x,z){return mod(x,60)<25&&mod(z+10,50)<30}
  {const p=[];for(let j=0;j<NZ;j++)for(let i=0;i<NX;i++){const x=X0+(i+.5)*Q,z=Z0+(j+.5)*Q;if(!licht(x,z)||da[2].has(K(i,j))||!boden(x,z,39.1))continue;const a=x-Q/2,c=x+Q/2,e=z-Q/2,f=z+Q/2,y=39;p.push(a,y,e,a,y,f,c,y,f,a,y,e,c,y,f,c,y,e)}
   const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(p,3));sc.add(new THREE.Mesh(g,new THREE.MeshBasicMaterial({color:'#d8f4ff',transparent:true,opacity:.28,side:THREE.DoubleSide,depthWrite:false})))}
  const steht=(x,z,l)=>da[l].has(K(Math.floor((x-X0)/Q),Math.floor((z-Z0)/Q)));

  /* ---------- Aussenwände mit Fenstern, Geländer an den Bodenkanten ---------- */
  {const b=new Bake(),P=8,H=[1.1,10.6,20.1,29.6],wand=(x,z,q)=>{H.forEach((y,r)=>{if(nahe(x,z,3,h=>h>y-10&&h<y+9.5))return;const s=q?[.8,9.5,P]:[P,9.5,.8],f=q?[.9,6.4,P-2.4]:[P-2.4,6.4,.9];
     b.als('putz').add(G.box,r%2?'#f4e4c6':'#fff3dc',x,y+4.75,z,...s).als('glas').add(G.box,r?'#8fd0e6':'#ffe9a8',x,y+4.9,z,...f).als('lack').add(G.box,'#1f7a6c',x,y+.35,z,q?1.1:P,.7,q?P:1.1).add(G.box,'#1f7a6c',x,y+4.9,z,q?1:.35,6.4,q?.35:1)})
     ;if(!nahe(x,z,2,h=>h>36&&h<44))b.als('lack').add(G.box,'#e8b04a',x,39.9,z,q?1:P,1.8,q?P:1)};
   for(let x=X0+P/2;x<X1;x+=P)for(const z of[Z0,Z1])wand(x,z,0);for(let z=Z0+P/2;z<Z1;z+=P)for(const x of[X0,X1])wand(x,z,1);
   // Geländer der Galerie: überall, wo der Boden aufhört und keine Strasse kommt
   b.als('glas');for(const k of da[1]){const i=Math.floor(k/1000),j=k%1000,x=X0+(i+.5)*Q,z=Z0+(j+.5)*Q;for(const[dx,dz]of[[1,0],[-1,0],[0,1],[0,-1]]){if(da[1].has(K(i+dx,j+dz)))continue;const X=x+dx*Q/2,Z=z+dz*Q/2;if(nahe(X,Z,1,h=>h>8&&h<20))continue;
     b.als('glas').add(G.box,'#a9e6fb',X,14.8,Z,dx?.12:Q,1.4,dz?.12:Q).als('metall').add(G.box,'#e8b04a',X,15.55,Z,dx?.24:Q,.16,dz?.24:Q)}}
   add(b,vMat,false)}

  /* ---------- Läden ---------- */
  const NAMEN=['CHÄS EGGE','SOCKE HUUS','BUECH & BROT','BRÜLLE BÄRTI','GLOGGE GWÖLB','BLUEME BERTA','VELO VRENI','ZÄLTLI ZOO','LAMPE LÄDELI','HUET & HUT'],FB=['#c8791c','#b5485a','#5a4632','#2c5f9e','#8a5a1c','#3f7a3a','#31343c','#a8407c','#4a3f86','#1f7a6c'];
  const LW=12,LT=9,LH=8.4,orte=[];
  for(let i=4;i<n;i+=2)for(const s of[-1,1]){const f=tr.C[i],l=Math.abs(f.y-2)<.3?0:Math.abs(f.y-15)<.3?1:-1;if(l<0||tr.gap[i]||!innen(f.x,f.z))continue;const B=tr.B[i],T=tr.T[i],h=Math.hypot(B.x,B.z),bx=B.x/h,bz=B.z/h,m=tr.W[i]+tr.S[i]+1.6+LT/2,x=f.x+bx*s*m,z=f.z+bz*s*m,y=E[l];
   let ok=!orte.some(o=>o.l===l&&(o.x-x)**2+(o.z-z)**2<(LW+.8)**2);for(let a=-1;a<=1&&ok;a++)for(let c=-1;c<=1&&ok;c++){const X=x+T.x*a*LW/2+bx*c*LT/2,Z=z+T.z*a*LW/2+bz*c*LT/2;ok=innen(X,Z)&&steht(X,Z,l)&&frei(X,Z,y,.6)}
   if(ok)orte.push({x,z,y,l,s,bx,bz,k:orte.length*7%10})}
  const waren=[b=>{b.als('haut');for(let r=0;r<3;r++)for(let i=0;i<6;i++)b.add(G.cyl,i%2?'#f2c53d':'#e8a52a',-4.4+i*1.76,1.75+r*1.7,-3.4,.7,.75,.7).add(G.cyl,'#a8402a',-4.4+i*1.76,1.75+r*1.7,-3.4,.72,.2,.72)},
   b=>{b.als('stoff');for(let r=0;r<3;r++)for(let i=0;i<9;i++){const c=['#d93829','#2589c8','#ffc629','#3f9c35','#ff7aa8'][(i+r*2)%5];b.add(G.rohr,c,-4.6+i*1.15,2.2+r*1.8,-3.4,.2,.9,.2).add(G.kug,c,-4.6+i*1.15,1.72+r*1.8,-3.2,.21,.2,.42)}},
   b=>{for(let r=0;r<3;r++)for(let i=0;i<24;i++)b.als('stoff').add(G.box,['#8e2f1d','#2c5f9e','#3f7a3a','#c8791c','#4a3f86'][(i*3+r)%5],-4.9+i*.42,2+r*1.7,-3.5,.34,1.05+(i%4)*.1,.8)},
   b=>{b.als('metall');for(let r=0;r<3;r++)for(let i=0;i<5;i++)for(const s of[-1,1])b.add(G.ring,['#22252b','#d93829','#e8b04a'][(i+r)%3],-4.2+i*2.1+s*.42,2+r*1.7,-3.2,.36,.36,.4)},
   b=>{b.als('metall');for(let r=0;r<3;r++)for(let i=0;i<6;i++)b.add(G.cone6,'#e8b04a',-4.4+i*1.76,2.1+r*1.7,-3.4,.6,1,.6).add(G.kug,'#a86a00',-4.4+i*1.76,1.6+r*1.7,-3.4,.16,.16,.16)},
   b=>{for(let r=0;r<3;r++)for(let i=0;i<8;i++)b.als('laub').add(G.cyl8,'#3f9c35',-4.6+i*1.3,1.9+r*1.7,-3.4,.06,1,.06).als('haut').add(G.kug,['#ff7aa8','#ffc629','#ffffff','#d93829'][(i+r)%4],-4.6+i*1.3,2.5+r*1.7,-3.3,.42,.34,.42)},
   b=>{b.als('gummi');for(let i=0;i<4;i++)b.add(G.ring,'#22252b',-4+i*2.7,3.6,-3.3,1.1,1.1,.5).als('metall').add(G.box,'#c8ccd4',-4+i*2.7,3.6,-3.3,.08,2.1,.08).add(G.box,'#c8ccd4',-4+i*2.7,3.6,-3.3,2.1,.08,.08).als('gummi')},
   b=>{b.als('lack');for(let r=0;r<4;r++)for(let i=0;i<9;i++)b.add(G.kug,['#ff7aa8','#7fd4f5','#ffd23d','#b8e04a','#ff7417'][(i*2+r)%5],-4.7+i*1.18,1.7+r*1.25,-3.4,.46,.46,.46)},
   b=>{for(let i=0;i<6;i++)b.als('metall').add(G.cyl8,'#c8ccd4',-4.5+i*1.8,2.6,-3,.07,2.8,.07).als('lack').add(G.cone,['#ffe9a8','#ff9a3c','#8ff0e6'][i%3],-4.5+i*1.8,4.2+(i%2)*.7,-3,.75,1,.75)},
   b=>{b.als('stoff');for(let r=0;r<3;r++)for(let i=0;i<5;i++){const c=['#5a4632','#b5485a','#2c5f9e','#e8b04a'][(i+r)%4];b.add(G.cyl,c,-4.2+i*2.1,1.6+r*1.7,-3.3,.85,.1,.85).add(G.cyl,c,-4.2+i*2.1,2+r*1.7,-3.3,.48,.75,.48)}}];
  // Schilder: alle Namen auf einem Bild
  const c=document.createElement('canvas');c.width=1024;c.height=1280;const x=c.getContext('2d');NAMEN.forEach((t,i)=>{x.fillStyle=FB[i];x.fillRect(0,i*128,1024,128);x.strokeStyle='#e8b04a';x.lineWidth=8;x.strokeRect(10,i*128+10,1004,108);x.fillStyle='#fff8e6';x.font='74px "Bowlby One",Impact,sans-serif';x.textAlign='center';x.textBaseline='middle';x.fillText(t,512,i*128+68,940)});
  const st=new THREE.CanvasTexture(c);st.colorSpace=THREE.SRGBColorSpace;st.anisotropy=4;const sm=new THREE.MeshBasicMaterial({map:st});
  for(let k=0;k<10;k++){const o=orte.filter(p=>p.k===k);if(!o.length)continue;const b=new Bake(),W=LW,T=LT,H=LH;
   b.als('putz').add(G.box,'#fff3dc',0,H/2,-T/2+.2,W,H,.4).add(G.box,'#f4e4c6',0,H-.15,0,W,.3,T);for(const s of[-1,1])b.add(G.box,'#f4e4c6',s*(W/2-.2),H/2,0,.4,H,T).als('lack').add(G.box,FB[k],s*(W/2-.35),H/2,T/2-.1,.9,H,.5).als('putz');
   b.als('holz');for(let r=0;r<3;r++)b.add(G.box,'#a5642f',0,1.2+r*1.7,-3.5,W-1.4,.16,1.5);b.add(G.rb,'#8a5a30',2.4,.9,1.2,4.4,1.8,1.4).als('lack').add(G.box,FB[k],2.4,1.86,1.2,4.7,.14,1.7);
   b.als('stoff');for(let i=0;i<8;i++)b.add(G.box,i%2?'#fff8e6':FB[k],-W/2+.75+i*1.5,5.55,T/2+.55,1.5,.12,1.7,.45);waren[k](b);
   const im=new THREE.InstancedMesh(b.geo(),vMat,o.length),pg=new THREE.PlaneGeometry(W-.6,1.5).translate(0,7,T/2+.26),u=pg.attributes.uv;for(let i=0;i<u.count;i++)u.setY(i,1-(k+1-u.getY(i))/10);const si=new THREE.InstancedMesh(pg,sm,o.length),li=new THREE.InstancedMesh(new THREE.BoxGeometry(W-2,.1,.5).translate(0,H-.4,1),new THREE.MeshBasicMaterial({color:'#fff1c8'}),o.length);
   o.forEach((p,i)=>{const Z=V(-p.s*p.bx,0,-p.s*p.bz),Y=V(0,1,0),M=new THREE.Matrix4().makeBasis(Y.clone().cross(Z),Y,Z).setPosition(p.x,p.y,p.z);for(const m of[im,si,li])m.setMatrixAt(i,M)});for(const m of[im,si,li]){m.frustumCulled=false;sc.add(m)}im.receiveShadow=true}

  /* ---------- Säulen und Rüebli Lampen ---------- */
  {const b=new Bake(),l=new Bake(),weg=(x,z)=>orte.some(o=>(o.x-x)**2+(o.z-z)**2<81);
   for(let x=X0+20;x<X1;x+=34)for(let z=Z0+18;z<Z1;z+=34){if(!nahe(x,z,1.6,h=>h>-5&&h<39)&&!weg(x,z)){b.als('putz').add(G.cyl,'#fff3dc',x,20,z,1.3,38,1.3).als('lack').add(G.cyl,'#1f7a6c',x,2.3,z,1.6,2.4,1.6);for(const y of[13,38])b.add(G.cyl,'#e8b04a',x,y,z,1.8,1,1.8)}
    const X=x+17,Z=z+17;if(X<X1&&Z<Z1&&!nahe(X,Z,2,h=>h>22&&h<39)){const y=29+(x*7+z*3)%4;b.als('metall').add(G.cyl8,'#c8ccd4',X,(y+42)/2-.5,Z,.08,38-y,.08);l.add(G.cone,'#ff9a4a',X,y,Z,1.5,5,1.5,Math.PI).add(G.half,'#ff9a4a',X,y+2.5,Z,1.5,.7,1.5);b.als('haut');for(let i=0;i<5;i++){const a=i*1.257;b.add(G.cone6,i%2?'#3f9c35':'#58b843',X+Math.cos(a)*.5,y+4,Z+Math.sin(a)*.5,.35,2.6,.35,Math.sin(a)*.4,0,-Math.cos(a)*.4)}}}
   add(b);add(l,hell,false)}

  /* ---------- Paketturm in der Spirale: die Bahn hängt an ihm ---------- */
  {const b=new Bake(),X=-150,Z=-70,CO=['#1f7a6c','#ff7417','#d93829','#2589c8','#e8b04a'];let y=1.1;for(let i=0;y<50;i++){const w=24-i*1.35,h=8.2-i*.35;paket(b,X,y,Z,w,h,w,CO[i%5],i*.27);y+=h}
   b.als('stoff');for(const s of[-1,1])b.add(G.sph,'#d93829',X+s*3,y+1.6,Z,3,1.7,1.5,0,0,s*.45);b.add(G.sph,'#b8242c',X,y+1,Z,1.3,1.2,1.3);b.als('metall');
   for(let i=0;i<n;i+=8){const p=tr.C[i],d=Math.hypot(p.x-X,p.z-Z);if(d>56||p.y<17||p.y>39)continue;const s=tr.B[i].x*(X-p.x)+tr.B[i].z*(Z-p.z)>0?1:-1,e=p.clone().addScaledVector(tr.B[i],s*(tr.W[i]+tr.S[i])).addScaledVector(tr.N[i],-1.9),a=Math.atan2(e.x-X,e.z-Z),l=Math.hypot(e.x-X,e.z-Z);b.add(G.box,'#1f7a6c',X+Math.sin(a)*l/2,e.y,Z+Math.cos(a)*l/2,1.2,1.4,l,0,a)}add(b)}

  /* ---------- Dachgarten ---------- */
  {const auf=(x,z,m)=>steht(x,z,2)&&!nahe(x,z,m,h=>h>30)&&x>X0+6&&x<X1-6&&z>Z0+6&&z<Z1-6,b=new Bake(),beet=(x,z,r)=>{b.als('holz').add(G.box,'#8a5a30',x,39.7,z,9,1.2,3.4,0,r).als('sand').add(G.box,'#6b4527',x,40.32,z,8.5,.1,2.9,0,r);for(let i=0;i<6;i++){const q=-3.6+i*1.45,X=x+Math.cos(r)*q,Z=z-Math.sin(r)*q;b.als('haut').add(G.kug,'#ff7417',X,40.5,Z,.42,.4,.42);for(let k=0;k<3;k++)b.add(G.cone6,k%2?'#3f9c35':'#58b843',X+(k-1)*.18,41.4,Z,.14,1.6,.14,0,0,(1-k)*.25)}},
    baum=(x,z,s)=>b.als('holz').add(G.cyl8,'#7a5230',x,39+1.4*s,z,.3*s,2.8*s,.3*s).als('laub').add(G.krone,'#5fae44',x,39+4*s,z,2*s,1.9*s,2*s),stock=(x,z,c)=>{for(let i=0;i<3;i++)b.als('holz').add(G.box,c[i%2],x,39.8+i*1.1,z,1.8,1.05,1.6);b.als('metall').add(G.box,'#c8ccd4',x,42.6,z,2.1,.2,1.9)},schirm=(x,z,c)=>{b.als('metall').add(G.cyl8,'#c8ccd4',x,41,z,.09,4,.09).als('stoff').add(G.cone6,c,x,43.4,z,2.8,1.1,2.8).als('holz').add(G.cyl,'#a5642f',x,40.2,z,1.3,.14,1.3)};
   let z=0;for(let t=0;t<900&&z<130;t++){const X=lerp(X0,X1,rand()),Z=lerp(Z0,Z1,rand());if(!auf(X,Z,5))continue;const a=z++%5;a<2?beet(X,Z,rand()*3):a===2?baum(X,Z,1+rand()*.7):a===3?schirm(X,Z,['#d93829','#1f7a6c','#e8b04a'][z%3]):stock(X,Z,['#ffd23d','#fff3dc'])}add(b)}

  /* ---------- Portal für die Rückkehr ins Haus ---------- */
  const tor=u=>{const f=frameAt(u),w=f.w+f.sh+1.5,b=new Bake();for(const s of[-1,1])b.als('lack').add(G.rb,'#1f7a6c',s*w,5.4,0,2.4,12.4,3).add(G.rb,'#e8b04a',s*w,11.8,0,3.2,1.2,3.8);b.add(G.rb,'#1f7a6c',0,12.6,0,w*2+3,2.8,3);const m=new THREE.Mesh(b.geo(),vMat);m.castShadow=true;const k=document.createElement('canvas');k.width=1024;k.height=128;const x=k.getContext('2d');x.fillStyle='#1f7a6c';x.fillRect(0,0,1024,128);x.fillStyle='#fff3dc';x.font='72px "Bowlby One",Impact,sans-serif';x.textAlign='center';x.textBaseline='middle';x.fillText('RÜEBLI WARENHAUS',512,70);const t=new THREE.CanvasTexture(k);t.colorSpace=THREE.SRGBColorSpace;const p=new THREE.Mesh(new THREE.PlaneGeometry(w*1.7,2.6),new THREE.MeshBasicMaterial({map:t}));p.position.set(0,12.6,1.56);m.add(p);stell(m,f)};
  tor(tr.nearest(0,105)[0]);

  /* ---------- Abkürzung durch den Spielzeugladen ---------- */
  {const c=tr.cut,p0=[],c0=[],KC=new THREE.Color(),t=V(),q=(i,x,h=0)=>c.C[i].clone().addScaledVector(c.B[i],x).addScaledVector(c.N[i],h),drin=(p,m=.5)=>{const[i]=tr.nearest(p.x,p.z);t.copy(p).sub(tr.C[i]);return Math.abs(t.y)<8&&Math.abs(t.dot(tr.B[i]))<tr.W[i]+tr.S[i]+m},KL=['#d93829','#ffc629','#2589c8','#3f9c35','#ff7417'],b=new Bake().als('lack');
   for(let i=5;i<c.n-6;i++)for(let k=0;k<4;k++){const w=c.W[i]+1.7,v=c.W[i+1]+1.7,a=k/2-1,A=[q(i,a*w,-.05),q(i,(a+.5)*w,-.05),q(i+1,(a+.5)*v,-.05),q(i+1,a*v,-.05)];if(A.every(p=>drin(p,-.6)))continue;KC.set((Math.floor(i/2)+k)%2?'#7fd4f5':'#fff3dc');for(const m of[0,1,2,0,2,3]){p0.push(A[m].x,A[m].y,A[m].z);c0.push(KC.r,KC.g,KC.b)}}
   const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(p0,3));g.setAttribute('color',new THREE.Float32BufferAttribute(c0,3));g.setAttribute('mt',new THREE.Float32BufferAttribute(p0.map(()=>4).slice(0,p0.length/3),1));g.computeVertexNormals();const m=new THREE.Mesh(g,stoff({side:THREE.DoubleSide}));m.receiveShadow=true;sc.add(m);
   // Bauklötze als Rand, dahinter Kreisel, Bälle und Türme
   for(let i=7;i<c.n-7;i++)for(const e of[-1,1]){const p=q(i,e*(c.W[i]+2.3));if(drin(p,1))continue;const a=Math.atan2(c.T[i].x,c.T[i].z);b.add(G.rb,KL[(i+(e>0?2:0))%5],p.x,p.y+.35,p.z,1.3,1.5,1.7,0,a);if(i%5===0)b.add(G.rb,KL[(i/5+1)%5],p.x,p.y+1.7,p.z,1.2,1.2,1.2,0,a+.5);
    if(i%6===3){const o=q(i,e*(c.W[i]+7));if(!drin(o,3)){const z=(i/3|0)%4,y=1.1;if(z===0)b.add(G.fein,KL[i%5],o.x,y+2.6,o.z,2.6,2.6,2.6).add(G.cyl,'#fff3dc',o.x,y+2.6,o.z,2.64,.7,2.64);
      else if(z===1)b.add(G.cone,KL[i%5],o.x,y+2,o.z,2.8,4,2.8,Math.PI).add(G.cyl,'#ffc629',o.x,y+4.3,o.z,2.85,.7,2.85).add(G.cyl8,'#a5642f',o.x,y+5.6,o.z,.3,2.2,.3);else if(z===2)for(let k=0;k<5;k++)b.add(G.rb,KL[(k+i)%5],o.x,y+1.2+k*2.2,o.z,2.6-k*.25,2.2,2.6-k*.25,0,k*.4+i);
      else for(let k=0;k<5;k++)b.add(G.tor,KL[(k+i)%5],o.x,y+.6+k*1.05,o.z,2.3-k*.35,2.3-k*.35,2.6,Math.PI/2)}}}
   add(b);
   const f=frameAt(c.u0-13),s=tr.sg,w=PILZ(new Bake().als('lack').add(G.cyl8,'#c8ccd4',0,1.6,0,.28,4.4,.28).add(G.rb,'#2589c8',0,3.7,0,5.6,2,.4).als(null).add(G.box,'#ffc629',s*1.1,3.7,.24,2,.45,.1).add(G.cone6,'#ffc629',s*2.4,3.7,.24,.7,1.1,.1,0,0,-s*Math.PI/2),-s*1.4,2.95,.35,.75),sm2=new THREE.Mesh(w.geo(),vMat);f.c.addScaledVector(f.B,s*(f.w+f.sh+3.6));stell(sm2,f)}

  /* Drinnen ist das Licht wärmer und gleichmässiger, die Sonne kommt nur durch die Oberlichter */
  const si=th.si,ai=th.ai,WARM=new THREE.Color('#e6cfae');let d=0;
  return(dt,t)=>{for(const f of ticks)f(dt,t);const p=cam.position,z=innen(p.x,p.z)&&p.y<39?1:0;d=dt>0?lerp(d,z,damp(4,dt)):z;sun.intensity=lerp(si,1.05,d);hemi.intensity=lerp(ai,2.5,d);hemi.groundColor.set(th.ag).lerp(WARM,d);laeuft(dt,t)}}

 /* ---------- Wechselbänder: grün läuft mit, rot läuft gegen dich ---------- */
 const BD=[];
 function baender(){if(!tr.baender.length)return;const k=document.createElement('canvas');k.width=k.height=128;const x=k.getContext('2d');x.fillStyle='#4a4f58';x.fillRect(0,0,128,128);x.fillStyle='#ffffff';x.beginPath();x.moveTo(20,84);x.lineTo(64,34);x.lineTo(108,84);x.lineTo(108,110);x.lineTo(64,60);x.lineTo(20,110);x.fill();
  for(const b of tr.baender){const m=Math.ceil(b.l/tr.ds),p=[],u=[],I=[],f=newF();for(let i=0;i<=m;i++){const q=Math.min(i*tr.ds,b.l);tr.frame(b.u+q/tr.ds,f);for(const s of[-1,1]){const P=f.c.clone().addScaledVector(f.B,b.lat+s*b.w).addScaledVector(f.N,.07);p.push(P.x,P.y,P.z);u.push(s>0?1:0,q/8)}if(i)I.push(i*2-2,i*2-1,i*2,i*2-1,i*2+1,i*2)}
   const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(p,3));g.setAttribute('uv',new THREE.Float32BufferAttribute(u,2));g.setIndex(I);const t=new THREE.CanvasTexture(k);t.colorSpace=THREE.SRGBColorSpace;t.wrapS=t.wrapT=THREE.RepeatWrapping;t.anisotropy=4;
   const mat=new THREE.MeshBasicMaterial({map:t,side:THREE.DoubleSide});sc.add(new THREE.Mesh(g,mat));
   // Ampel über dem Anfang jeder Spur
   const F=tr.frame(b.u,newF()),a=new THREE.MeshBasicMaterial({color:'#58e06a'}),o=new THREE.Mesh(new THREE.BoxGeometry(b.w*2-.6,1,.5),a);o.position.copy(F.c).addScaledVector(F.B,b.lat).addScaledVector(F.N,7.2);o.quaternion.setFromRotationMatrix(new THREE.Matrix4().makeBasis(F.B,F.N,F.T.clone().negate()));sc.add(o);
   BD.push({b,t,mat,a,y:0})}
  // Bogen, an dem die Ampeln hängen
  const da=new Set();for(const b of tr.baender){if(da.has(Math.round(b.u)))continue;da.add(Math.round(b.u));const f=tr.frame(b.u,newF()),w=f.w+f.sh+.8,q=new Bake().als('lack');for(const s of[-1,1])q.add(G.rb,'#1f7a6c',s*w,3.9,-.1,1.1,9,1.1);q.add(G.rb,'#1f7a6c',0,8.3,-.1,w*2+1.1,.9,1);const m=new THREE.Mesh(q.geo(),vMat);m.castShadow=true;m.matrixAutoUpdate=false;m.matrix.makeBasis(f.B,f.N,f.T.clone().negate()).setPosition(f.c);sc.add(m)}}
 const GR=new THREE.Color('#5fdc6c'),RO=new THREE.Color('#ff5a48');
 function laeuft(dt){const t=raceT();for(const z of BD){const v=bandV(z.b,t),h=v>=0;z.y=mod(z.y-Math.abs(v)*dt/8,1);z.t.repeat.y=h?1:-1;z.t.offset.y=z.y;z.mat.color.copy(h?GR:RO);z.a.color.copy(h?GR:RO)}}

 /* ---------- Matratzen ---------- */
 function matratzen(){for(const m of tr.matten){const f=tr.frame(m.u,newF()),b=new Bake().als('stoff').add(G.rb,'#fff8e6',0,.3,0,6,.7,4.4);for(let i=0;i<5;i++)b.add(G.box,'#7fb7e0',-2.4+i*1.2,.66,0,.35,.03,4);b.add(G.rb,'#7fb7e0',0,.12,0,6.2,.4,4.6).add(G.cap,'#ffffff',0,.85,-1.5,.42,1.6,.5,0,0,Math.PI/2);const o=new THREE.Mesh(b.geo(),vMat);o.userData.fest=1;o.castShadow=o.receiveShadow=true;f.c.addScaledVector(f.B,m.lat);o.matrixAutoUpdate=false;o.matrix.makeBasis(f.B,f.N,f.T.clone().negate()).setPosition(f.c);sc.add(o)}}
 return{innen,bau}}
