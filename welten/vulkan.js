/* Raclette Vulkan: hinauf zum Kraterrand, an der Kraterwand um den Käsesee, mit dem Gleiter hinaus und durch die Käseröhre zurück.
   Alle paar Sekunden bricht der Berg aus, dann fallen Käsebrocken auf die Strasse */
import{bogen,rausch,hash}from'./kit.js?v=5';
const KRATER=57,RAND=54,SEE=33;
// Höhe des Bergs nach Abstand zur Mitte: aussen flach auslaufend, innen der Krater
const berg=(x,z)=>{const r=Math.hypot(x,z),a=Math.atan2(z,x),k=r+9*Math.sin(a*3+1)*Math.min(1,r/120)+5*Math.sin(a*7);if(r<KRATER)return SEE-4+Math.pow(r/KRATER,3.2)*(RAND+2-SEE+4);const q=Math.max(0,1-(k-KRATER)/175);return (RAND+2)*Math.pow(q,1.45)};
const LAVA=['#ffb52e','#ffd35c','#ff9a1f'];
export default{id:'vulkan',name:'Raclette Vulkan',band:'#ff9a1f',
 pts:[[70,5,206,12,0,0],[0,5,206,12,0,0],...bogen(0,0,186,112,262,8,6,46,11,8,22,92),
  ...bogen(0,0,62,300,330,2,48.5,47,11,50,80,50),...bogen(0,0,47,356,432,4,45,47,11,90,84),
  [-6,51,50,11,34,0],[-40,51.5,53,11,0,0],[-90,45,57,11,0,0],[-140,33,62,11,0,0],[-200,26,66,11,-6,0],[-256,19,74,11,-16,0],[-304,14,106,11,-20,0],[-324,10,160,11,-20,0],[-308,8,216,11,-20,0],[-262,7,254,11,-16,0],
  [-206,7,270,11,10,0],[-160,7,272,11,60,0],[-116,7,273,11,150,0],[-78,7,274,11,240,0],[-28,7,274,11,345,0],[20,6,276,11,360,0],[78,5,287,11,352,0],...bogen(142,245,42,90,-90,5,5,5,11,342,342),],
 obj:[['i',.02,0],['c',.045,-4],['s',.075,3],['b',.098,3],['r',.125,-4],['s',.147,-3],['c',.16,3],['v',.178,0,90,-1],['b',.238,-3],['i',.255,0],['c',.285,0],['k',.305,3],['k',.32,-3],['b',.336,0],['f',.375,0,92],['c',.445,0],['d',.468,0],['x',.482,1,60],['b',.535,3],['c',.553,-3],['h',.6,1],['q',.622,0],['s',.645,-4],['i',.672,0],['b',.695,-4],['c',.715,0],['k',.735,4],['k',.755,-4],['c',.775,3],['i',.808,0],['j',.832,0],['s',.862,3],['b',.88,-3],['c',.9,-4],['h',.922,-1],['w',.955,0],['r',.975,4]],
 lawine:['#ffc83a','Raclette!','lack'],
 abk:{a:[-292,96],b:[-190,271],sg:-1,w:5.5,br:.7},flugw:[[.3838,.0186,11],[.3849,.0175,13.7]],eng:[[.32,.075],[.74,.06],[.3448,.0049,1.4],[.7023,.0071,1.4],[.3706,.0143,1.4]],wild:1,
 thema:{n:'Käsevulkan',top:'#23123f',bot:'#ff7a4a',fog:'#a04a4c',ground:'#40302f',ground2:'#5a4038',sh:'#5e4438',road:'#4b5068',line:'#ffd35c',kerb:['#ffb52e','#3a2624'],wall:['#6b4a3c','#ff9a1f'],sun:'#ffc79a',si:2.3,ai:1.9,am:'#ffd6c4',ag:'#a0553a',unten:'#3a2624',schein:.4,leucht:[.75,.7]},
 strasse:'asphalt',rand:'fels',bodenart:'fels',fein:200,nebel:[140,760],wasser:[0xffa21e,-2.4],berge:'#33233f',gipfel:'#ff9a3c',pfeilfarbe:0x5a4038,damm:12,
 luft:{f:['#ffb52e','#ff7a1c','#5a4a48','#ffd35c'],n:26,v:.9,g:.2},falle:['#7a3a22','#ff9a3c','#ffd23d'],fontaene:['#ffb52e','#ffd35c','#ff8a1f'],staub:['#ffb52e','#ffd35c','#6b4a3c'],
 boden:(x,z,dd)=>Math.max(berg(x,z),(rausch(x*.014+9,z*.014)-.55)*15)+rausch(x*.06,z*.06)*1.2+Math.min(70,dd*.14)-.4,
 grund(x,y,z,c){const r=Math.hypot(x,z),a=Math.atan2(z,x);if(r<KRATER+4&&y<SEE+6){c.set('#ff9a1f');return'fels'}
  // Käsebäche laufen den Hang hinunter
  const s=Math.abs(Math.sin(a*4.5+Math.sin(r*.035)*.5+1.2));if(r>60&&r<235&&s<.1){c.set(s<.05?'#ffd35c':'#ffab2a');return'bande'}if(y<-1){c.set('#c8791c');return'fels'}if(y>RAND-9&&r>40)c.lerp({r:.55,g:.16,b:.05},.6);return'fels'},
 frei:(x,z)=>Math.hypot(x,z)>KRATER+5,
 oben:(b,G)=>b.als('haut').add(G.lo,'#ffb52e',0,1.9,0,2.1,1.9,2.1).add(G.kug,'#ff8a1f',.9,2.9,1,.6,.6,.6).add(G.kug,'#ff8a1f',-1.2,1.6,1.1,.5,.5,.5).add(G.kug,'#ffd35c',.3,3.4,-.6,.8,.5,.8),
 // Ein ganzer Käselaib rollt den Hang hinunter
 roll:(b,G)=>{b.als('haut').add(G.cyl,'#c8791c',0,0,0,2.1,2.4,2.1,0,0,Math.PI/2).add(G.cyl,'#ffcf5a',0,0,0,1.9,2.46,1.9,0,0,Math.PI/2);for(let i=0;i<7;i++)for(const s of[-1,1])b.add(G.sph,'#e89a22',s*1.2,Math.sin(i*2.4)*1.2*(.4+i%3*.3),Math.cos(i*2.4)*1.2*(.4+i%3*.3),.1,.28,.28);return['roll',2.1]},
 // Läuft quer: ein Raclette Pfännli auf Beinen
 quer:(b,G)=>{b.als('metall').add(G.rb,'#3a3a42',0,1.1,0,2.6,.5,2).als('haut').add(G.rb,'#ffb52e',0,1.42,0,2.3,.3,1.7).add(G.sph,'#ffd35c',1.05,1.1,.8,.3,.7,.25).add(G.sph,'#ffd35c',.3,1,1,.25,.5,.2).als('holz').add(G.cyl8,'#a5642f',-2.1,1.15,0,.16,1.8,.16,0,0,Math.PI/2).als('lack');for(const s of[-1,1])b.add(G.sph,'#ffffff',.9,1.85,s*.4,.3,.36,.3).add(G.sph,'#22252b',1.14,1.88,s*.4,.12,.16,.12).add(G.cap,'#d93829',.5,.35,s*.6,.2,.3,.2).add(G.cap,'#d93829',-.6,.35,s*.6,.2,.3,.2);return['auto',0]},
 bau(k){const{V,G,Bake,tr,sc,THREE,rand,height,clamp,lerp,rnd,cam,own,race,fx}=k,fels=new Bake().add(G.lo,'#5a4038',0,1,0,2.4,2.4,2).add(G.lo,'#40302f',1.8,.4,.8,1.4,1.3,1.3).geo();
  k.scatter(fels,own?90:70,4,.6,2,k.fMat,70);
  // Verkohlte Bäume und Basaltsäulen
  const ast=new Bake().als('holz').add(G.cyl8,'#2a2022',0,2.4,0,.32,5,.32);for(const[y,a,l]of[[3,.8,2.2],[3.8,-1,1.9],[4.4,.5,1.4]])ast.add(G.cyl8,'#2a2022',Math.sin(a)*l*.45,y+l*.3,Math.cos(a*3)*.4,.13,l,.13,0,0,-a);k.scatter(ast.geo(),46,4,.8,1.6,k.vMat,60);
  const saeule=new Bake().als('fels');for(let i=0;i<9;i++){const a=i*2.4,q=Math.sqrt(i)*1.25,h=5+hash(i)*7;saeule.add(G.cyl8,i%2?'#4a3a3c':'#5c484a',Math.cos(a)*q,h/2-1,Math.sin(a)*q,1.15,h,1.15)}k.scatter(saeule.geo(),34,6,.7,1.7,k.fMat,90);
  if(!own)return k.fertig();
  // Käsesee im Krater, glüht und wirft Blasen
  const see=new THREE.Mesh(new THREE.CircleGeometry(60,48).rotateX(-Math.PI/2),new THREE.MeshBasicMaterial({color:'#ffae24'}));see.position.y=SEE;sc.add(see);
  const haut=new Bake();for(let i=0;i<26;i++){const a=i*2.4,q=Math.sqrt(i/26)*31;haut.add(G.cyl,i%3?'#ffd35c':'#ff8a1f',Math.cos(a)*q,SEE+.05+i*.004,Math.sin(a)*q,3+hash(i)*5,.08,2+hash(i+9)*4,0,a)}const hm=k.leucht(haut);k.tick((dt,t)=>{hm.rotation.y=t*.05});
  const bl=[];for(let i=0;i<14;i++){const m=new THREE.Mesh(G.half,new THREE.MeshBasicMaterial({color:i%2?'#ffc548':'#ff9a1f'}));m.position.set(Math.cos(i*2.4)*Math.sqrt(i/14)*38,SEE,Math.sin(i*2.4)*Math.sqrt(i/14)*38);sc.add(m);bl.push(m)}k.tick((dt,t)=>bl.forEach((m,i)=>{const p=(t*.45+i*.37)%1,s=p<.8?p*4.5:0;m.scale.set(s,s*.9,s)}));
  // Kraterrand aus Zacken
  {const b=new Bake();for(let i=0;i<44;i++){const a=i/44*6.283,r=KRATER+4+hash(i)*5,x=Math.cos(a)*r,z=Math.sin(a)*r;if(k.weg3(x,z,38,70)<6)continue;b.add(G.lo,i%2?'#5c3a34':'#452d2c',x,RAND+2+hash(i+3)*3,z,6,7+hash(i+7)*7,5,hash(i),a)}k.add(b,k.fMat)}
  k.ruecken(.28,.38,['#5c3a34','#452d2c','#6b463c'],{deckel:'#8a4a34'});
  // Käsefäden hängen in die Käseröhre, Neigung der Bahn innen
  k.rohr(.69,.79,{r:19.5,m:4,seg:20,rau:2.4,farbe:(i,q,a)=>['#d8871c','#f0a52c','#e89422','#c97a16'][(i*3+q*5)%4],art:'haut'});
  for(const q of[.69,.79]){const f=k.fest(k.u(q)),b=new Bake().als('haut');for(let i=0;i<22;i++){const a=i/22*6.283,p=k.P(f,Math.cos(a)*20.5,Math.sin(a)*20.5);if(Math.sin(a)<-.75)continue;b.add(G.lo,i%2?'#ffb52e':'#f2a02a',p.x,p.y,p.z,4.4,4.4,4.4,i,i*2);if(Math.sin(a)>.25&&i%2)b.add(G.cone,'#ffc548',p.x,p.y-4.5,p.z,1.1,7,1.1,Math.PI)}k.add(b)}
  {const b=new Bake();for(let i=0;i<34;i++){const f=k.fest(k.u(.695+i/34*.09)),a=1.57+Math.sin(i*2.1)*1.1,p=k.P(f,Math.cos(a)*18.6,Math.sin(a)*18.6),l=2+hash(i)*3;b.add(G.cone,i%2?'#ffd35c':'#ffbd3c',p.x,p.y-l/2,p.z,.5,l,.5,Math.PI)}k.leucht(b)}
  k.drinnen(k.abschnitt(.69,.79),{sonne:.12,licht:2.7,oben:'#ffd9a0',unten:'#ff9a3c',nebel:'#a85a1c'});
  // Abkürzung über zähen Käse
  k.nebenweg({art:'haut',belag:(i,x)=>x===0||x===7?'#c8791c':['#ffb52e','#ffc548','#f7a424'][(i*5+x*3)%3],pfosten:(b,p,i,e)=>b.als('fels').add(G.lo,i%4?'#4a3a3c':'#5c484a',p.x,p.y+.3,p.z,1.1,1+hash(i+e)*.8,1.1,i,i*2),schild:['#3a2624','#4a2f2a','#ffb52e']});
  k.kristalle();
  // Seilbahnkabinen für die Aussicht
  {const A=V(-250,40,-60),B=V(-46,92,-40),b=new Bake().als('metall');k.stab(b,G.cyl8,'#22252b',A,B,.14);for(const p of[A])b.add(G.cyl,'#6f7a88',p.x,p.y-22,p.z,1.2,46,1.2);k.add(b);const g=new Bake().als('metall').add(G.cyl8,'#22252b',0,1.6,0,.12,3,.12).als('lack').add(G.rb,'#d93829',0,-1.4,0,3.4,3.2,2.6).als('glas').add(G.box,'#ffe9a8',0,-1,0,3.5,1.2,2.2);for(const o of[0,.5]){const m=k.add(g);k.tick((dt,t)=>{const p=(t*.02+o)%1;m.position.lerpVectors(A,B,p<.5?p*2:2-p*2);m.position.y-=3})}}
  // Rauch und Ausbruch
  let aus=0;k.tick((dt,t)=>{const r=race();if(!r||!(dt>0))return;const P=r.parts,w=t%14<2.6;if(Math.random()<dt*7)P.emit(rnd(26,-26),RAND+4,rnd(26,-26),rnd(3,-1),rnd(11,6),rnd(2,-2),5,rnd(13,7),Math.random()<.5?'#5a4648':'#7a4a3a',-1);
   if(w){if(!aus){aus=1;if(cam.position.length()<330){fx('jump',.7);r.shake=Math.max(r.shake,.6)}}for(let i=0;i<dt*210;i++){const a=rnd(6.28),v=rnd(16,3);P.emit(rnd(8,-8),SEE+4,rnd(8,-8),Math.cos(a)*v,rnd(62,36),Math.sin(a)*v,rnd(4.6,3),rnd(4.2,1.8),['#ffb52e','#ffd35c','#ff7a1c'][i%3],22)}}else aus=0});
  return k.fertig()}};
