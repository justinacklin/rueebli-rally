/* Tick Tack Turm: im Innern eines riesigen Uhrwerks. Um zwei Zahnräder hinauf, quer über das Zifferblatt an der Wand
   und mit dem Gleiter neben dem grossen Pendel wieder hinunter */
import{bogen,rausch,hash}from'./kit.js?v=3';
const ME='#d9a441',M2='#b47f2c',M3='#8a5a24',KU='#c96f42',ST='#8f9aa8',GR='#2f5a4a',EL='#fff4d8',DU='#2b2420';
/* Zahnrad: flach in der Ebene x z */
const zahnrad=(b,G,r,z,h,f,f2,sp=6)=>{b.als('metall').add(G.tor,f,0,0,0,r*.84,r*.84,h*2.4,Math.PI/2).add(G.cyl,f2,0,0,0,r*.24,h*1.5,r*.24).add(G.cyl,EL,0,h*.8,0,r*.1,h*.3,r*.1);for(let i=0;i<z;i++){const a=i/z*6.283;b.add(G.box,i%2?f:f2,Math.cos(a)*r*.99,0,Math.sin(a)*r*.99,r*.2,h,r*3.1/z,0,-a)}for(let i=0;i<sp;i++){const a=i/sp*6.283;b.add(G.rb,f2,Math.cos(a)*r*.48,0,Math.sin(a)*r*.48,r*.62,h*.8,r*.13,0,-a)}return b};
export default{id:'uhr',name:'Tick Tack Turm',band:'#e8b04a',
 pts:[[0,6,110,12,0,0],[0,6,50,12,0,0],[0,6,0,12,0,0],...bogen(60,-30,60,180,360,6,7,14,11,16,14),...bogen(178,2,58,180,0,6,16,24,11,-16,-16),[236,29,-60,11,-10,0],...bogen(180,-130,56,-4,-86,4,33,43,11,-20,-60),[120,46,-190,11,-84,0],[60,47,-191,11,-88,0],[0,47,-191,11,-88,0],[-60,46,-190,11,-84,0],...bogen(-130,-134,56,-86,-176,4,44,35,11,-60,-14),[-186,31,-84,11,0,0],[-186,22,-20,12,0,0],[-186,10,60,12,0,0],...bogen(-130,150,56,180,90,4,7,5,12,-14,-12),[-92,5,206,12,-8,0],...bogen(-56,150,56,90,0,4,5,6,12,-14,-8)],
 obj:[['i',.016,0],['t',.04,1],['c',.055,0],['m',.066,-5],['m',.066,5],['b',.09,4],['c',.115,4],['b',.14,4],['w',.165,0],['i',.193,0],['b',.215,-4],['c',.24,-4],['r',.262,3],['b',.28,-4],['a',.325,0],['i',.345,0],['a',.362,0],['c',.4,-3],['b',.43,-3],['k',.465,-3],['c',.49,3],['b',.51,3],['k',.53,-3],['c',.555,0],['b',.58,-3],['h',.625,1],['c',.645,-3],['i',.668,0],['f',.692,0,94],['y',.725,0],['c',.775,0],['l',.79,-6,36,1],['l',.79,6,36,-1],['s',.828,3],['b',.85,-4],['c',.866,-4],['t',.905,-1],['d',.924,0],['w',.94,0],['b',.957,-4],['c',.972,-3]],
 windhose:['#ffe0a0','#fff4d8'],
 abk:{a:[62,-90],b:[236,-10],sg:-1,w:5.5,br:.64},eng:[[.5,.1]],
 thema:{n:'Uhrwerk',top:'#12201c',bot:'#6a5434',fog:'#3a3524',ground:'#4a3c28',ground2:'#5a4a30',sh:'#7a5a34',road:'#3f5a50',line:'#ffd77a',kerb:['#e8b04a','#2b2420'],wall:['#b47f2c','#e8c060'],sun:'#ffe2ae',si:2.4,ai:2.2,am:'#ffe9c4',ag:'#6a5a3a',unten:'#5a4022',schein:.1,leucht:[.8,.7],wolken:0},
 strasse:'lack',rand:'holz',bodenart:'metall',fein:60,nebel:[170,820],berge:false,pfeilfarbe:0x8a6430,damm:1,flach:-19,
 zone:q=>q>.41&&q<.6?{road:'#f1e4c0',sh:'#e8b04a',line:'#2b2420',kerb:['#2b2420','#c23b2e'],strasse:'putz',rand:'metall',unten:'#8a6430'}:null,
 pfeiler:(c,q)=>q<.36||q>.62,
 luft:{f:['#ffe9b0','#ffd77a','#fff8e6'],n:22,v:-.15,g:.1},teller:['#b47f2c','#f1e4c0','#8a5a24'],falle:['#b47f2c','#e8c060','#c23b2e'],fontaene:['#ffffff','#e8f0f4','#c9d4dc'],staub:['#ffd77a','#fff4d8','#b47f2c'],
 boden:()=>-19,grund(x,y,z,c){c.set((Math.floor(x/18)+Math.floor(z/18))%2?'#4a3a26':'#3a2e20');return'metall'},
 // Glockenhammer
 oben:(b,G)=>b.als('holz').add(G.cyl,'#7a4a28',0,10,0,.6,15,.6).als('metall').add(G.cyl,ME,0,2.3,0,2.4,2.4,2.4).add(G.cyl,EL,0,.6,0,2.1,1.1,2.1).add(G.cyl,M3,0,3.7,0,1.7,.7,1.7).add(G.sph,ME,0,17.5,0,1.1,1.1,1.1),
 // Aufziehmaus mit Schlüssel
 quer:(b,G)=>{b.als('metall').add(G.fein,ST,0,1.25,0,1.8,1.2,1.15).add(G.cone,ST,1.9,1.2,0,.85,1.4,.85,0,0,-1.57).add(G.sph,'#ff7a8a',2.7,1.2,0,.24,.24,.24);for(const s of[-1,1])b.add(G.cyl,KU,.9,2.3,s*.8,.75,.16,.75,0,s*.4,1.4).add(G.sph,'#ffffff',1.8,1.75,s*.5,.26,.32,.2).add(G.sph,'#1c1814',1.95,1.75,s*.57,.13,.17,.12).add(G.cyl,DU,.8,.45,s*1.05,.5,.35,.5,1.57).add(G.cyl,DU,-.9,.45,s*1.05,.5,.35,.5,1.57);b.add(G.cyl8,ME,-.3,2.9,0,.16,1.3,.16);for(const s of[-1,1])b.add(G.tor,ME,-.3,3.8,s*.6,.55,.6,.5,0,1.57);for(let i=0;i<4;i++)b.als('gummi').add(G.cap,'#5a4a4a',-2-i*.55,.9+Math.sin(i*1.3)*.25,0,.14,.2,.14,0,0,1.5);return['auto',0,18,.08]},
 // Kuckucksuhren Pendel
 pendel:{bogen(b,G,w,H){b.als('holz');for(const s of[-1,1])b.add(G.rb,'#6b3f22',s*(w+2),H/2-1,0,2.6,H+4,3).add(G.rb,'#8a5530',s*(w+2),1,0,3.6,2.4,4);b.add(G.rb,'#8a5530',0,H+2.6,0,w*2+8,5,4.4).add(G.rb,'#5a3218',-w*.52,H+7,0,w*1.25,1.2,6,0,0,.42).add(G.rb,'#5a3218',w*.52,H+7,0,w*1.25,1.2,6,0,0,-.42).als('laub');for(let i=0;i<9;i++)b.add(G.krone,i%2?'#4f8a4a':'#6bab54',-w+i*w/4,H+.3,2,1.2,.9,.6);b.als('putz').add(G.cyl,EL,0,H+3.4,2.3,2.3,.4,2.3,Math.PI/2).als('metall').add(G.box,DU,.5,H+3.8,2.6,1.7,.24,.1,0,0,.5).add(G.box,DU,0,H+4.1,2.6,.2,1.6,.1)},
  arm(a,G,L){a.als('holz').add(G.box,'#a56a38',0,-L/2+.8,0,.5,L-2,.3).als('metall').add(G.cyl,ME,0,-L+1.1,0,2.5,.5,2.5,Math.PI/2).add(G.cyl,EL,0,-L+1.1,.12,1.9,.45,1.9,Math.PI/2).add(G.cyl,KU,0,-L+1.1,.2,.8,.5,.8,Math.PI/2)}},
 bau(k){const{V,G,Bake,tr,sc,THREE,rand,rnd,cam,own,race,fx,nah,stoff}=k,MT=Math.PI,rad=(r,z,h,f,f2,x,y,Z,v,rx=0,rz=0,sp)=>{const g=new THREE.Group(),m=new THREE.Mesh(zahnrad(new Bake(),G,r,z,h,f,f2,sp).geo(),k.vMat);m.castShadow=m.receiveShadow=true;g.add(m);g.position.set(x,y,Z);g.rotation.set(rx,0,rz);sc.add(g);
   // Ruckt im Takt der Uhr weiter
   k.tick((dt,t)=>{const q=Math.floor(t*2),p=Math.min(1,(t*2-q)*3),e=p*p*(3-2*p);m.rotation.y=(q+e)*v});return g};
  k.kristalle();
  // Räder tief unten im ganzen Raum
  const F=[[ME,M2],[KU,M3],[ST,'#6f7a88'],[M2,M3]],n0=own?26:14;for(let i=0;i<n0;i++){const a=i*2.4,q=Math.sqrt((i+.5)/n0)*300,x=25+Math.cos(a)*q,z=0+Math.sin(a)*q,r=16+hash(i)*24;rad(r,14+Math.floor(r*.35),3,...F[i%4],x,-15+hash(i+5)*6,z,(i%2?1:-1)*3/r)}
  if(!own)return k.fertig();
  // Turmwand: Holzbalken, Mauer und hohe Fenster
  {const F2=k.flaeche(),R=335,N=48,cx=25,b=new Bake(),l=new Bake(),P=(a,y,r=R)=>V(cx+Math.cos(a)*r,y,Math.sin(a)*r);for(let i=0;i<N;i++){const a=i/N*6.283,c=(i+1)/N*6.283,m=(a+c)/2;for(let j=0;j<9;j++){const y=-20+j*22;F2.quad(P(a,y),P(c,y),P(c,y+22),P(a,y+22),['#4a3a2a','#3f5a4c','#46614f','#3a5346'][j===0||j===8?0:1+(i*3+j)%3],j===0?'holz':'putz')}
    if(i%2===0){const p=P(a,75,R-3);b.als('holz').add(G.box,'#6b4526',p.x,p.y,p.z,7,190,9,0,-a);for(const y of[30,100,150])b.als('metall').add(G.box,M2,p.x,y,p.z,8.4,3,10.4,0,-a)}
    if(i%4===2){const p=P(m,84,R-1.5);l.add(G.box,'#ffe9b0',p.x,p.y,p.z,1,52,18,0,-m).add(G.cyl,'#ffe9b0',p.x,p.y+26,p.z,9,1,9,0,-m,MT/2);b.als('metall');const p2=P(m,84,R-2.4);b.add(G.box,M3,p2.x,p2.y,p2.z,1,60,1.2,0,-m).add(G.box,M3,p2.x,74,p2.z,1,1.2,18,0,-m).add(G.box,M3,p2.x,96,p2.z,1,1.2,18,0,-m)}}
   F2.mesh();k.add(b,k.vMat,false);k.leucht(l);
   // Lichtbahnen aus den Fenstern
   const lm=new THREE.MeshBasicMaterial({color:'#ffe2a0',transparent:true,opacity:.05,blending:THREE.AdditiveBlending,depthWrite:false,side:THREE.DoubleSide,fog:false}),im=new THREE.InstancedMesh(new THREE.BoxGeometry(1,1,1),lm,12),M=new THREE.Matrix4(),Q=new THREE.Quaternion();for(let i=0;i<12;i++){const m=(i*4+2.5)/N*6.283,A=P(m,88),B=P(m,-15,R-190),d=B.clone().sub(A),L=d.length();im.setMatrixAt(i,M.compose(A.add(B).multiplyScalar(.5),Q.setFromUnitVectors(V(0,0,1),d.normalize()),V(18,44,L)))}im.frustumCulled=false;sc.add(im)}
  // Die zwei grossen Räder in den Kurven
  rad(41,34,5,ME,M2,60,11,-30,.09,0,0,8);rad(39,32,5,KU,M3,178,19,2,-.095,0,0,8);
  {const b=new Bake().als('metall').add(G.cyl,M3,60,-4,-30,5,34,5).add(G.cyl,M3,178,0,2,5,40,5).add(G.cone,ME,60,17,-30,5,8,5).add(G.cone,ME,178,25,2,5,8,5);k.add(b)}
  // Stehende Räder an der Wand und über der Strasse
  rad(46,32,6,M2,M3,300,60,90,-.06,0,MT/2,8);rad(28,22,6,ST,'#6f7a88',302,100,30,.098,0,MT/2);rad(38,28,6,KU,M3,-285,70,100,.07,0,MT/2);rad(24,18,6,ME,M2,-287,30,150,-.11,0,MT/2);rad(34,26,5,ME,M2,90,82,230,.08,MT/2,0);rad(22,18,5,ST,'#6f7a88',36,98,230,-.12,MT/2,0);
  // Zifferblatt an der Wand
  {const X=30,Y=66,Z=-206,R=74,b=new Bake().als('putz').add(G.cyl,'#fff6e0',0,0,-1,R,2,R,MT/2).als('metall').add(new THREE.TorusGeometry(1,.055,10,64),ME,0,0,0,R+2,R+2,60).add(new THREE.TorusGeometry(1,.02,6,64),M2,0,0,.4,R*.74,R*.74,30);
   for(let i=0;i<60;i++){const a=i/60*6.283;b.add(G.box,i%5?M3:DU,Math.sin(a)*R*.94,Math.cos(a)*R*.94,.6,i%5?.6:1.6,i%5?3:5,.6,0,0,-a)}
   const RZ=['XII','I','II','III','IV','V','VI','VII','VIII','IX','X','XI'];RZ.forEach((s,i)=>{const a=i/12*6.283,x=Math.sin(a)*R*.82,y=Math.cos(a)*R*.82,c=[...s],w=c.reduce((q,z)=>q+(z==='I'?2.2:5),0);let p=-w/2;b.als('matt');for(const z of c){const l=z==='I'?2.2:5,o=p+l/2;p+=l;if(z==='I')b.add(G.box,DU,x+o,y,.7,1.4,9,.7);else for(const e of[-1,1]){const h=z==='V';b.add(G.box,DU,x+o+(h?e*1.1:0),y,.7,e<0?1.5:.9,9.4,.7,0,0,h?e*-.24:e*.42)}}});
   const m=k.add(b,k.vMat,false);m.position.set(X,Y,Z);
   const zei=(l,w,f)=>{const h=new Bake().als('metall').add(G.box,f,0,l*.42,0,w,l*.9,1).add(G.cone,f,0,l*.95,0,w*1.8,l*.18,1).add(G.tor,f,0,l*.62,0,w*2.2,w*2.2,2).add(G.cyl,ME,0,0,.2,w*2,1.6,w*2,MT/2).add(G.box,f,0,-l*.12,0,w*1.3,l*.24,1);const o=k.add(h,k.vMat,false);o.position.set(X,Y,Z+2.4);return o},S=zei(36,3.4,DU),N=zei(58,2.4,DU),s2=zei(62,.8,'#c23b2e');N.position.z+=1.4;s2.position.z+=2.6;
   k.tick((dt,t)=>{const q=Math.floor(t),p=Math.min(1,(t-q)*5);s2.rotation.z=-(q+p*(2-p))*.1047;N.rotation.z=-t*.05-1;S.rotation.z=-t*.0042-5.2});
   // Halterung der Bahn auf dem Zifferblatt
   const h=new Bake().als('metall');for(let i=0;i<9;i++){const f=k.frameAt(k.u(.44+i*.017)),a=k.P(f,-9,-1.4),c=k.P(f,9,-1.4);k.stab(h,G.cyl8,M2,a,V(a.x,a.y,Z),1);k.stab(h,G.cyl8,M2,c,V(c.x,c.y,Z),1)}k.add(h)}
  // Grosses Pendel neben dem Gleitflug
  {const g=new THREE.Group(),b=new Bake().als('metall').add(G.cyl,ME,0,-55,0,1.5,110,1.5).add(G.cyl,ME,0,-112,0,19,4,19,0,0,MT/2).add(G.cyl,EL,0,-112,0,15,4.6,15,0,0,MT/2).add(G.cyl,KU,0,-112,0,7,5.6,7,0,0,MT/2).add(G.rb,M3,0,-90,0,5,4,9),m=new THREE.Mesh(b.geo(),k.vMat);m.castShadow=true;g.add(m);g.position.set(-232,140,-10);sc.add(g);let vor=0;k.tick((dt,t)=>{const w=Math.sin(t*1.05);g.rotation.x=w*.5;if(vor*w<0&&dt>0){const n=nah(V(-232,30,-10));if(n>.15)fx('tick',n*.8)}vor=w});
   const o=new Bake().als('holz').add(G.box,'#6b4526',-232,144,-10,14,8,60);k.add(o)}
  // Ketten mit Gewichten
  {const b=new Bake();for(const[x,z,y,f]of[[-60,60,46,ME],[-44,70,30,KU],[120,130,38,ME],[140,120,54,ST],[-90,-80,40,KU],[70,90,60,ME]]){b.als('metall');for(let i=0;i<22;i++)b.add(G.tor,M3,x,y+10+i*5,z,1,2.1,1,0,i%2*1.57);b.add(G.cyl,f,x,y,z,5,17,5).add(G.half,f,x,y+8,z,5,3,5).add(G.cyl,EL,x,y-3,z,5.15,2,5.15)}k.add(b)}
  // Kuckucksuhr: der Kuckuck schiesst alle acht Sekunden heraus
  {const f=k.fest(k.u(.812),0),b=new Bake().als('holz').add(G.rb,'#7a4a28',0,9,0,20,22,13).add(G.rb,'#5a3218',-6.4,23,0,17,1.8,17,0,0,.66).add(G.rb,'#5a3218',6.4,23,0,17,1.8,17,0,0,-.66).add(G.box,'#3a2214',0,15,6.6,6.4,7.4,.4).als('putz').add(G.cyl,EL,0,5,6.6,5,.6,5,MT/2).als('metall').add(G.box,DU,.9,6.4,7.2,.7,4.6,.2,0,0,-.4).add(G.box,DU,-1.2,5.4,7.2,.6,3.2,.2,0,0,1).als('laub');for(let i=0;i<12;i++)b.add(G.krone,i%2?'#4f8a4a':'#6bab54',-11+i*2,-1.6+Math.abs(i-5.5)*.3,6.6,1.7,1.5,1);const g=new THREE.Group(),m=new THREE.Mesh(b.geo(),k.vMat);m.castShadow=true;g.add(m);
   const v=new Bake().als('lack').add(G.fein,'#ff8a2a',0,0,0,2,1.9,2.6).add(G.fein,'#ff8a2a',0,2.4,1.4,1.6,1.5,1.6).add(G.cone,'#ffd23d',0,2.3,3.6,.6,1.8,.6,1.57).add(G.cone6,'#3f9c35',0,4.4,1.2,.5,1.6,.5).als('metall').add(G.box,ST,0,-1.6,-4,1,.6,9);for(const s of[-1,1])v.add(G.sph,'#ffffff',s*1.1,2.9,2.3,.45,.55,.4).add(G.sph,'#1c1814',s*1.25,2.95,2.6,.22,.3,.2).add(G.sph,'#e0601a',s*1.9,.2,-.3,.4,1.2,1.9);const o=new THREE.Mesh(v.geo(),k.vMat);o.castShadow=true;g.add(o);const p=k.P(f,-29,0);g.position.copy(p);g.rotation.y=Math.atan2(f.B.x,f.B.z);sc.add(g);const s=new Bake().als('holz').add(G.rb,'#5a3218',0,-13,0,9,26,9);const q=new THREE.Mesh(s.geo(),k.vMat);g.add(q);let ruf=0;k.tick((dt,t)=>{const z=t%8,e=z<2.4?Math.min(1,z*5)*(z>2?(2.4-z)/.4:1):0;o.position.set(0,14,-1+e*13);o.rotation.x=e?Math.sin(z*10)*.16:0;if(e>.6&&!ruf){ruf=1;const n=nah(g.position);if(n>.2)fx('horn',n*.6)}if(!e)ruf=0})}
  // Rahmen aus Messing über der Strasse, Zahnstangen am Rand
  for(const q of[.028,.33,.68,.87]){const f=k.frameAt(k.u(q)),b=new Bake().als('metall');for(const s of[-1,1])b.add(G.rb,M2,s*18.5,4,0,3,20,3).add(G.sph,ME,s*18.5,15,0,2.4,2.4,2.4);b.add(G.rb,ME,0,15,0,40,2.4,2.6);const g=k.stell(k.add(b),f);const r=new THREE.Group();r.matrixAutoUpdate=false;r.matrix.copy(g.matrix);sc.add(r);for(const[x,R,v]of[[-7.4,6,.35],[4.4,5.6,-.375]]){const m=new THREE.Mesh(zahnrad(new Bake(),G,R,14,1.4,x<0?KU:ST,M3,5).geo(),k.vMat),h=new THREE.Group();h.position.set(x,19.6,0);h.rotation.x=MT/2;h.add(m);r.add(h);k.tick((dt,t)=>{m.rotation.y=t*v})}}
  k.nebenweg({art:'metall',belag:(i,x)=>(i+x)%2?'#b47f2c':'#c9953a',pfosten:(b,p,i,e,r,z)=>{b.als('metall').add(G.cyl8,M3,p.x,p.y+.9,p.z,.26,2.4,.26).add(G.sph,ME,p.x,p.y+2.2,p.z,.5,.5,.5);if(z)k.stab(b,G.cyl8,M2,V(p.x,p.y+1.6,p.z),V(z.x,z.y+1.6,z.z),.14)},schild:['#8a5a24','#fff4d8','#c23b2e']});
  return k.fertig()}};
