import{DATEN2,HELDEN2,HELDARTEN2,Helden2}from'./helden2.js?v=2';
/* Helden: die neuen Figuren nach den Entwürfen aus Gemini. Eigene Figuren, keine aus anderen Spielen übernehmen.
   Je Art ein Eintrag in DATEN (Lage von Augen und Mund, Mimik, Grösse) und einer in Helden() mit den Formen.
   Augen a: [Höhe, Abstand, Tiefe, Grösse, Hochformat], Mund m: [Höhe, Tiefe, Breite], mk: Wölbung des Munds. k: Grösse des Kopfs, y: Höhe des Kopfs
   br: Brauen [Grösse, Grundstellung (negativ böse, positiv besorgt), Farbe]. mund grins: breite Zahnreihe, mm: so weit ist der Mund mindestens offen
   mf 1: Mund hängt im ruhigen Gesicht nach unten, l0: Lid etwas geschlossen, schal 0: ohne Schal, umhang: halbe Breite des Umhangs, der statt des Schals weht */
export const DATEN={
 dino:{a:[.2,.12,.315,.092,1.6],m:[-.225,.425,.12],mk:.1,haut:1,auge:'#177f88',k:1.12,y:1.4,br:[0],mm:.5},
 aelpler:{a:[.06,.115,.315,.08,1.5],m:[-.2,.335,.105],haut:1,auge:'#2f86d8',k:1.2,y:1.4,br:[1.25,-.1,'#7a4a22'],mm:.35,schal:0},
 fuehrer:{a:[.1,.09,.29,.082,1.45],m:[-.225,.31,.085],haut:1,auge:'#3a2a20',k:1.16,y:1.56,br:[1.05,1.15,'#4a2f20'],mm:.3,mf:1,schal:0},
 prinzessin:{a:[.02,.128,.29,.09,1.5],m:[-.19,.322,.062],haut:1,auge:'#7a4fd0',k:1.16,y:1.42,br:[.6,.15,'#8a3d1e'],mm:.3,schal:0,wimpern:1},
 ruebe:{a:[.12,.1,.29,.085,1.5],m:[-.1,.285,.1],haut:1,auge:'#3a2a20',k:1.22,y:1.36,br:[.8,.1,'#8a3a08'],mm:.5,schal:0},
 koenig:{a:[.09,.115,.32,.06,1.1],m:[-.195,.385,.15],mk:.1,l0:.24,mund:'grins',haut:1,auge:'#3a2410',weiss:'#ffe27a',k:1.42,y:1.6,br:[1.2,-1.1,'#4d4a50'],mm:.4,umhang:.5},
 dachs:{a:[.08,.13,.335,.068,1.2],m:[-.215,.385,.1],mk:.08,l0:.22,mund:'grins',auge:'#3a2410',weiss:'#fff0b8',k:1.16,y:1.4,br:[.95,-1,'#15161a'],lidf:'c2',mm:.4,schal:0,haut:1},...DATEN2};
export const HELDEN=[
 {n:'Zipf',sp:'dino',c1:'#ffc82e',c2:'#2fc4b2',k1:'#1f74d6',k2:'#fff0c2',hat:'no',t:'Hat Hunger auf den ersten Platz.'},
 {n:'Sepp',sp:'aelpler',c1:'#f8c49a',c2:'#ffd554',k1:'#ffc51f',k2:'#2f9be0',hat:'no',t:'Von der Alp direkt an die Spitze.'},
 {n:'Gämsi',sp:'fuehrer',c1:'#f0b78e',c2:'#4a2f20',k1:'#f5761a',k2:'#3f9a3a',hat:'no',t:'Kennt jeden Weg und fürchtet jede Kurve.'},
 {n:'Edelia',sp:'prinzessin',c1:'#fbd0b4',c2:'#a8481f',k1:'#9a5fd8',k2:'#fbf4ff',hat:'no',t:'Winkt freundlich beim Überholen.'},
 {n:'Rüedi',sp:'ruebe',c1:'#ff7f1a',c2:'#4fb53a',k1:'#e02a24',k2:'#ffffff',hat:'no',t:'Klein, knackig und nicht zu bremsen.'},
 {n:'König Granit',sp:'koenig',c1:'#a3a0a8',c2:'#e8ae2a',k1:'#7a35b8',k2:'#f2c23a',hat:'no',t:'Findet, der Pokal gehöre längst ihm.'},
 {n:'Grimbart',sp:'dachs',c1:'#f7f5f0',c2:'#26272d',k1:'#1f8a4c',k2:'#23262e',hat:'no',t:'Führt etwas im Schild, meistens einen Pilz.'},...HELDEN2];
