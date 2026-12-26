/* Cappuccino Crash: Rennen auf der Kaffeebar. Bohnen rollen, Gipfeli wandern, und Barista Rüebli
   lässt aus der Riesenmaschine frischen Kaffee laufen */
import{hash}from'./kit.js?v=3';
import{Deko}from'./deko.js?v=1';
const B1='#4a2814',B2='#6e3f20',B3='#9a6236',CR='#f4e2c0',WE='#fffaf0',GR='#1f6a58',RO='#c83c34',GO='#e0a83c',AN='#201610',SI='#c4c8cc',GI='#d8923c';
const RX=-130,RZ=-100;
export default{id:'kaffi',name:'Cappuccino Crash',band:'#6e3f20',
 pts:[[190,8,-140,12,0,0],[190,8,-90,12,0,0],[190,8,-40,12,0,0],[190,8,10,12,0,0],[190,8,60,12,0,0],[190,8,110,12,14,0],[182,9.3,140,12,14,0],[160,10.7,162,12,14,0],[130,12,170,12,14,0],[85,15,170,12,0,0],[40,18,170,12,14,0],[11,20,162.2,12,14,0],[-10.2,22,141,12,14,0],[-18,24,112,12,14,0],[-18,28,52,12,-14,0],[-25.8,30,23,12,-14,0],[-47,32,1.8,12,-14,0],[-76,34,-6,12,-14,0],[-146,40,-6,12,-14,0],[-175,41.3,1.8,12,-14,0],[-196.2,42.7,23,12,-14,0],[-204,44,52,12,-14,0],[-204,45,97,12,0,0],[-204,46,142,12,14,0],[-212,46.3,172,12,14,0],[-234,46.7,194,12,14,0],[-264,47,202,12,14,0],[-334,47,202,12,14,0],[-364,46.7,194,12,14,0],[-386,46.3,172,12,14,0],[-394,46,142,12,14,0],[-394,39.6,87.6,12,0,0],[-394,33.2,33.2,12,0,0],[-394,26.8,-21.2,12,0,0],[-394,20.4,-75.6,12,0,0],[-394,14,-130,12,14,0],[-384.6,12.7,-165,12,14,0],[-359,11.3,-190.6,12,14,0],[-324,10,-200,12,14,0],[-267.3,9.8,-200,12,0,0],[-210.5,9.5,-200,12,0,0],[-153.8,9.3,-200,12,0,0],[-97,9,-200,12,0,0],[-40.2,8.8,-200,12,0,0],[16.5,8.5,-200,12,0,0],[73.3,8.3,-200,12,0,0],[130,8,-200,12,14,0],[160,8,-192,12,14,0],[182,8,-170,12,6,0]],
 obj:[['i',.026,0],['b',.042,0],['s',.066,-4],['s',.066,4],['c',.09,0],['b',.108,0],['c',.18,5],['b',.195,5],['i',.222,0],['w',.262,0],['c',.332,-5],['b',.346,-5],['h',.42,1],['c',.442,5],['a',.5,0],['b',.515,0],['i',.54,0],['d',.5825,0],['b',.5907,0],['f',.599,0,76],['c',.735,5],['b',.75,5],['i',.775,0],['v',.805,0,32,1],['r',.83,3],['q',.855,-3],['b',.88,3],['s',.905,-3],['k',.92,3],['c',.94,-3]],
 abk:{a:[-394,-78],b:[-225,-200],sg:1,w:5.5,br:.68},eng:[],
 thema:{n:'Kaffi',top:'#c88a50',bot:'#ffe4b8',fog:'#e8c090',ground:'#a8703c',ground2:'#96602f',sh:'#d8b078',road:'#5a3420',line:CR,kerb:[CR,RO],wall:[CR,GR],sun:'#fff0d4',si:2.4,ai:1.4,am:'#ffe8c8',ag:'#8a5a34',unten:'#5a3420',schein:.35,leucht:[1.1,.45]},
 strasse:'matt',rand:'holz',bodenart:'holz',nebel:[260,980],berge:false,pfeilfarbe:0xe0a83c,damm:7,
 zone:q=>q>.24&&q<.55?{road:'#c09a68',sh:'#7a4a28',line:B1,kerb:[B1,WE],wall:[RO,WE]}:q>.56&&q<.76?{road:'#28665a',sh:'#d8b078',line:CR,kerb:[GO,WE],wall:[GO,GR]}:null,
 luft:{f:['#fff4e0','#e8d0b0',B3],n:80,v:.3,g:-.3},falle:[B1,B3,CR],teller:[WE,RO,GO],fontaene:[B2,B3,CR],staub:[CR,B3,WE],
 boden:()=>4,
 grund(x,y,z,c){c.set(Math.floor(x/18)%2?'#a8703c':'#945c2c');return'holz'},
 frei:(x,z)=>Math.hypot(x-RX,z-RZ)>60,
 // Tamper stampft
 oben:(b,G)=>{b.als('metall').add(G.cyl,SI,0,1,0,3,2,3).add(G.cyl,'#9a9ea4',0,2.4,0,2.6,1,2.6).als('holz').add(G.cyl,B2,0,4.6,0,1.1,4,1.1).add(G.sph,B2,0,7.2,0,1.9,1.7,1.9).als('lack');for(const s of[-1,1])b.add(G.sph,WE,s*.7,7.4,1.6,.5,.65,.3).add(G.sph,AN,s*.65,7.3,1.85,.24,.34,.12);return b},
 // Kaffeebohne rollt
 roll:(b,G)=>{b.als('lack').add(G.fein,B1,0,0,0,2.1,2.1,2.1).add(G.tor,B3,0,0,0,1.86,1.86,1.5,0,1.5708).add(G.sph,B2,1.4,.8,1,.7,.7,.7);return['roll',2.1]},
 // Gipfeli spaziert
 quer:(b,G)=>{b.als('stoff');for(let i=-3;i<=3;i++)b.add(G.sph,i%2?GI:'#c07a28',-Math.abs(i)*.45,3.2-Math.abs(i)*.34,i*1.15,1.7-Math.abs(i)*.24,2-Math.abs(i)*.3,1);b.als('lack');for(const s of[-1,1])b.add(G.sph,WE,1.5,4,s*.8,.4,.75,.6).add(G.sph,AN,1.8,3.9,s*.76,.2,.4,.3).add(G.cyl8,B1,0,.9,s*1,.24,1.8,.24).add(G.sph,RO,.4,.3,s*1,.9,.45,.6);b.add(G.sph,AN,1.65,2.7,0,.25,.45,.7);return['auto',.5,9,.2]},
 // Kaffeelöffel schwingt
 pendel:{bogen(b,G,w,H){for(const s of[-1,1]){b.als('lack').add(G.cone,WE,s*(w+3),H/2,0,4.6,H+10,4.6,0).als('metall').add(G.cyl,GO,s*(w+3),H*.4,0,3.4,1.6,3.4);b.add(G.sph,GO,s*(w+3),H+4,0,2.4,2.4,2.4)}b.als('metall').add(G.cyl,SI,0,H+2,0,.9,w*2+4,.9,0,0,1.5708)},arm(a,G,L){a.als('metall').add(G.rb,SI,0,-L/2+3,0,1.3,L-6,.7).add(G.sph,SI,0,-L+2.4,0,3.4,4.4,1.1).add(G.sph,B2,0,-L+2.6,.7,2.6,3.4,.7).add(G.sph,GO,0,-4,0,1.6,1.6,1)}},
 bau(k){const{V,G,Bake,sc,THREE,height,rnd,own}=k,b=new Bake(),e=new Bake(),d=Deko(k,[[RX,RZ,58]]),{neu,auge,skal}=d;
  k.kristalle();
  // Tassen
  for(const[c,c2]of[[WE,RO],[GR,WE],[RO,CR]]){const m=new Bake().als('lack').add(G.cyl,c,0,.4,0,6.6,.8,6.6).add(G.tor,c2,0,.8,0,6,6,1.4,1.5708).add(G.cone,c,0,1.2,0,5,13,5,Math.PI).add(G.cyl,c,0,4.6,0,4.2,6.2,4.2).add(G.tor,c,0,7.8,0,4,4,1.4,1.5708).add(G.tor,c,4.9,4.6,0,2,2,2.4).als('schnee').add(G.cyl,B2,0,7.6,0,3.8,.5,3.8).add(G.sph,CR,-.9,7.9,.3,1.5,.25,1.4).add(G.sph,CR,.9,7.9,.3,1.5,.25,1.4).add(G.cone,CR,0,7.95,1.9,1.9,2.4,.24,1.5708);auge(m,4.8,4.2,1.1);m.add(G.sph,AN,0,3.2,4.2,.8,.5,.3);neu(m,6.8)}
  // Zucker, Gipfeli, Bohnenhaufen, Pappbecher, Kaffeesack, Muffin, Mühle
  {const m=new Bake().als('schnee');for(const[x,y,z,r]of[[0,2.2,0,.2],[4.4,2.2,1.6,.7],[1.8,6.2,.8,1.1]])m.add(G.rb,'#f8f2e8',x,y,z,4,4,4,0,r);neu(m,5.2)}
  {const m=new Bake().als('stoff');for(let i=-4;i<=4;i++)m.add(G.sph,i%2?GI:'#b87024',i*1.5,3-Math.abs(i)*.3,-Math.abs(i)*Math.abs(i)*.24,1.4,3-Math.abs(i)*.42,2.8-Math.abs(i)*.4);neu(auge(m,3.6,2.6,.9),6.2)}
  {const m=new Bake().als('lack');for(let i=0;i<13;i++){const a=i*2.4,r=i<9?Math.sqrt(i)*1.7:1.3,y=i<9?1.1:3;m.add(G.sph,i%3?B1:B2,Math.cos(a)*r,y,Math.sin(a)*r,1.3,1,1.8,0,i).add(G.box,'#201008',Math.cos(a)*r,y+.92,Math.sin(a)*r,.24,.2,2.4,0,i)}neu(m,5)}
  {const m=new Bake().als('stoff').add(G.cone,WE,0,2,0,4,26,4,Math.PI).add(G.cyl,WE,0,5,0,3.2,10,3.2).add(G.cyl,B3,0,5.4,0,3.4,4.4,3.4).als('lack').add(G.cyl,AN,0,10.6,0,3.5,1.2,3.5).add(G.cyl,AN,0,11.6,0,2.9,1.2,2.9).add(G.cone,'#ff8a1a',0,5.4,3.3,.9,2.6,.4,Math.PI).add(G.cone6,'#3aa84a',0,7.2,3.3,.6,1,.3);neu(m,4)}
  {const m=new Bake().als('stoff').add(G.sph,'#b89058',0,4,0,4.6,5,3.8).add(G.cyl,'#b89058',0,8.6,0,2.4,2,2.2).add(G.tor,RO,0,8.4,0,2.3,2.3,2,1.5708).add(G.cone,'#c8a068',0,10.4,0,3.2,2.4,3,Math.PI).als('lack').add(G.sph,B1,0,4.4,3.5,1.6,2.1,.5).add(G.box,'#b89058',0,4.4,4,.3,3,.2);neu(m,4.8)}
  {const m=new Bake().als('holz').add(G.rb,B2,0,3,0,7,6,7).add(G.rb,B3,0,2.4,3.4,4,2.4,.8).als('metall').add(G.sph,GO,0,2.4,4,.5,.5,.5).add(G.half,GO,0,6,0,3.4,3.4,3.4).add(G.cyl8,SI,0,9.8,0,.4,2,.4).add(G.rb,SI,2,10.6,0,5,.6,.8).als('holz').add(G.sph,B1,4.4,11.6,0,.9,1.1,.9);neu(m,5)}
  {const m=new Bake().als('holz').add(G.cyl,B3,0,6,0,.8,12,.8).add(G.cyl,B2,0,.5,0,3.4,1,3.4).add(G.rb,B1,0,9.4,.6,9.6,6.4,.8).als('lack').add(G.rb,'#28302c',0,9.4,1,8.6,5.4,.3).add(G.cyl,CR,-.6,9,1.2,1.7,.3,1.7,1.5708).add(G.tor,CR,1.5,9,1.2,.7,.7,.8).add(G.cap,CR,-1.2,11.6,1.2,.15,.4,.1).add(G.cap,CR,0,11.6,1.2,.15,.4,.1);neu(m,4.6)}
  d.stelle([0,3,1,4,5,2,6,9,0,8,7,1,4,3],[0,5,3,4,2,6,1,5,8,3,7,0],{cx:-100,cz:0,w:760,d:620,n:150,m:460,luecke:[[.59,.655]]});
  if(!own)return k.fertig();
  // Holztisch mit Kaffeeringen
  d.teppich(-100,0,840,700,6,(x)=>{for(let i=0;i<8;i++){x.fillStyle=['#b27a44','#a26c38','#b98249','#a87040'][i%4];x.fillRect(i*64,0,63,512);x.strokeStyle='rgba(90,50,20,.22)';for(let j=0;j<5;j++){x.beginPath();x.moveTo(i*64+8+j*11,0);x.bezierCurveTo(i*64+4+j*13,170,i*64+14+j*9,340,i*64+8+j*11,512);x.stroke()}}x.strokeStyle='rgba(70,34,14,.45)';x.lineWidth=9;x.beginPath();x.arc(150,190,58,0,5.6);x.stroke();x.lineWidth=5;x.beginPath();x.arc(370,390,46,1,7);x.stroke()});
  // Fensterfront des Kaffeehauses rundum
  {const T=k,g=new Bake();for(let i=0;i<22;i++){const a=i*.2856,x=-100+Math.cos(a)*470,z=Math.sin(a)*430,r=Math.atan2(-Math.cos(a),-Math.sin(a)),m=new Bake();m.als('holz').add(G.rb,B1,0,20,0,136,60,10).add(G.rb,B2,0,20,5,60,40,4).add(G.rb,B1,-66,120,0,14,160,12).add(G.rb,B1,0,206,0,140,16,14).als('stoff').add(G.cyl,i%2?RO:GR,0,196,18,20,128,20,0,0,1.5708);for(let j=-3;j<=3;j++)m.add(G.sph,j%2?WE:i%2?RO:GR,j*20,180,26,10,14,10);const o=k.add(m,undefined,false);o.position.set(x,0,z);o.rotation.y=r}}
  // Riesenmaschine mit Barista
  {const y=height(RX,RZ),m=new Bake();m.als('metall').add(G.rb,SI,0,3,0,72,6,44).als('lack').add(G.rb,RO,0,37,-8,70,34,26).add(G.rb,CR,0,37,5.4,60,16,1.6).als('metall').add(G.rb,SI,0,56,-2,74,5,40).add(G.rb,GO,0,19.6,-6,71,2,28).add(G.rb,'#383c40',0,6.6,4,62,1,32);
   for(const s of[-1,1]){m.als('metall').add(G.cyl,SI,s*19,20,10,6,6,6).add(G.cyl,GO,s*19,16.4,10,6.6,2,6.6).add(G.cyl8,SI,s*22,13.6,10,.8,4,.8).add(G.cyl8,SI,s*16,13.6,10,.8,4,.8).als('holz').add(G.cap,B1,s*19,17,20,1.8,3.4,1.8,1.5708).als('lack').add(G.cone,WE,s*19,9,10,7,14,7,Math.PI).add(G.cyl,WE,s*19,9.6,10,5.8,5,5.8).als('schnee').add(G.cyl,B2,s*19,12.2,10,5.4,.6,5.4).als('stoff').add(G.cyl8,B2,s*22,12,10,.5,7,.5).add(G.cyl8,B2,s*16,12,10,.5,7,.5).als('lack').add(G.cyl,WE,s*13,37,6.6,5,1,5,1.5708).add(G.rb,RO,s*13+1,38,7.4,.8,4,.5,0,0,.6);for(let i=0;i<3;i++)m.add(G.cone,[WE,GR,CR][i],s*(14+i*8.4),62,8,3.6,8,3.6,Math.PI)}
   const w=skal(m,0,57,-6,1.05);d.ruebli(w,{kraut:0});w.als('stoff').add(G.half,B1,0,38,0,11.6,8,11).add(G.rb,B1,0,38,10,16,1.4,10,.1).add(G.rb,GR,0,15,8,15,15,3).add(G.sph,CR,0,16,9.6,3.4,3.4,.6);w.als('lack');for(const s of[-1,1])w.add(G.cap,'#ff8a1a',s*13,20,3,2,4.6,2,-.4,0,s*.9).add(G.sph,WE,s*17.6,23,6,2.8,2.8,2.8).add(G.sph,B1,s*3.4,27.6,10.4,3.4,1.1,.9,0,0,s*.3);w.add(G.cone,WE,18,30,7,4.4,9,4.4,Math.PI).als('schnee').add(G.sph,CR,18,34,7,4,2,4);
   d.held(RX,y,RZ,m,(g,t)=>{g.scale.set(1,1+Math.sin(t*4)*.008,1)});k.spritz(V(RX,y+62,RZ),320,26,P=>{const s=rnd(1,0)>.5?1:-1;P.emit(RX+(Math.random()-.5)*60,y+58,RZ+(Math.random()-.5)*30,rnd(2,0)*s,rnd(12,6),rnd(2,0),2.4,rnd(1.8,.8),WE,-1)})}
  // Dampfende Lampions und Tore aus Löffel und Bohnen
  d.tore([.012,.21,.4,.56,.76],(m,w)=>{m.als('metall');for(const s of[-1,1]){m.add(G.rb,SI,s*w,12,0,2,34,1.2).add(G.sph,SI,s*w,31,0,4.4,6,1.6).add(G.sph,B2,s*w,31,1,3.4,4.8,1).als('stoff').add(G.sph,CR,s*w,-3,0,5,4,5).als('metall')}m.als('holz').add(G.rb,B1,0,24,0,w*2,5.4,2).als('lack').add(G.rb,CR,0,24,1,w*1.5,4,.6);for(let i=-3;i<=3;i++)m.add(G.sph,B2,i*w*.2,24,1.6,1.1,1.7,.7,0,0,.4).add(G.box,AN,i*w*.2,24,2.3,.2,2.4,.2,0,0,.4);for(let i=-4;i<=4;i++)m.als('leucht').add(G.sph,'#ffd890',i*w*.2,20.4,0,.8,1.1,.8)});
  k.add(b);if(!e.leer)k.leucht(e);
  k.nebenweg({art:'holz',belag:(i,x)=>(i+x)%2?CR:B3,pfosten:(b,p,i)=>b.als('lack').add(G.cone,i%4?WE:RO,p.x,p.y+1,p.z,1,2.4,1,Math.PI).add(G.cyl,B2,p.x,p.y+1.9,p.z,.7,.2,.7),schild:[B1,CR,RO]});
  return k.fertig()}};
