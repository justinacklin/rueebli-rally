/* Marroni Wipfel: ein Kastanienbaum, so gross wie ein Berg. Vom Marronimarkt windet sich eine Holzgalerie um den Stamm hinauf ins
   Laternendorf in der Krone, dann quer durch den hohlen Stamm, durch den Marroniofen und mit dessen Dampf hinunter ins Pilztal */
import{hash,rausch}from'./kit.js?v=5';
const HO='#8a5a34',H2='#5f3c24',H3='#a87444',RI=['#6e4a32','#7d563a','#5f3f2b','#886042'],MA='#7a2f1a',M2='#9a4426',CR='#f4e2bd',GO='#f2b02c',OR='#e8741e',RO='#c23a22',WE='#fff6e6',AN='#241a18',GR='#8fa83a',EI='#3a3a42',ST='#8d857c';
const LAUB=[GO,OR,RO,'#d8922a'];
const stamm=(y,a)=>41+19*Math.exp(-Math.max(0,y)/8)*(1+.18*Math.sin(a*5))+1.3*Math.sin(a*11+y*.05)+.8*Math.sin(a*23-y*.09)+(y>84?(y-84)*.35:0);
// Der Bach unter der gedeckten Holzbrücke, 1 in der Mitte, 0 am Ufer
const bach=(x,z)=>{const e=Math.max(0,x<-320?-320-x:x>-60?x+60:0),d=Math.hypot(e,z+200+Math.sin(x*.03)*7),q=Math.max(0,Math.min(1,(34-d)/20));return q*q*(3-2*q)};
export default{id:'marroni',name:'Marroni Wipfel',lied:'gotthard',band:OR,
 pts:[[-200,8,-80,12,0,0],[-100,8,-80,12,0,0],[-50,8,-80,12,0,0],[0,8,-80,12,16,0],[40,10.3,-69.3,12,16,0],[69.3,12.5,-40,12,16,0],[80,14.8,0,12,16,0],[69.3,17.1,40,12,16,0],[40,19.3,69.3,12,16,0],[0,21.6,80,12,16,0],[-40,23.9,69.3,12,16,0],[-69.3,26.1,40,12,16,0],[-80,28.4,0,12,16,0],[-69.3,30.7,-40,12,16,0],[-40,32.9,-69.3,12,16,0],[0,35.2,-80,12,16,0],[40,37.5,-69.3,12,16,0],[69.3,39.7,-40,12,16,0],[80,42,0,12,16,0],[80,45,60,12,-12,0],[88,46,90,12,-12,0],[110,47,112,12,-12,0],[140,48,120,12,-12,0],[210,51,120,12,-14,0],[240,51.8,112,12,-14,0],[262,52.7,90,12,-14,0],[270,53.5,60,12,-14,0],[262,54.3,30,12,-14,0],[240,55.2,8,12,-14,0],[210,56,0,12,-14,0],[155,56.2,0,12,0,0],[45,56.5,0,12,0,0],[-65,56.8,0,12,0,0],[-173.3,46.7,0,12,0,0],[-226.7,36.3,0,12,0,0],[-280,26,0,12,14,0],[-315,23.3,-9.4,12,14,0],[-340.6,20.7,-35,12,14,0],[-350,18,-70,12,14,0],[-350,16,-130,12,-14,0],[-358,15.3,-160,12,-14,0],[-380,14.7,-182,12,-14,0],[-410,14,-190,12,-14,0],[-470,12,-190,12,14,0],[-502.5,11.5,-198.7,12,14,0],[-526.3,11,-222.5,12,14,0],[-535,10.5,-255,12,14,0],[-526.3,10,-287.5,12,14,0],[-502.5,9.5,-311.3,12,14,0],[-470,9,-320,12,14,0],[-370,8.3,-320,12,0,0],[-320,8,-320,12,14,0],[-290,8,-312,12,14,0],[-268,8,-290,12,14,0],[-260,8,-260,12,14,0],[-260,8,-200,12,0,0],[-260,8,-140,12,-10,0],[-252,8,-110,12,-10,0],[-230,8,-88,12,-4,0]],
 obj:[['i',.03,0],['c',.048,-4],['b',.062,4],['c',.1,4],['w',.128,0],['b',.152,-3],['a',.187,0],['c',.21,-4],['r',.235,4],['k',.258,-4],['h',.28,-1],['i',.315,0],['c',.335,-4],['t',.371,1],['b',.4,-3],['c',.42,4],['k',.437,-4],['d',.458,0],['c',.478,-3],['c',.515,3],['b',.535,-3],['f',.5627,0,96],['c',.628,-4],['x',.67,1,46],['i',.7,0],['h',.714,1],['c',.742,4],['w',.765,0],['b',.79,4],['c',.808,4],['v',.836,0,44,-1],['d',.874,0],['c',.89,4],['k',.908,4],['s',.858,-4],['s',.866,3],['b',.935,-3],['c',.962,-3]],
 lawine:['#e8741e','Laublawine!','laub'],
 abk:{a:[-440,-190],b:[-425,-320],sg:1,w:5.5,br:.44},eng:[[.32,.275],[.943,.026]],flugw:[[.59,.024,15]],
 thema:{n:'Herbstwald',top:'#4a8fc8',bot:'#ffe2b4',fog:'#f0cf9c',ground:'#a8962f',ground2:'#c98a30',sh:'#b8862e',road:'#6a5a50',line:'#ffe6b0',kerb:[RO,WE],wall:[HO,GO],sun:'#ffdca0',si:2.7,ai:1.6,am:'#ffeeda',ag:'#a87a4a',unten:'#5f3c24'},
 strasse:'asphalt',rand:'gras',bodenart:'gras',fein:170,nebel:[230,900],berge:'#8a7a70',gipfel:'#fff4e6',pfeilfarbe:0x6e4a32,damm:7,gras:1,
 pfeiler:c=>c.x<-130,
 zone:q=>q>.075&&q<.3?{road:'#7a5234',line:'#ffd98a',sh:H3,kerb:[GO,H2],wall:[H2,H3],strasse:'holz',rand:'holz'}:q>=.3&&q<.6?{road:'#6b4a36',line:'#ffe6b0',sh:'#8a6238',kerb:[OR,WE],wall:[H2,OR],strasse:'holz',rand:'holz'}:null,
 luft:{f:LAUB,n:150,v:-1.4,g:.32},falle:[RO,GO,GR],teller:[RO,WE,GO],fontaene:[WE,GO,OR],staub:LAUB,
 wasser:[0x3f8fa8,-1.2],
 boden:(x,z,dd)=>-13*bach(x,z)+4+(rausch(x*.013,z*.013)-.45)*8*Math.min(1,Math.max(0,(Math.hypot(x,z)-90)/90))+Math.min(70,dd*.16),
 grund(x,y,z,c,rand){if(bach(x,z)>.1){c.set('#b98a55');return'sand'}const s=rausch(x*.035+9,z*.035);if(s>.52||Math.hypot(x,z)<150&&s>.36){c.offsetHSL(-.035*rand()-.02,.08,-.03+rand()*.03);return'laub'}return'gras'},
 frei:(x,z)=>Math.hypot(x,z)>112&&bach(x,z)<.02,
 // Marroni mit hellem Fleck, noch halb in der Schale
 oben:(b,G)=>{b.als('lack').add(G.fein,MA,0,3,0,2.5,2.7,2.3).add(G.sph,CR,0,5,0,1.4,.8,1.3);b.als('laub');for(let i=0;i<9;i++){const a=i*.698;b.add(G.cone6,GR,Math.cos(a)*2.2,1.2,Math.sin(a)*2.2,.4,2,.4,Math.sin(a)*1.1,0,-Math.cos(a)*1.1)}return b.add(G.half,GR,0,1.9,0,2.8,-1.7,2.7)},
 // Stachelige Kastanienschale, durch einen Spalt glänzt die Frucht
 roll:(b,G)=>{b.als('laub').add(G.sph,'#9db23c',0,0,0,1.75,1.75,1.75).als('lack').add(G.tor,MA,0,0,0,1.72,1.72,1.3).als('laub');for(let i=0;i<46;i++){const y=1-(i+.5)/23,r=Math.sqrt(1-y*y),a=i*2.4,x=Math.cos(a)*r,z=Math.sin(a)*r;b.add(G.cone6,i%3?'#b8c84a':'#7f9430',x*1.9,y*1.9,z*1.9,.2,.9,.2,Math.acos(y)*Math.sin(a),0,-Math.acos(y)*Math.cos(a))}return['roll',2.05]},
 // Riesiger Laubigel: trägt den halben Herbst auf den Stacheln und spaziert gemächlich über die Strasse
 querr:1.55,
 quer:(b,G)=>{b.als('fell').add(G.fein,'#c99a68',.4,2.1,0,3.6,2,2.3).add(G.sph,'#d9b080',3.7,1.9,0,1.7,1.3,1.4).add(G.sph,'#5a4030',-.5,2.7,0,3.4,2.6,2.6);b.als('holz');for(let i=0;i<90;i++){const y=1-(i+.5)/70,r=Math.sqrt(Math.max(0,1-y*y)),a=i*2.4,x=Math.cos(a)*r,z=Math.sin(a)*r;if(y<-.25||x>.72)continue;b.add(G.cone6,i%4?'#6e4a32':'#a87a4c',-.5+x*3.5,2.7+y*2.8,z*2.7,.24,1.5,.24,Math.acos(y)*Math.sin(a),0,-Math.acos(y)*Math.cos(a))}
  b.als('laub');for(let i=0;i<13;i++){const a=i*2.4,r=.3+(i%4)*.5;b.add(G.lo,LAUB[i%4],-.7+Math.cos(a)*r*1.4,5.6-r*.5,Math.sin(a)*r,.9,.25,.7,.3,a,.2)}b.als('lack').add(G.sph,AN,5.3,2.1,0,.5,.46,.5);for(const q of[-1,1])b.add(G.sph,WE,4.3,2.8,q*.75,.42,.5,.35).add(G.sph,AN,4.6,2.8,q*.8,.22,.3,.2);b.als('fell');for(const q of[-1,1]){b.add(G.sph,'#c99a68',2.9,3.2,q*1.2,.5,.7,.35);for(const x of[-1.8,2.2])b.add(G.sph,'#a87a4c',x,.45,q*1.5,.8,.5,.6)}return['auto',0,9,.22]},
 // Riesige Laterne an einem Holzbogen
 pendel:{bogen(b,G,w,H){b.als('holz');for(const s of[-1,1])b.add(G.cyl8,H2,s*(w+2),H/2,0,1,H+4,1).add(G.box,H3,s*(w-1),H-2,0,6,.8,.8,0,0,s*-.7);b.add(G.cyl8,H2,0,H+1.2,0,.9,w*2+8,.9,0,0,1.5708).als('laub');for(let i=0;i<11;i++)b.add(G.lo,LAUB[i%4],-w+i*w/5,H+2.1+(i%2)*.5,0,1.5,1,1.4)},
  arm(a,G,L){a.als('metall').add(G.cyl8,EI,0,-L/2+2.4,0,.15,L-5,.15).add(G.cone6,RO,0,-L+5.6,0,3,1.7,3).add(G.cyl8,EI,0,-L+.5,0,2.4,.6,2.4).als(null).add(G.cyl8,'#ffd070',0,-L+2.8,0,1.9,4,1.9).als('metall');for(let i=0;i<4;i++)a.add(G.box,EI,Math.cos(i*1.57+.78)*2,-L+2.8,Math.sin(i*1.57+.78)*2,.3,4.2,.3)}},
 bau(k){const{V,G,Bake,tr,sc,THREE,height,rnd,cam,own,race}=k,b=new Bake(),l=new Bake();
  // Herbstbäume, Laubhaufen im Wald
  LAUB.forEach((c,i)=>k.scatter(new Bake().als('holz').add(G.cyl8,RI[i],0,2.4,0,.6,5,.6).als('laub').add(G.krone,c,0,7,0,3.6,3.4,3.6).add(G.krone,LAUB[(i+1)%4],1.4,9.2,.6,2.3,2.1,2.3),own?95:24,7,.9,2,undefined,150));
  k.scatter(new Bake().als('laub').add(G.half,OR,0,0,0,3,1.7,3).add(G.lo,GO,1.2,.7,.8,1.3,.8,1.2).add(G.lo,RO,-1.1,.8,-.5,1.3,.8,1.4).add(G.lo,'#d8922a',.1,1.5,0,1.2,.6,1.1),60,4,.7,1.5,undefined,60);
  k.kristalle();if(!own)return k.fertig();
  // Der Stamm mit dem Loch für die Strasse
  {const F=k.flaeche(),N=60,Y=[-4,0,4,8,13,19,26,33,40,44,48,52,56,60,64,68,72,76,80,86,94,104],P=(y,j)=>{const a=j/N*6.28318,r=stamm(y,a);return V(Math.cos(a)*r,y,Math.sin(a)*r)};
   for(let i=0;i<Y.length-1;i++)for(let j=0;j<N;j++){const y=(Y[i]+Y[i+1])/2,a=(j+.5)/N*6.28318,z=Math.sin(a)*stamm(y,a);if(Math.hypot(z,y-60.6)<17.6)continue;F.quad(P(Y[i],j),P(Y[i+1],j),P(Y[i+1],j+1),P(Y[i],j+1),RI[(j*7+(hash(j,i>>2)>.8?1:0))%4],'holz')}F.mesh(undefined,true,true)}
  // Finde Stellen der Strecke in Metern der Welt
  const bei=(x,z,y0,y1)=>{let m=1e9,u=0;for(let i=0;i<tr.n;i++){const c=tr.C[i];if(c.y<y0||c.y>y1)continue;const d=Math.hypot(c.x-x,c.z-z);if(d<m){m=d;u=i}}return u};
  const ein=bei(46,0,50,60),aus=bei(-46,0,50,60),n=tr.n,ofen=bei(-74,0,50,60);
  // Innen: Jahrringe, Lichterketten und Vorratsregale
  k.rohr(ein/n,aus/n,{r:17,m:4,seg:22,rau:.9,farbe:(i,j)=>[H3,HO,'#b98450','#96643a'][(i*2+j)%4],art:'holz'});
  for(const u of[ein,aus]){const f=k.fest(u,4);for(let i=0;i<26;i++){const a=i/26*6.283;if(Math.sin(a)<-.45)continue;const p=k.P(f,Math.cos(a)*18.6,Math.sin(a)*18.6);b.als('holz').add(G.lo,RI[i%4],p.x,p.y,p.z,3,3.2,3,i,i*2)}}
  for(let u=ein+5;u<aus-3;u+=6){const f=k.fest(u,4);for(let i=0;i<=10;i++){const a=.35+i*.244,p=k.P(f,Math.cos(a)*15.6,Math.sin(a)*15.6);l.add(G.kug,i%2?'#ffd070':'#ffb04a',p.x,p.y,p.z,.42,.5,.42)}}
  k.drinnen(k.abschnitt(ein/n,aus/n),{sonne:.2,licht:2.6,oben:'#ffe0b0',unten:'#c98a52',nebel:'#8a5a34'});
  // Holzstreben tragen die Galerie rund um den Stamm
  for(let u=k.u(.073);u<k.u(.305);u+=8){const f=k.fest(u,0),a=Math.atan2(f.c.z,f.c.x),R=Math.hypot(f.c.x,f.c.z),q=(r,y)=>V(Math.cos(a)*r,y,Math.sin(a)*r),y=f.c.y;if(R>90)continue;const n0=k.frameAt(u),ng=Math.min(.3,Math.abs(n0.B.y)/Math.max(.5,Math.hypot(n0.B.x,n0.B.z))),h=x=>y-2.9+(x-R)*ng;if(y<15)continue;b.als('holz');k.stab(b,G.cyl8,H2,q(40,h(40)),q(R+14,h(R+14)),.8);k.stab(b,G.cyl8,HO,q(40,y-25),q(R+4,h(R+4)-.6),.9)}
  // Geländer mit Laternen auf der Aussenseite
  for(let u=k.u(.08);u<k.u(.3);u+=12){const f=k.fest(u,0),p=k.P(f,-(f.w+f.sh+1.6),0);if(!k.frei(p.x,p.y+3,p.z,.3))continue;b.als('holz').add(G.cyl8,H2,p.x,p.y+2,p.z,.25,6,.25).als('metall').add(G.cone6,RO,p.x,p.y+6.2,p.z,.9,.7,.9);l.add(G.kug,'#ffd070',p.x,p.y+5.3,p.z,.55,.7,.55)}
  // Der Ast unter der Kronenstrasse, dick am Stamm und dünn an der Spitze
  {const a=bei(80,30,36,48),e=ein+4,F=k.flaeche(),N=70,S=14,R=[];for(let i=0;i<=N;i++){const q=i/N,f=k.fest(a+(e-a)*q,0),r=5+8*q,z=[];for(let j=0;j<=S;j++){const w=j/S*6.2832;z.push(k.P(f,Math.cos(w)*r*1.35,-r*.8-2-2.6*Math.max(0,1-q*7)+Math.sin(w)*r*.8))}R.push(z)}for(let i=0;i<N;i++)for(let j=0;j<S;j++)F.quad(R[i][j],R[i+1][j],R[i+1][j+1],R[i][j+1],RI[(j*3+Math.floor(i/4))%4],'holz');F.mesh(undefined,true,true);
   // Seitenäste vom Stamm zu den Kurven
   for(const[x,z]of[[140,116],[212,118],[262,60]]){const c=tr.C[bei(x,z,40,60)],A=V(30,30,z*.18),M=V(c.x*.55,31,c.z*.55),B=V(c.x,c.y-7,c.z);b.als('holz');let v=A;for(let i=1;i<=8;i++){const t=i/8,p=A.clone().multiplyScalar((1-t)**2).addScaledVector(M,2*t*(1-t)).addScaledVector(B,t*t);k.stab(b,G.cyl8,RI[i%4],v,p,6.3-t*2.6);b.add(G.kug,RI[i%4],p.x,p.y,p.z,6.2-t*2.6,6.2-t*2.6,6.2-t*2.6);v=p}}}
  // Krone: hohe Laubwolken, die nie bis zur Strasse hinunter reichen
  {const L=[[],[],[],[]];for(let i=0;i<150;i++){const r=Math.sqrt(hash(i,1))*205,a=i*2.39996,x=Math.cos(a)*r*1.05+40,z=Math.sin(a)*r*.85+20,g=17+hash(i,2)*13,y=112+48*Math.sqrt(Math.max(0,1-(r/215)**2))*(i%3?1:.35)+hash(i,3)*8;if(k.frei(x,y,z,g*1.1))L[i%4].push([x,y,z,[g*1.25,g*.72,g*1.25],i])}L.forEach((q,i)=>k.viele(new Bake().als('laub').add(G.krone,LAUB[i],0,0,0,1,1,1),q));
   // Äste hinauf in die Krone
   for(let i=0;i<9;i++){const a=i*.698+.3;k.stab(b.als('holz'),G.cyl8,RI[i%4],V(Math.cos(a)*34,88,Math.sin(a)*34),V(Math.cos(a)*120,122,Math.sin(a)*105),6)}
   // Laubbüschel gleich neben der Kronenstrasse
   const B=[[],[],[],[]];for(let i=0;i<46;i++){const f=k.fest(k.u(.31+.185*i/46),0),s=i%2?1:-1,p=k.P(f,s*(f.w+f.sh+9+hash(i,5)*7),-4-hash(i,6)*4),g=4+hash(i,7)*3;if(Math.hypot(p.x,p.z)>60&&k.frei(p.x,p.y,p.z,g+1))B[i%4].push([p.x,p.y,p.z,[g*1.3,g*.8,g*1.3],i])}B.forEach((q,i)=>k.viele(new Bake().als('laub').add(G.krone,LAUB[i],0,0,0,1,1,1),q))}
  // Laternendorf: Häuser aus Marronischalen auf Holztellern
  {let h=0;for(let i=0;i<20;i++){const q=.318+i*.0088,f=k.fest(k.u(q),0),s=i%2?1:-1,p=k.P(f,s*(f.w+f.sh+12.5),0);if(Math.hypot(p.x,p.z)<66||!k.frei(p.x,p.y+4,p.z,8.6))continue;const x=p.x,y=p.y,z=p.z,ri=k.P(f,0,0).sub(p).normalize(),t=(a,c,d)=>V(x+ri.x*a-ri.z*c,y+d,z+ri.z*a+ri.x*c),w=Math.atan2(ri.x,ri.z);
    b.als('holz').add(G.cyl,H3,x,y-.6,z,8,.9,8).add(G.cyl8,H2,x,y-7,z,1.4,13,1.4).als('lack').add(G.mit,h%2?MA:M2,x,y+4.2,z,5.2,5.6,5.2).add(G.mit,CR,x,y+1,z,4.9,2.2,4.9).als('laub').add(G.half,h%3?GR:'#b8a03a',x,y+6.6,z,6,4.6,6);for(let j=0;j<22;j++){const a=j*2.4,e=.25+(j/22)*1.1;b.add(G.cone6,GR,x+Math.cos(a)*Math.cos(e)*6,y+6.6+Math.sin(e)*4.6,z+Math.sin(a)*Math.cos(e)*6,.35,1.7,.35,Math.sin(a)*(1.57-e),0,-Math.cos(a)*(1.57-e))}
    const d=t(4.9,0,2),e1=t(4.7,2.6,4.4),e2=t(4.7,-2.6,4.4);b.als('holz').add(G.rb,H2,d.x,d.y,d.z,2.4,4,.8,0,w);for(const e of[e1,e2])l.add(G.sph,'#ffd070',e.x,e.y,e.z,1,1.1,1);h++}}
  // Marroniofen: gusseiserner Bogen mit Glut, sein Dampf trägt den Gleiter
  {const f=k.fest(ofen,0),m=new Bake(),g=new Bake();for(const s of[-1,1]){m.als('metall').add(G.rb,EI,s*20.5,8,0,8,20,22).add(G.rb,'#55555f',s*20.5,18.6,0,9,1.2,23).add(G.cyl,EI,s*20.5,27,0,2.4,17,2.4).add(G.cone,RO,s*20.5,37,0,4,3,4);for(let i=0;i<4;i++)g.add(G.rb,i%2?'#ff7a1c':'#ffb02c',s*16.35,4+i*3,0,.2,1.7,14)}
   m.add(G.rb,EI,0,20.4,0,48,4,22).als('lack');for(let i=0;i<34;i++)m.add(G.sph,i%3?MA:M2,-14+(i%9)*3.5,23.4+(i>17?1.6:0),-7+(i*5%4)*4.6,2,1.8,2);g.add(G.rb,'#ffb02c',0,18.2,0,30,.3,16);k.stell(k.add(m),f);k.stell(k.leucht(g),f);
   for(const s of[-1,1]){const p=k.P(f,s*20.5,39);k.spritz(p,320,9,P=>P.emit(p.x+rnd(1,-1),p.y,p.z+rnd(1,-1),rnd(-1,-5),rnd(9,5),rnd(2,-2),rnd(3,1.8),rnd(2.6,1.4),'#fff3e2',-1))}
   k.stab(b.als('holz'),G.cyl8,RI[0],V(-32,34,0),V(f.c.x-2,f.c.y-10,0),6);k.stab(b,G.cyl8,RI[1],V(-32,48,0),V(f.c.x-16,f.c.y-11,0),5)}
  // Marronimarkt am Start
  for(let i=0;i<10;i++){const s=i%2?1:-1,f=k.fest(k.u(.006+(i>>1)*.0125),0),p=k.P(f,s*(f.w+f.sh+7),0),c=LAUB[i%4],m=new Bake(),y=height(p.x,p.z);if(!k.frei(p.x,p.y+2,p.z,4.5))continue;m.als('holz').add(G.rb,HO,0,1.4,0,7,2.6,3.4);for(const x of[-3.2,3.2])for(const z of[-1.6,1.6])m.add(G.box,H2,x,3.4,z,.3,6.8,.3);m.als('stoff');for(let j=0;j<7;j++)m.add(G.box,j%2?WE:c,-3.6+j*1.2,6.8,.2,1.2,.25,5,.22);m.als('lack');for(let j=0;j<14;j++)m.add(G.kug,j%2?MA:M2,-2.7+(j%7)*.9,3,-.6+(j>6?1:0),.55,.5,.55);const o=k.add(m);o.position.set(p.x,Math.max(y,p.y-1),p.z);o.rotation.y=Math.atan2(-s*f.B.x,-s*f.B.z)}
  // Pilztal: haushohe Steinpilze und Eierschwämmli am unteren Rundenteil
  {const L=[[],[]];for(let i=0;i<170;i++){const x=-300-hash(i,11)*320+60,z=-390+hash(i,12)*350,g=.8+hash(i,13)*1.5;if(k.weg(x,z)<7*g+3||L.flat().some(q=>Math.hypot(q[0]-x,q[2]-z)<9*(g+q[3])/1.4))continue;L[i%2].push([x,height(x,z)-.4,z,g,i])}
   k.viele(new Bake().als('haut').add(G.cyl8,CR,0,4,0,1.9,8.4,1.9).add(G.sph,CR,0,1.2,0,2.7,2,2.7).add(G.half,M2,0,7.6,0,6.2,4.4,6.2).add(G.cyl,'#e6cf9c',0,7.5,0,5.9,.5,5.9),L[0]);
   // Eierschwämmli: goldene Trichter mit gewelltem Rand
   const p=new Bake().als('haut').add(G.cone,'#e8a83a',0,4.6,0,4.6,10,4.6,Math.PI).add(G.cyl,'#f2bc4c',0,9.5,0,4.6,.7,4.6).add(G.sph,'#c9862a',0,9.9,0,3,.4,3);for(let i=0;i<9;i++){const a=i*.698;p.add(G.sph,i%2?'#f2bc4c':'#e8a83a',Math.cos(a)*4.6,9.5+(i%2)*.5,Math.sin(a)*4.6,1.9,.7,1.9)}k.viele(p,L[1])}
  k.nebenweg({art:'laub',belag:(i,x)=>['#a8662a','#b8762c','#9a5626','#c08432'][Math.floor(hash(i,x)*4)],pfosten:(B,p,i)=>{B.als('haut').add(G.cyl8,CR,p.x,p.y+.6,p.z,.3,1.6,.3).add(G.half,i%4?HO:M2,p.x,p.y+1.3,p.z,1,.8,1)},schild:[HO,WE,RO]});
  // Gedeckte Holzbrücke: Schindeldach, Kreuzstreben, Geranien und schaukelnde Laternen
  {const a=k.u(.927),e=k.u(.959),N=14,D=new Bake(),R=[];for(let i=0;i<=N;i++)R.push(k.fest(a+(e-a)*i/N,0));const w=Math.max(...R.map(f=>f.w+f.sh))+1.6,F=k.flaeche();
   for(let i=0;i<=N;i++){const f=R[i];for(const s of[-1,1]){k.stab(D.als('holz'),G.box,H2,k.P(f,s*w,-3),k.P(f,s*w,10.4),.9);k.stab(D,G.box,HO,k.P(f,s*w,7),k.P(f,s*(w-4),10.4),.6);if(i<N){const g=R[i+1];k.stab(D,G.box,HO,k.P(f,s*w,.8),k.P(g,s*w,9.8),.45);k.stab(D,G.box,HO,k.P(g,s*w,.8),k.P(f,s*w,9.8),.45);k.stab(D,G.box,H3,k.P(f,s*w,2.6),k.P(g,s*w,2.6),.5,.9);k.stab(D,G.box,H2,k.P(f,s*w,10.4),k.P(g,s*w,10.4),.9);
      for(let j=0;j<6;j++){const p=k.P(f,s*(w+.9),3.3,(j+.5)*f.c.distanceTo(g.c)/6);D.als('laub').add(G.lo,j%2?RO:'#e0607a',p.x,p.y,p.z,.75,.6,.75);D.als('holz')}
      for(let j=0;j<5;j++){const x=q=>s*(w+2.5-(w+2.5)*q/5),y=q=>9.6+q*1.5;F.quad(k.P(f,x(j),y(j)),k.P(g,x(j),y(j)),k.P(g,x(j+1),y(j+1)),k.P(f,x(j+1),y(j+1)),['#9a4426','#7a3420','#ad5530'][(i+j*2)%3],'holz')}}}
    k.stab(D,G.box,H2,k.P(f,-w,10.4),k.P(f,w,10.4),.7)}
   for(const[f,d]of[[R[0],-1],[R[N],1]]){const m=new Bake().als('holz');for(let j=0;j<9;j++){const x=-w+2+j*(w*2-4)/8,h=6.2*(1-Math.abs(x)/w);m.add(G.box,j%2?H3:HO,x,10.6+h/2,0,(w*2-4)/8,h+.6,.5)}m.als('lack').add(G.sph,MA,0,13.2,d>0?-.6:.6,1.9,1.9,.5).add(G.sph,CR,0,12.3,d>0?-.9:.9,1,.6,.4);k.stell(k.add(m),f)}
   F.mesh(undefined,false,true);k.add(D);
   const T=new Bake().als('metall').add(G.cyl8,EI,0,-.8,0,.08,1.6,.08).add(G.cone6,RO,0,-1.6,0,.9,.6,.9),U=new Bake().add(G.cyl8,'#ffd070',0,-2.4,0,.6,1.1,.6);const L=[];for(let i=1;i<N;i+=2)for(const s of[-1,1]){const g=new THREE.Group(),p=k.P(R[i],s*(w-2.6),10.1);g.position.copy(p);g.add(k.add(T,undefined,false),k.leucht(U));sc.add(g);L.push(g)}k.tick((dt,t)=>L.forEach((g,i)=>{g.rotation.x=Math.sin(t*1.7+i*.8)*.3;g.rotation.z=Math.sin(t*1.3+i)*.2}))}
  // Eingang zum Aufstieg: Wurzeltor mit leuchtenden Pfeilen nach oben
  {const f=k.fest(k.u(.071),0),w=f.w+f.sh+3.5,m=new Bake(),g=new Bake();for(const s of[-1,1]){for(let i=0;i<7;i++)m.als('holz').add(G.lo,RI[i%4],s*(w+Math.sin(i*1.3)*.7),i*2.2,0,2.4,2.2,2.4,i,i);for(let i=0;i<3;i++)g.add(G.box,GO,s*(w-.6)-.75,4.4+i*3,2.5,2.4,.6,.3,0,0,.75).add(G.box,GO,s*(w-.6)+.75,4.4+i*3,2.5,2.4,.6,.3,0,0,-.75)}for(let i=0;i<13;i++){const a=i/12*Math.PI;m.als('holz').add(G.lo,RI[i%4],Math.cos(a)*w,14+Math.sin(a)*5,0,2.6,2.2,2.4,i,i).als('laub').add(G.lo,LAUB[i%4],Math.cos(a)*(w+.6),15.8+Math.sin(a)*5,0,2,1.2,2);if(i%2)g.add(G.kug,'#ffd070',Math.cos(a)*(w-2),12.6+Math.sin(a)*4.6,1.4,.7,.9,.7)}k.stell(k.add(m),f);k.stell(k.leucht(g),f)}
  k.add(b);k.leucht(l);return k.fertig()}};