export const HELDARTEN={dino:'Dino',aelpler:'Älpler',fuehrer:'Bergführer',prinzessin:'Prinzessin',ruebe:'Karotte',koenig:'Steinbock König',dachs:'Dachs',...HELDARTEN2};
const{sin,cos,PI,sqrt,exp,min,max,abs,pow,hypot,atan2,floor}=Math,TAU=PI*2;
export function Helden({netz,schlauch,form:form0,dreh,ohr,horn,nase,misch,dunkel,farb,ART,G,ss,mi,ringBand,FB,grob}){
 const form=(t,o={})=>form0(t,{art:'plast',...o}),R=(pts,r,f,o={},art='plast')=>schlauch(pts,typeof r==='function'?r:()=>r,typeof f==='function'?f:()=>[farb(f),ART[art]],o);
 const LEIB=[0,.74,-.16],W='#ffffff',B='#fff0c2',frei=ch=>ch.hat==='no'||ch.hat==='brille';
 /* Halstuch: Ring um den Hals und ein Dreieck vorne */
 const halstuch=(b,f,x=0,h=0)=>{b.add(ringBand(48,a=>[.235+x,1.0+h+.012*sin(a*5),-.13,.235+x],.05,()=>[farb(f),ART.stoff]),null);
  b.add(netz(56,14,(u,v)=>{const a=u*TAU,vo=max(0,cos(a)),z=pow(vo,2.2),r=mi(.2+x,.33+x,pow(v,.8))+.012*sin(a*4)*v;return[sin(a)*r*1.02,1.03+h-v*(.1+.27*z),-.15+cos(a)*r*(.95+.02*z)+z*v*.02]},(P,u,v)=>[misch(f,dunkel(f,.7),.35*ss(.4,1,abs(sin(u*TAU*4)))*v),ART.stoff],{pole:false}),null)};
 /* Haarhaube: Kugelschale, vorne kurz bis zur Stirn, hinten bis in den Nacken. f(u,v) Farbe */
 const haube=(b,{r,c=[0,.05,-.02],stirn,nacken,p=1,fa,wel=0,w=64,h=24})=>b.add(netz(w,h,(u,v)=>{if(v===1)return[c[0],c[1],c[2]];const a=u*TAU,T=mi(nacken,stirn,pow((1+cos(a))/2,p)),th=T*min(1,v*1.04),q=(1+wel*sin(a*13+v*3)*ss(.1,.6,v))*(v>.96?.93:1);return[c[0]+sin(th)*sin(a)*r[0]*q,c[1]+cos(th)*r[1]*q,c[2]+sin(th)*cos(a)*r[2]*q]},(P,u,v)=>fa(u,v,P)),null);
 const straehne=(f,n=13)=>(u,v)=>[misch(f,dunkel(f,.72),.5+.5*sin(u*TAU*n+v*3+PI)),ART.lack*0+ART.plast];
 const ohrM=(b,f,x,y,z,s=1)=>{for(const k of[-1,1])b.add(form([[f,0,0,0,.055*s,.095*s,.07*s],[f,0,.03*s,-.01,.05*s,.08*s,.07*s]],{dellen:[[k*.75,.05,.6,.45,.022*s]],flecken:[[misch(f,'#d8604a',.45),k*.045*s,0,.05*s,.035*s,.03,.7]],w:22,h:16}),null,k*x,y,z,1,1,1,0,-k*.25,-k*.18)};
 const knollen=(b,f,y,z,a,c,d)=>b.add(form([[misch(f,'#ea6a4a',.28),0,0,0,a,c,d]],{w:28,h:20}),null,0,y,z);
 /* Jacke oder Leib als Drehteil. prof: [Höhe, Radius] von oben nach unten, spalt: halber Winkel der offenen Front */
 const jacke=(b,prof,{aus,innen,spalt=0,rand,z=-.16,tief=.86,art='stoff',naht,muster,bauch=0})=>b.add(netz(72,36,(u,v)=>{const q=v*(prof.length-1),i=min(prof.length-2,floor(q)),t=q-i,g=k=>prof[max(0,min(prof.length-1,k))],hm=j=>{const[p0,p1,p2,p3]=[g(i-1)[j],g(i)[j],g(i+1)[j],g(i+2)[j]];return .5*(2*p1+(p2-p0)*t+(2*p0-5*p1+4*p2-p3)*t*t+(3*p1-p0-3*p2+p3)*t*t*t)};const a=u*TAU,d=abs(a>PI?a-TAU:a),r=max(.001,hm(1)-(d<spalt*(1+.5*v)?.022:0));return[sin(a)*r,hm(0),z+cos(a)*r*tief+max(0,cos(a))*bauch*sin(PI*v)]},(P,u,v)=>{const a=u*TAU,d=abs(a>PI?a-TAU:a),e=spalt*(1+.5*v);if(muster){const m=muster(P,u,v);if(m)return m}if(spalt&&d<e)return[naht&&d<.035?dunkel(innen,.6):farb(innen),ART[art]];return[spalt&&d<e+.09&&rand?farb(rand):farb(aus),ART[art]]},{pole:false}),null);
 const OBEN=[[1.05,.17],[1.0,.24],[.9,.3],[.76,.3],[.6,.29],[.46,.3],[.38,.22]];
 const bluete=(b,x,y,z,s,rx=0,ry=0)=>{for(let i=0;i<7;i++){const a=i/7*TAU;b.als('plast').add(G.mit,W,x+sin(a)*s*.6*cos(ry),y+cos(a)*s*.6*cos(rx),z-sin(a)*s*.6*sin(ry)-cos(a)*s*.5*sin(rx),s*.24,s*.5,s*.14,rx,ry,-a)}b.als('metall').add(G.mit,'#ffd23d',x,y,z+s*.12,s*.26,s*.26,s*.18)};
 const H={
 dino:{
  kopf(b,wp,ch,A){const{c1,c2}=ch,sp=[];for(const[y,z,r]of[[.1,-.2,.07],[-.03,-.26,.055],[.0,-.1,.035],[.17,-.08,.04],[-.15,-.2,.04],[-.02,.02,.022],[-.09,-.08,.025]])for(const k of[-1,1])sp.push([c2,k*sqrt(max(.02,.105-(z+.04)**2-(y-.06)**2)),y,z,r,.018]);
   b.add(form([[c1,0,.06,-.04,.32,.33,.32],[c1,.125,.22,.13,.12,.19,.15],[c1,-.125,.22,.13,.12,.19,.15],[B,.2,-.12,.1,.16,.15,.17],[B,-.2,-.12,.1,.16,.15,.17],[B,0,-.24,.19,.215,.125,.235],[c1,0,-.02,.4,.225,.145,.205],[c1,.12,-.03,.4,.13,.12,.17],[c1,-.12,-.03,.4,.13,.12,.17]],{k:.028,weich:.007,w:96,h:64,flecken:[...sp,[dunkel(c1,.35),.075,.075,.545,.018,.008],[dunkel(c1,.35),-.075,.075,.545,.018,.008]],dellen:[[.075,.075,.55,.05,.012],[-.075,.075,.55,.05,.012]]}),null);
   b.add(R([[0,.1,.375],[0,.28,.33],[0,.46,.19],[0,.61,-.02],[0,.67,-.23],[0,.62,-.42]],t=>(.036+.088*sin(PI*min(1,t*1.05)))*(t>.93?sqrt(max(.05,1-((t-.93)/.075)**2)):1)+.012,(t,a)=>[misch(c2,c1,ss(.45,.6,-sin(a)*(t>.3?1:0))),ART.plast],{w:20,n:34,quer:[1,0,0]}),null)},
  rumpf(b,ch){const{c1,c2,k1}=ch;b.add(form([[c1,0,0,0,.25,.33,.24],[c1,0,-.17,.0,.3,.22,.27],[c1,.17,.15,0,.12,.11,.13],[c1,-.17,.15,0,.12,.11,.13],[B,0,-.08,.1,.215,.29,.19]],{k:.035,weich:.008,w:56,h:36,aus:LEIB,flecken:[[c2,.22,.0,-.14,.05,.015],[c2,-.22,.0,-.14,.05,.015],[c2,.12,.14,-.2,.045,.015],[c2,-.1,.05,-.22,.06,.015],[c2,.06,-.08,-.25,.05,.015]]}),null);halstuch(b,k1)},
  arm:ch=>({a:ch.c1,m:ch.c1,h:ch.c1,hand:ch.c1,am:'plast'}),
  ruecken(b,ch){const{c1,c2}=ch,F=[[.2,1.4,.5],[.32,2.1,.35],[.42,1.1,.4],[.55,1.8,.35],[.68,1.2,.3],[.8,1.7,.25]];b.add(R([[0,.52,-.34],[.1,.52,-.62],[.24,.66,-.88],[.32,.92,-1.02],[.34,1.14,-1.0]],t=>.175*pow(1-t,.75)+.012,(t,a)=>{let c=misch(c1,B,ss(.55,.7,-sin(a)));for(const[q,w,r]of F){const d=hypot((t-q)*5,(((a-w+PI)%TAU+TAU)%TAU-PI)*.6);c=misch(c,c2,1-ss(r*.75,r,d))}return[c,ART.plast]},{w:22,n:40,quer:[1,0,0]}),null)},
  bein:ch=>({f:ch.c1,mt:'plast',schuh:ch.c1,krallen:'#fff6dc'})},

 aelpler:{
  kopf(b,wp,ch,A){const{c1,c2}=ch;b.add(form([[c1,0,.05,-.01,.325,.33,.31],[c1,.17,-.12,.13,.165,.15,.165],[c1,-.17,-.12,.13,.165,.15,.165],[c1,0,-.23,.13,.17,.11,.17]],{k:.04,dellen:A,flecken:[['#f0806a',.23,-.08,.24,.07,.06,.55],['#f0806a',-.23,-.08,.24,.07,.06,.55]]}),null);knollen(b,c1,-.045,.375,.09,.078,.09);ohrM(b,c1,.335,-.03,-.02,1.1);
   // Locken: kurze Spiralen rund um die Stirn, an den Seiten und im Nacken
   haube(b,{r:[.345,.35,.33],c:[0,.05,-.035],stirn:.7,nacken:2.2,p:.8,fa:straehne(c2,17),wel:.03});const L=[];for(let i=0;i<9;i++){const a=(i-4)*.34;L.push([a,.27+.03*cos(i*2.6),.082])}for(let i=0;i<8;i++){const a=(i-3.5)*.42;L.push([a,.36+.02*sin(i*3),.075])}for(const s of[-1,1])for(const[a,y]of[[1.45,.16],[1.75,.06],[1.95,.2],[2.2,-.02],[2.5,.12],[2.6,-.1],[3,-.03],[2.95,-.16]])L.push([s*a,y,.075]);
   L.forEach(([a,y,r],i)=>{r*=1.3;const q=.335*sqrt(max(.1,1-((y-.05)/.42)**2)),x=sin(a)*q*1.03,z=cos(a)*q-.01,k=i%2?1:-1,ax=cos(a),az=-sin(a);b.add(R([0,1,2,3,4,5,6].map(j=>{const w=j*1.05*k+i,e=r*.62*(1-j*.13);return[x+ax*cos(w)*e+sin(a)*j*.012,y+sin(w)*e,z+az*cos(w)*e+cos(a)*j*.012]}),t=>r*.62*(1-t*.45),t=>[misch(dunkel(c2,.8),misch(c2,W,.12),ss(0,.7,t)),ART.plast],{w:9,n:14}),null)});
   if(frei(ch)){const F='#8a5a34';b.add(netz(48,16,(u,v)=>{if(v===1)return[0,.3,-.15];const a=u*TAU,th=v*1.62;return[sin(th)*sin(a)*.35,.27+cos(th)*.24+sin(th)*cos(a)*.1,-.15+sin(th)*cos(a)*.33]},()=>[farb(F),ART.stoff]),null).add(ringBand(48,a=>[.345,.27+.1*sin(a),-.15,.325],.038,(P,u)=>[misch(dunkel(F,.62),dunkel(F,.8),.5+.5*sin(u*TAU*20)),ART.stoff]),null)}},
  rumpf(b,ch){const{k1,k2,c1}=ch;b.add(form([[c1,0,1.03,-.14,.15,.1,.14]],{w:24,h:14}),null);jacke(b,OBEN,{aus:k1,innen:k2,spalt:.42,rand:dunkel(k1,.86)});b.add(ringBand(40,()=>[.2,1.03,-.145,.18],.035,()=>[farb(k2),ART.stoff]),null).add(ringBand(48,()=>[.3,.44,-.16,.26],.035,()=>[farb('#6a3f22'),ART.stoff]),null);b.als('metall').add(G.rb,'#ffd23d',0,.45,.125,.09,.07,.02);
   if(!grob())for(const s of[-1,1])for(let i=0;i<3;i++)b.als('metall').add(G.kug,'#ffe08a',s*.165,.86-i*.11,.075,.018,.018,.012)},
  arm:ch=>({a:ch.k2,m:dunkel(ch.k2,.88),h:ch.c1,bis:.42,ru:.066}),
  bein:ch=>({f:'#8a5a34',haut:ch.c1,schuh:'#7a4420',dick:1.1})},

 fuehrer:{
  kopf(b,wp,ch,A){const{c1,c2}=ch,D=c2;b.add(form([[c1,0,.08,-.01,.275,.33,.28],[c1,0,-.14,.06,.2,.2,.21],[c1,0,-.29,.09,.13,.12,.14],[c1,.12,-.06,.13,.11,.1,.12],[c1,-.12,-.06,.13,.11,.1,.12]],{k:.04,dellen:A}),null);
   b.add(form([[misch(c1,'#ea6a4a',.25),0,.03,-.03,.045,.08,.06],[misch(c1,'#ea6a4a',.35),0,-.06,.03,.075,.085,.08]],{w:26,h:20}),null,0,-.03,.33);ohrM(b,c1,.275,-.03,-.02,1.15);
   // Geissbart und Koteletten
   b.add(R([[0,-.3,.215],[0,-.38,.225],[0,-.5,.235]],t=>.1*pow(1-t,.6)+.004,t=>[misch(dunkel(D,.8),D,t),ART.plast],{w:14,n:12,platt:.8}),null);for(const s of[-1,1])b.add(R([[s*.255,.2,.06],[s*.262,.04,.075],[s*.225,-.12,.12]],t=>.04*(1-t*.6),D,{w:8,n:8}),null);
   haube(b,{r:[.295,.33,.3],c:[0,.09,-.03],stirn:.75,nacken:2.15,p:1.1,fa:straehne(D)});
   if(frei(ch)){const F=ch.k2;b.add(dreh(56,30,(v,a)=>{let r,y;if(v<.5){const t=v/.5;r=.27*pow(t,.5)*(1-.0*t)+.035*t;r*=1-.12*(1-t);y=.43*(1-pow(t,2.6))+.02}else if(v<.93){const t=(v-.5)/.43;r=.305+.2*t;y=.02-.055*sin(t*1.7)*1+.045*t*(cos(a*2)<0?-cos(a*2):0)}else{r=.505*(1-(v-.93)/.07);y=-.05}return[r,y]},(P,u,v)=>[misch(F,dunkel(F,.8),v>.5?.35:0),ART.stoff]),null,0,.3,-.06,1,1,1,-.2).add(ringBand(48,()=>[.3,0,0,.3],.028,()=>[dunkel(F,.4),ART.stoff]),null,0,.335,-.066,1,1.5,1,-.2);
    b.add(R([[.3,.33,.0],[.36,.5,-.04],[.37,.68,-.1],[.33,.8,-.16]],t=>.055*sin(PI*min(1,t*.85+.12))+.004,(t,a)=>[misch('#a58560','#f4ead8',ss(.3,.9,t)*.7+.3*pow(abs(sin(t*22)),3)),ART.plast],{w:10,n:18,quer:[0,.2,1],platt:.16}),null).add(R([[.29,.3,.01],[.36,.5,-.035],[.37,.7,-.105]],.007,'#4a3222',{w:5,n:10}),null)}},
  rumpf(b,ch){const{k1}=ch;jacke(b,[[1.2,.15],[1.13,.22],[1.0,.26],[.82,.25],[.64,.245],[.48,.255],[.4,.2]],{aus:k1,muster:(P,u,v)=>v>.86?[misch(k1,dunkel(k1,.6),.5+.5*sin(u*TAU*26)),ART.stoff]:null});b.add(ringBand(48,()=>[.165,1.21,-.14,.16],.06,(P,u)=>[misch(k1,dunkel(k1,.75),.5+.5*sin(u*TAU*18)),ART.stoff]),null)},
  arm:ch=>({a:ch.k1,m:dunkel(ch.k1,.75),h:ch.c1,bis:.8,ro:.092,ru:.07,hoch:.1}),
  bein:()=>({f:'#8a2440',schuh:'#7a3a28',dick:.9})},

 prinzessin:{
  kopf(b,wp,ch,A){const{c1,c2,k1}=ch,st=straehne(c2,11);b.add(form([[c1,0,.04,-.01,.325,.325,.31],[c1,.13,-.12,.13,.17,.155,.165],[c1,-.13,-.12,.13,.17,.155,.165],[c1,0,-.23,.15,.12,.09,.13]],{k:.04,dellen:A,flecken:[['#ff9a94',.2,-.12,.27,.055,.05,.6],['#ff9a94',-.2,-.12,.27,.055,.05,.6]]}),null).add(form([[misch(c1,'#ea6a4a',.18),0,0,0,.03,.026,.03]],{w:14,h:10}),null,0,-.07,.335);ohrM(b,c1,.325,-.05,.0,.75);
   haube(b,{r:[.375,.385,.37],c:[0,.06,-.04],stirn:.8,nacken:2.45,p:1.6,fa:st,wel:.015});
   // Pony: Strähnen vom Scheitel zur Seite
   for(const s of[-1,1])for(let i=0;i<4;i++){const e=i/3;b.add(R([[s*.02,.42,.13],[s*(.09+.1*e),.36-.02*e,.27-.05*e],[s*(.17+.13*e),.22-.05*e,.275-.12*e],[s*(.24+.11*e),.06-.12*e,.2-.14*e]],t=>.075*sin(PI*min(1,t*.86+.13))+.004,(t,a)=>[misch(c2,dunkel(c2,.75),.5+.5*sin(a*4)),ART.plast],{w:12,n:14}),null)}
   // Zöpfe: Wülste, abwechselnd links und rechts, unten eine Blüte
   for(const s of[-1,1]){for(let i=0;i<7;i++){const t=i/6,x=s*(.34+.07*sin(t*2.4)),y=-.12-t*.42,z=.02+.17*t;for(const q of[-1,1])b.add(form([[i%2?c2:dunkel(c2,.9),0,0,0,.05,.058,.055]],{w:14,h:10}),null,x+q*.032,y+(q*.02),z,1-t*.25,1,1-t*.25,0,0,q*.6)}bluete(b,s*.4,-.6,.24,.055);b.add(R([[s*.4,-.6,.19],[s*.415,-.7,.2],[s*.4,-.78,.23]],t=>.055*(1-t)+.004,c2,{w:9,n:8}),null);bluete(b,s*.335,-.17,.08,.042)}
   if(frei(ch)){const K='#f5c23a',zk=[.13,.1,.2,.1,.13];b.add(ringBand(48,()=>[.2,.425,.0,.17],.022,()=>[farb(K),ART.metall]),null);for(let i=0;i<5;i++){const a=(i-2)*.52,l=zk[i]*.95,x=sin(a)*.2,z=cos(a)*.17;b.als('metall').add(G.cone,K,x,.43+l/2,z,.045,l,.022,0,a).add(G.kug,K,x,.445+l,z,.024,.024,.024)}for(let i=0;i<3;i++){const a=(i-1)*.52;bluete(b,sin(a)*.21,.455,cos(a)*.18+.015,i===1?.062:.045,0,a)}}},
  rumpf(b,ch){const{k1,k2,c1}=ch;b.add(form([[c1,0,1.02,-.14,.1,.14,.1],[c1,0,.95,-.15,.2,.09,.15]],{k:.03,w:30,h:20}),null);jacke(b,[[.96,.2],[.93,.245],[.84,.235],[.72,.19],[.64,.21],[.52,.33],[.4,.37]],{aus:k2,muster:(P,u,v)=>v<.08||v>.55?[misch(k1,dunkel(k1,.8),v>.55?.5+.5*sin(u*TAU*9):0),ART.stoff]:null});
   // Überrock mit Falten
   b.add(netz(72,10,(u,v)=>{const a=u*TAU,q=.5+.5*cos(a*5),r=.2+v*(.2+.03*q);return[sin(a)*r,.66-pow(v,1.4)*(.16+.06*q),-.16+cos(a)*r*.9]},(P,u,v)=>[misch(misch(k1,W,.18),k1,v),ART.stoff],{pole:false}),null).als('metall').add(G.mit,'#f5c23a',0,.9,.055,.05,.056,.02).als('glas').add(G.mit,k1,0,.9,.07,.034,.04,.016)},
  arm:ch=>({a:ch.c1,m:ch.c1,h:ch.c1,am:'plast',bis:.3,puff:ch.k2,ro:.066,ru:.05}),
  bein:ch=>({f:ch.k2,schuh:ch.k1,dick:.85})},

 ruebe:{
  kopf(b,wp,ch,A){const{c1,c2}=ch,RI=[[.3,2.2,1.6],[.22,4.2,1.4],[.08,2.6,1.5],[-.02,4.6,1.2],[-.2,2.0,1.3],[-.27,5.2,1.6],[-.33,3.4,1.4]],ri=(y,a)=>{let r=0;for(const[Y,a0,l]of RI){const d=((a-a0)%TAU+TAU)%TAU;if(d<l)r=max(r,exp(-pow((y-Y)/.012,2))*pow(sin(PI*d/l),.5))}return r};
   b.add(dreh(64,54,(v,a)=>{const y=.42-v*.9,r=y>.2?.31*sqrt(max(0,1-pow((y-.2)/.22,2.4))):.31-.1*pow((.2-y)/.68,1.25);return[max(0,(v>.985?r*(1-v)*60:r)-ri(y,a)*.016),y]},P=>[misch(c1,dunkel(c1,.6),ri(P.y,atan2(P.x,P.z))*.7),ART.plast]),null);
   // Blattschopf: dicke, gelappte Blätter
   for(const[a,ne,l]of[[0,.04,.46],[1.2,.24,.36],[-1.2,.24,.38],[2.6,.2,.36],[-2.5,.22,.33],[.35,.2,.26]]){const dx=sin(a),dz=cos(a)*.55,p=t=>[dx*ne*1.5*t*t,-.22+l*t,dz*ne*1.5*t*t];wp.add(R([p(0),p(.5),p(.96)],t=>.034*(1-t*.6),dunkel(c2,.85),{w:8,n:10}),null);const g=misch(c2,'#8fdc4a',.25*(1+sin(a*3)));for(const[t,s]of[[.5,.6],[.66,.95],[.84,.85],[1,.75]]){const q=p(t);for(const e of t===1?[0]:[-1,1])wp.add(form([[g,0,.05*s,0,.09*s,.11*s,.034]],{w:18,h:12}),null,q[0]+e*.045*s,q[1],q[2],1,1,1,0,a*.0+dz*.5,-e*.85-dx*ne*1.4)}}},
  rumpf(b,ch){const{c1}=ch;b.add(dreh(48,30,(v,a)=>{const y=1.0-v*.62,r=.262-.14*pow(v,1.1),q=[.2,.45,.7].reduce((m,V,i)=>max(m,exp(-pow((v-V)/.02,2))*max(0,sin(a+i*2.2))),0);return[max(0,(v>.97?r*(1-v)*33:r)-q*.012),y]},(P,u,v)=>[misch(c1,dunkel(c1,.65),[.2,.45,.7].reduce((m,V,i)=>max(m,exp(-pow((v-V)/.02,2))*max(0,sin(u*TAU+i*2.2))),0)*.7),ART.plast]),null,0,0,-.14)},
  arm:ch=>({a:ch.c1,m:ch.c1,h:ch.c1,am:'plast',ro:.055,ru:.05}),
  bein:ch=>({f:ch.c1,mt:'plast',schuh:ch.k1,dick:.6})},

 koenig:{
  kopf(b,wp,ch,A){const{c1,c2}=ch,N=misch(c1,'#a8685e',.6);b.add(form([[c1,0,.05,-.03,.29,.27,.28],[c1,0,-.19,.13,.27,.155,.25],[c1,.2,-.17,.08,.15,.15,.19],[c1,-.2,-.17,.08,.15,.15,.19],[c1,.11,.165,.22,.11,.055,.1],[c1,-.11,.165,.22,.11,.055,.1],[c1,0,-.0,.28,.12,.12,.12]],{k:.03,w:72,h:48,dellen:[...A.map(([x,y,z,r,d])=>[x,y,z,r*1.2,d]),[0,.3,.3,.12,.01]]}),null).add(form([[N,0,0,0,.115,.062,.07],[N,.07,-.01,-.01,.065,.05,.055],[N,-.07,-.01,-.01,.065,.05,.055]],{k:.02,dellen:[[.55,-.25,.8,.3,.018],[-.55,-.25,.8,.3,.018]],w:36,h:24}),null,0,-.045,.385);
   for(const s of[-1,1]){b.add(schlauch([[s*.15,.24,-.02],[s*.19,.42,.0],[s*.29,.56,-.03],[s*.42,.56,-.09],[s*.5,.42,-.13]],t=>.095*pow(1-t,.55)*(1+.09*pow(abs(sin(t*PI*7)),.5))+.006,t=>[misch(c2,dunkel(c2,.6),pow(abs(cos(t*PI*7)),8)),ART.metall],{w:18,n:56}),null);ohr(b,{f:c1,fi:'#d99a92',x:s*.26,y:.1,z:-.06,l:.25,br:.085,spitz:.7,rz:-s*1.75,rx:.15,art:'plast',fell:0})}},
  rumpf(b,ch){const{c1,k1}=ch,h=misch(c1,W,.28);b.add(form([[c1,0,.02,0,.38,.4,.3],[c1,0,-.12,.02,.42,.3,.33],[c1,.3,.2,0,.19,.17,.19],[c1,-.3,.2,0,.19,.17,.19],[h,0,-.12,.1,.33,.28,.27]],{k:.05,weich:.012,w:56,h:36,aus:LEIB,dellen:[[0,-.2,.37,.06,.02]]}),null);
   b.add(netz(64,12,(u,v)=>{const a=u*TAU,r=mi(.24,.56,pow(v,.8))+.012*sin(a*9)*v,z=max(0,cos(a));return[sin(a)*r*1.08,1.2-.27*pow(v,1.7),-.17+cos(a)*r*.8]},(P,u,v)=>[misch(k1,dunkel(k1,.65),(.5+.5*sin(u*TAU*9))*v*.7),ART.stoff],{pole:false}),null);b.als('metall').add(G.sph,ch.k2,0,1.0,.2,.085,.085,.035).add(G.tor,ch.k2,0,1.0,.21,.085,.085,.09).als('glas').add(G.mit,'#ffb52a',0,1.0,.235,.045,.045,.02)},
  arm:ch=>({a:ch.c1,m:ch.c1,h:ch.c1,am:'plast',hand:dunkel(ch.c1,.9),breit:.17,dick:1.45,reif:ch.k2}),
  bein:ch=>({f:ch.c1,mt:'plast',schuh:'#6a5a50',dick:1.35})},

 dachs:{
  kopf(b,wp,ch,A){const{c1,c2}=ch,S=[];for(const k of[-1,1])for(const[x,y,z,r]of[[.105,-.01,.38,.062],[.125,.05,.33,.085],[.14,.13,.28,.095],[.155,.23,.2,.1],[.17,.3,.08,.115],[.18,.3,-.08,.135],[.16,.2,-.22,.18],[.12,.0,-.3,.2],[.2,-.15,-.22,.13]])S.push([c2,k*x,y,z,r,.018]);
   b.add(form([[c1,0,.05,-.03,.345,.33,.33],[c1,.21,-.12,.07,.17,.155,.17],[c1,-.21,-.12,.07,.17,.155,.17],[c1,0,-.11,.28,.165,.125,.2],[c1,0,-.04,.36,.085,.075,.13],[c1,0,-.23,.17,.17,.1,.18]],{k:.035,w:76,h:50,kurz:[[0,-.1,.42,.2],[.14,.08,.33,.16],[-.14,.08,.33,.16]],flecken:S,dellen:A}),null);nase(b,'#17181c',-.0,.495,1.15);
   for(const s of[-1,1]){ohr(b,{f:c2,fi:'#6a6a70',spitze:c1,x:s*.25,y:.24,z:-.05,l:.2,br:.12,spitz:0,rz:-s*.55,art:'plast',fell:0});for(let i=0;i<3;i++)b.add(schlauch([[s*.32,-.08-i*.055,.05],[s*(.41+.01*i),-.13-i*.06,.0],[s*(.46-.02*i),-.19-i*.06,-.05]],t=>.05*(1-t)+.002,()=>[farb(c1),ART.plast],{w:7,n:6}),null)}},
  rumpf(b,ch){const{k1,k2}=ch,V=misch(k1,'#b8d860',.4);jacke(b,[[1.05,.17],[1.0,.25],[.9,.31],[.74,.31],[.58,.3],[.46,.32],[.38,.3]],{aus:k1,innen:V,spalt:.4,rand:dunkel(k1,.72),naht:1,bauch:.04});b.add(ringBand(40,()=>[.215,1.03,-.14,.2],.055,()=>[dunkel(k1,.72),ART.stoff]),null);for(const s of[-1,1])b.add(form([[dunkel(k1,.72),0,0,0,.055,.13,.02]],{art:'stoff',w:16,h:10}),null,s*.13,.9,.105,1,1,1,-.12,s*.35,s*.32);
   for(let i=0;i<3;i++)b.als('metall').add(G.kug,'#ffd23d',.0+.0,.82-i*.11,.145,.02,.02,.012);b.als('plast').add(G.mit,W,0,.99,.075,.05,.035,.02)},
  arm:ch=>({a:ch.k1,m:dunkel(ch.k1,.72),h:ch.c2,bis:.86,am:'stoff',ro:.112,ru:.085}),
  ruecken(b,ch){for(const s of[-1,1])b.add(R([[s*.1,.6,-.42],[s*.14,.62,-.6],[s*.17,.72,-.8]],t=>.13*(1-t*.55),ch.k1,{w:12,n:8,quer:[1,0,0],platt:.2},'stoff'),null)},
  bein:ch=>({f:ch.k2,schuh:'#17181c'})}};
 return{...H,...Helden2({netz,schlauch,form,dreh,ohr,horn,nase,misch,dunkel,farb,ART,G,ss,mi,ringBand,grob,R,LEIB,W,frei,halstuch,haube,straehne,ohrM,knollen,jacke,OBEN,bluete})}}
