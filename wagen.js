/* Figuren und Fahrzeuge zum Auswählen. Reines Aussehen: Alle fahren mit genau denselben Werten.
   Eigene Entwürfe, bitte keine Figuren oder Karts aus anderen Spielen nachbauen.
   b ist ein Bake (index.html), G die Grundformen. Boden ist y 0, vorne ist +z, Rad mit Grösse 1 hat Radius .27.
   Der Fahrer sitzt in jedem Fahrzeug gleich: Bauch bei z -.16 und y .72, Lenkrad bei z .4 und y .78. */
const PI=Math.PI;
export const ARTEN={kaese:'Käse',drache:'Drache',igel:'Igel',robo:'Roboter',oma:'Mensch',yeti:'Yeti',schnecke:'Schnecke',pinguin:'Pinguin'};
export const NEUE=[
 {n:'Raclo',sp:'kaese',c1:'#f8dc92',c2:'#b5532a',k1:'#e2483f',k2:'#fff0b8',hat:'no',t:'Schmilzt nur bei der Siegerehrung.'},
 {n:'Fauch',sp:'drache',c1:'#22a398',c2:'#f4e3b0',k1:'#7a3fc0',k2:'#ff9a3c',hat:'no',t:'Hat Schluckauf, darum raucht der Auspuff.'},
 {n:'Stupf',sp:'igel',c1:'#6f4a34',c2:'#f3d9b4',k1:'#5a9a2f',k2:'#f6e7c4',hat:'no',t:'Niemand fährt gerne dicht auf.'},
 {n:'Schrübli',sp:'robo',c1:'#8fb3c7',c2:'#ff8a3c',k1:'#30475e',k2:'#5fe0d0',hat:'no',t:'Aus zwei Kaffeemaschinen gebaut.'},
 {n:'Röösli',sp:'oma',c1:'#f2c39c',c2:'#dfe3ea',k1:'#c2447c',k2:'#ffe3ee',hat:'no',t:'Nur schnell zum Bäcker und zurück.'},
 {n:'Jööl',sp:'yeti',c1:'#f2f8ff',c2:'#7db4e2',k1:'#3aa0d8',k2:'#fff8e6',hat:'no',t:'Wohnt oben am Gletscher und schwitzt schnell.'},
 {n:'Trudi',sp:'schnecke',c1:'#c8d77f',c2:'#c2603f',k1:'#f29a2e',k2:'#6a3d8a',hat:'no',t:'Endlich einmal die Schnellste.'},
 {n:'Flocke',sp:'pinguin',c1:'#2b3a5c',c2:'#ffffff',k1:'#f2c21f',k2:'#2b3a5c',hat:'no',t:'Rutscht auch ohne Bananenschale.'}];
export const SPRUCH={Karlo:'Frisch vom Feld auf die Strecke.',Vreni:'Gibt Vollgas und Vollmilch.',Murmel:'Schläft im Winter, fährt im Sommer.',Steini:'Steile Kurven sind sein Zuhause.',Nebi:'Taucht im Herbst überall auf.',Mutz:'Brummt lauter als der Motor.',Fips:'Kennt jede Abkürzung, sagt er.',Berta:'Legt sich gerne in die Kurve.',Heidi:'Vrenis Cousine von der Alp.',Pfiff:'Pfeift, wenn es eng wird.',Bruno:'Eisbär auf Durchreise.',Ronja:'Kommt leise, überholt schnell.'};
// Augen [Höhe, Abstand, Tiefe, Grösse] und Mund [Höhe, Tiefe, Breite]. haut: glatte Oberfläche statt Fell
export const GESICHT={kaese:{a:[.05,.14,.285,.105],m:[-.19,.27,.1],haut:1},drache:{a:[.14,.16,.33,.115],m:[-.2,.47,.11],haut:1},igel:{a:[.06,.14,.36,.1],m:[-.2,.4,.07]},robo:{a:[.06,.15,.36,.1],m:[-.17,.345,.12],haut:1},oma:{a:[.05,.15,.36,.085],m:[-.2,.35,.09],haut:1},
 yeti:{a:[.06,.13,.37,.09],m:[-.17,.41,.12]},schnecke:{a:[.55,.19,.14,.13],m:[-.08,.385,.12],haut:1},pinguin:{a:[.09,.13,.36,.095],m:[-.23,.335,.06]}};
/* Kopf einer neuen Art. wp sind lose Teile, die beim Fahren wackeln (ihr Nullpunkt liegt .58 über der Kopfmitte) */
export function kopf(b,wp,ch,G){const{c1,c2,sp}=ch,S=G.sph;
 // Ein runder Laib, vorne angeschnitten, oben läuft der geschmolzene Käse über die Rinde
 if(sp==='kaese'){b.als('haut').add(G.cyl,c2,0,0,-.02,.44,.5,.42,PI/2).add(G.tor,c2,0,0,.2,.4,.38,.3).add(G.cyl,c1,0,0,.235,.385,.03,.365,PI/2).add(G.cyl,c1,0,0,-.28,.36,.03,.34,PI/2);
  for(let i=0;i<9;i++){const a=(i/8-.5)*2.3,l=[.05,.1,.04,.13,.05,.09,.04,.12,.05][i];b.add(G.mit,'#fff3c4',Math.sin(a)*.4,Math.cos(a)*.4,.02,.13,.1,.3).add(G.cap,'#fff3c4',Math.sin(a)*.41,Math.cos(a)*.38-l,.27,.045,l*.6,.04)}
  for(const s of[-1,1])b.add(S,'#f2a08a',s*.25,-.11,.255,.06,.045,.02);wp.als('laub').add(G.cone,'#4caf3a',-.07,-.13,0,.06,.22,.03,0,0,.6).add(G.cone,'#6bb544',.07,-.13,0,.06,.22,.03,0,0,-.6).als('lack').add(S,'#d93829',0,-.12,.03,.075,.075,.075)}
 if(sp==='drache'){b.als('haut').add(S,c1,0,0,0,.41,.39,.38).add(S,c1,0,-.12,.27,.27,.19,.24).add(S,c2,0,-.22,.26,.25,.13,.23);for(const s of[-1,1])b.add(S,'#12544e',s*.09,-.04,.49,.03,.025,.03).add(G.cone,c2,s*.2,.44,-.1,.075,.34,.075,-.35,0,-s*.25).add(G.cone,c1,s*.46,.08,-.06,.13,.34,.05,0,0,-s*1.25);
  for(let i=0;i<4;i++)b.add(G.cone6,'#ff9a3c',0,.44-i*i*.055,-.02-i*.14,.05,.2,.1,-.25-i*.42)}
 if(sp==='igel'){b.add(S,c1,0,.02,-.06,.4,.39,.36).add(S,c2,0,-.05,.1,.35,.31,.29).add(G.cone,c2,0,-.09,.45,.13,.26,.12,Math.PI/2).add(S,'#1d1311',0,-.08,.59,.06,.055,.05);for(const s of[-1,1])b.add(S,c1,s*.31,.25,.14,.09,.09,.05).add(S,c2,s*.31,.25,.17,.05,.05,.03);
  for(let i=0;i<46;i++){const y=1-(i+.5)/46*1.55,a=i*2.4,r=Math.sqrt(Math.max(0,1-y*y)),x=Math.cos(a)*r,z=Math.sin(a)*r;if(z>.28&&y<.86||z>.5)continue;b.add(G.cone6,i%3?c1:'#c9a27a',x*.44,y*.43+.02,z*.42-.08,.055,.24,.055,Math.atan2(z,y)*.9,0,-Math.asin(Math.max(-1,Math.min(1,x)))*.9)}}
 if(sp==='robo'){b.als('lack').add(G.rb,c1,0,-.02,0,.84,.68,.64).add(G.rb,'#e9f3f7',0,-.03,.29,.68,.5,.1).als('metall').add(G.rb,'#4d5a66',0,-.38,0,.5,.1,.42);for(const s of[-1,1])b.als('metall').add(G.cyl,'#dfe6ec',s*.45,0,0,.15,.08,.15,0,0,Math.PI/2).als('lack').add(G.cyl,c2,s*.5,0,0,.09,.05,.09,0,0,Math.PI/2);
  for(const x of[-1,1])for(const y of[-1,1])b.als('metall').add(G.kug,'#4d5a66',x*.29,-.03+y*.2,.345,.025,.025,.02);wp.als('metall').add(G.rohr,'#9aa3ae',0,-.1,0,.025,.36,.025).als('lack').add(S,c2,0,.1,0,.09,.09,.09)}
 if(sp==='oma'){b.als('haut').add(S,c1,0,-.02,.02,.37,.38,.36).add(S,c1,0,-.05,.4,.06,.055,.06);for(const s of[-1,1])b.add(S,'#f0a08c',s*.21,-.13,.27,.075,.055,.05).als('metall').add(G.tor,'#c9962e',s*.15,.05,.39,.125,.125,.13).add(G.rohr,'#c9962e',s*.3,.07,.25,.014,.26,.014,Math.PI/2,0,s*.35).add(G.kug,'#ffe08a',s*.38,-.2,.02,.045,.05,.045).als('haut');b.als('metall').add(G.rohr,'#c9962e',0,.07,.4,.013,.07,.013,0,0,Math.PI/2);
  b.als('fell').add(S,c2,0,.08,-.09,.42,.4,.36);for(let i=0;i<9;i++){const a=(i/8-.5)*2.5;b.add(G.mit,c2,Math.sin(a)*.38,.27+Math.cos(a)*.05,.12+Math.cos(a)*.13,.115,.105,.1)}wp.als('fell').add(S,c2,0,-.04,-.1,.2,.18,.2).als('lack').add(G.rohr,'#c2447c',0,.0,-.1,.018,.6,.018,0,.3,1.25)}
 if(sp==='yeti'){b.add(S,c1,0,0,-.03,.43,.42,.38);for(let i=0;i<26;i++){const a=i/26*6.283,q=i%2;b.add(G.mit,c1,Math.sin(a)*(.39+q*.03),.0+Math.cos(a)*(.38+q*.03),.1-q*.09,.11,.13,.11)}b.als('haut').add(S,c2,0,-.04,.16,.3,.27,.24).add(S,'#5a93c4',0,-.05,.41,.07,.045,.04).als('fell');
  for(const s of[-1,1])b.als('haut').add(G.cone,'#efe2c2',s*.31,.42,-.04,.075,.28,.075,0,0,-s*.55).als('fell');for(const[x,r]of[[-.12,.3],[0,0],[.12,-.3]])wp.als('fell').add(G.cone,c1,x,-.1,.06,.09,.34,.08,.35,0,r)}
 if(sp==='schnecke'){b.als('haut').add(S,c1,0,-.05,0,.4,.38,.37).add(S,'#dfe9a6',0,-.17,.12,.32,.23,.27);for(const s of[-1,1])b.add(G.rohr,c1,s*.16,.33,.08,.055,.34,.055,0,0,-s*.12).add(S,c1,s*.19,.53,.07,.155,.165,.125).add(S,'#f2a59a',s*.25,-.1,.29,.06,.045,.04)}
 if(sp==='pinguin'){b.add(S,c1,0,.02,-.03,.41,.41,.38);for(const s of[-1,1])b.add(S,c2,s*.13,.04,.15,.19,.23,.22);b.add(S,c2,0,-.17,.13,.27,.2,.22).als('haut').add(G.cone,'#ff9a1f',0,-.08,.46,.1,.24,.075,Math.PI/2).als('fell');for(const s of[-1,1])b.add(S,'#ffb3a8',s*.25,-.1,.29,.055,.04,.03);for(const[x,r]of[[-.05,.4],[.05,-.3]])wp.als('fell').add(G.cone,c1,x,-.12,0,.05,.3,.05,-.3,0,r)}}
// Was hinten am Fahrer dran ist
export function ruecken(b,ch,G){const S=G.sph;
 if(ch.sp==='schnecke'){b.als('lack').add(G.fein,ch.c2,0,1.12,-.66,.3,.5,.5);for(const s of[-1,1])for(const[r,y,z]of[[.36,0,0],[.22,.03,.02],[.09,.05,.03]])b.add(G.tor,'#ffd9a0',s*(.31-r*.32),1.12+y,-.66+z,r,r,.22,0,Math.PI/2)}
 if(ch.sp==='drache')for(const s of[-1,1])b.als('haut').add(S,'#ff9a3c',s*.55,1.12,-.42,.42,.24,.03,0,s*.5,s*.5).add(G.rohr,ch.c1,s*.5,1.24,-.4,.035,.72,.035,0,s*.5,s*-1.0)}

/* ---------- Fahrzeuge ----------
   rad: [seitlich, längs, Grösse, Breite], zuerst die lenkenden Räder. feuer: Lage der Auspuffrohre. zwei: Zweirad, legt sich in die Kurve */
const VIER=[[.62,.72,1],[-.62,.72,1],[.64,-.7,1.18],[-.64,-.7,1.18]],ZWEI=(v,h,r,q=r)=>[[0,v,r],[0,h,q,1.35]];
const lampe=(b,G,x,y,z,r=.09)=>b.als('metall').add(G.ring,'#dfe4ea',x,y,z,r,r,r*1.5).als('glas').add(G.kug,'#fff7c9',x,y,z,r*.9,r*.9,r*.65);
const rohr=(b,G,x,y,z)=>b.als('metall').add(G.cyl,'#c3cad3',x,y,z+.21,.09,.42,.09,PI/2).add(G.ring,'#e8ecf1',x,y,z,.088,.088,.1).als('gummi').add(G.cyl,'#17191d',x,y,z-.005,.068,.02,.068,PI/2);
const lehne=(b,G,c='#30343c')=>b.als('stoff').add(G.rb,c,0,.72,-.52,.62,.6,.14,-.15);
const boden=(b,G)=>{b.als('metall').add(G.rb,'#30343c',0,.2,0,1.0,.1,1.7);for(const s of[-1,1])b.add(G.rohr,'#9aa3ae',s*.5,.27,.72,.035,.3,.035,0,0,PI/2).add(G.rohr,'#9aa3ae',s*.5,.29,-.7,.04,.3,.04,0,0,PI/2)};
const gabel=(b,G,z,r,oben=.95,zo=.45)=>{const u=.27*r,l=Math.hypot(oben-u,z-zo),a=Math.atan2(zo-z,oben-u);for(const s of[-1,1])b.als('metall').add(G.rohr,'#d5dbe2',s*.15,(oben+u)/2,(z+zo)/2,.03,l,.03,a)};
export const WAGEN={
kiste:{n:'Seifenkiste',t:'Vier Räder, ein Brett, kein Plan.',rad:VIER,feuer:[[-.27,.44,-1.24],[.27,.44,-1.24]],bau(b,k1,k2,G){
 b.als('lack').add(G.cap,k1,0,.36,.05,.42,.42,.24,PI/2).add(G.fein,k2,0,.44,1.0,.25,.19,.3).add(G.fein,k1,0,.36,.86,.46,.24,.42).add(G.rb,k2,0,.56,.55,.16,.06,.75,.14);boden(b,G);
 for(const s of[-1,1]){b.als('lack').add(G.cap,k2,s*.56,.34,-.05,.13,.26,.15,PI/2);rohr(b,G,s*.27,.44,-1.23);lampe(b,G,s*.3,.4,1.16);b.als('metall').add(G.rohr,'#c3cad3',s*.3,.86,-.6,.03,.62,.03).als('glas').add(G.kug,'#ff3524',s*.44,.5,-.93,.06,.05,.04);for(let i=0;i<3;i++)b.als('metall').add(G.ring,k2,s*.43,.36+i*.07,-.72,.07,.07,.09,PI/2)}
 b.als('metall').add(G.rohr,'#c3cad3',0,1.17,-.6,.03,.62,.03,0,0,PI/2).add(G.rohr,'#c3cad3',0,.24,1.24,.04,.86,.04,0,0,PI/2).add(G.rb,'#8e97a3',0,.42,-.92,.36,.24,.24);for(let i=0;i<4;i++)b.add(G.box,'#5f6873',0,.36+i*.05,-.92,.4,.018,.28);
 b.als('lack').add(G.rb,k1,0,.82,-.92,.07,.55,.42,-.25).add(G.rb,k2,0,1.08,-1.0,.62,.05,.26,-.12);lehne(b,G)}},
ruebli:{n:'Rüebliflitzer',t:'Ein Prachtstück aus dem Seeland.',rad:VIER,feuer:[[-.3,.34,-1.2],[.3,.34,-1.2]],bau(b,k1,k2,G){boden(b,G);
 b.als('haut').add(G.cone,'#ff7a1c',0,.45,.42,.5,2.1,.4,PI/2).add(G.fein,'#ff7a1c',0,.45,-.63,.5,.4,.36);for(const z of[-.45,.05,.55,.95]){const r=(1.47-z)/2.1;b.add(G.tor,'#dd5f0a',0,.45,z,.41*r*1.18,.33*r*1.18,.12)}
 for(let i=0;i<9;i++){const a=i/9*6.283;b.als('laub').add(G.cone,i%3?'#4caf3a':'#6cc24a',Math.cos(a)*.16,.6+Math.sin(a)*.12,-1.12,.07,.72,.05,-PI/2+Math.sin(a)*.45,0,Math.cos(a)*-.5)}
 for(const s of[-1,1]){b.als('lack').add(G.cap,k1,s*.56,.36,-.02,.15,.42,.17,PI/2).add(G.fein,k2,s*.56,.36,.36,.12,.13,.2);rohr(b,G,s*.3,.34,-1.19);lampe(b,G,s*.26,.56,.78,.085)}lehne(b,G,k1)}},
pfeil:{n:'Blitzpfeil',t:'Flach wie eine Omelette.',rad:[[.68,.86,1.05,1.3],[-.68,.86,1.05,1.3],[.68,-.76,1.22,1.55],[-.68,-.76,1.22,1.55]],feuer:[[-.14,.4,-1.2],[.14,.4,-1.2]],bau(b,k1,k2,G){boden(b,G);
 b.als('lack').add(G.rb,k1,0,.36,-.1,.56,.3,1.9).add(G.cone,k1,0,.36,1.12,.25,.86,.16,PI/2).add(G.rb,k2,0,.53,.62,.14,.05,.8,.16).add(G.rb,k2,0,.18,1.36,1.5,.05,.3).add(G.rb,k1,0,.24,1.28,1.3,.04,.16,-.25);
 for(const s of[-1,1]){b.add(G.rb,k1,s*.74,.25,1.36,.05,.2,.36).add(G.rb,k1,s*.42,.38,-.3,.34,.3,.95).add(G.rb,k2,s*.42,.545,-.3,.2,.03,.8).als('gummi').add(G.rb,'#17191d',s*.42,.38,.2,.24,.18,.04).als('lack').add(G.rb,k1,s*.62,1.0,-1.16,.05,.4,.46).als('metall').add(G.rohr,'#30343c',s*.2,.75,-1.05,.035,.56,.035);rohr(b,G,s*.14,.4,-1.19)}
 b.als('lack').add(G.rb,k2,0,1.08,-1.18,1.22,.05,.32,-.15).add(G.rb,k1,0,.94,-1.1,1.22,.04,.2,-.1).add(G.fein,k1,0,.86,-.66,.22,.26,.36).als('gummi').add(G.cyl,'#17191d',0,.98,-.4,.12,.1,.1,PI/2);lehne(b,G)}},
muni:{n:'Muni Traktor',t:'Zieht alles, sogar an anderen vorbei.',rad:[[.56,.86,1.05],[-.56,.86,1.05],[.7,-.62,1.95,1.5],[-.7,-.62,1.95,1.5]],feuer:[[-.22,.5,-1.12],[.22,.5,-1.12]],bau(b,k1,k2,G){b.als('metall').add(G.rb,'#30343c',0,.32,.05,.5,.22,1.9).add(G.rohr,'#9aa3ae',0,.29,.86,.05,1,.05,0,0,PI/2).add(G.rohr,'#9aa3ae',0,.52,-.62,.07,1.3,.07,0,0,PI/2);
 b.als('lack').add(G.rb,k1,0,.64,.92,.54,.42,.86).add(G.rb,k2,0,.86,.92,.2,.05,.84).als('metall').add(G.rb,'#e6ebf0',0,.62,1.36,.42,.34,.06);for(let i=0;i<4;i++)b.als('gummi').add(G.box,'#22252b',0,.5+i*.08,1.4,.34,.025,.02);
 for(const s of[-1,1]){lampe(b,G,s*.33,.76,1.24,.1);b.als('lack').add(G.rb,k1,s*.7,1.12,-.62,.44,.07,.66).add(G.rb,k1,s*.7,.98,-.24,.44,.06,.36,.95).add(G.rb,k1,s*.7,.98,-1.0,.44,.06,.36,-.95).add(G.cone,'#efe2b8',s*.2,.96,1.3,.055,.24,.055,.7,0,-s*.5);rohr(b,G,s*.22,.5,-1.11)}
 b.als('metall').add(G.rohr,'#3a3f47',.2,1.12,.84,.05,.62,.05).add(G.rohr,'#c3cad3',.2,1.46,.82,.062,.14,.062,-.4).als('lack').add(G.rb,k2,0,.5,-.3,.7,.1,.8);lehne(b,G,k1)}},
wanne:{n:'Badwanne',t:'Sauber durch jede Kurve.',rad:VIER,feuer:[[-.27,.32,-1.22],[.27,.32,-1.22]],bau(b,k1,k2,G){boden(b,G);
 b.als('lack').add(G.fein,'#f7fbff',0,.56,-.02,.56,.36,1.12).add(G.tor,'#ffffff',0,.68,-.02,.5,1.02,.32,PI/2).add(G.tor,k1,0,.46,-.02,.505,1.03,.22,PI/2);
 for(const s of[-1,1]){for(const z of[-.6,.6])b.als('metall').add(G.sph,'#e0ab35',s*.36,.24,z,.09,.12,.12);rohr(b,G,s*.27,.32,-1.21);b.als('metall').add(G.cyl8,'#e0ab35',s*.14,.86,.93,.07,.05,.07)}
 b.add(G.rohr,'#e0ab35',0,.86,.98,.04,.36,.04).add(G.rohr,'#e0ab35',0,1.02,.88,.04,.24,.04,PI/2).add(G.rohr,'#e0ab35',.38,1.25,-.92,.03,1.3,.03).add(G.rohr,'#e0ab35',.3,1.9,-.86,.03,.26,.03,.5,0,1.1).add(G.cone,'#e0ab35',.18,1.88,-.78,.14,.12,.14);
 for(const[x,y,z,r]of[[-.34,.73,-.55,.17],[-.2,.79,-.76,.15],[.12,.76,-.8,.18],[.36,.74,-.5,.15],[-.36,.72,.1,.13],[.37,.72,.15,.14],[-.24,.73,.62,.15],[.26,.72,.6,.13]])b.als('schnee').add(G.mit,'#ffffff',x,y,z,r,r*.8,r);
 b.als('lack').add(G.sph,'#ffd23d',0,.83,.66,.13,.1,.16).add(G.sph,'#ffd23d',0,.97,.74,.085,.085,.085).add(G.cone,'#ff8a1c',0,.96,.84,.035,.09,.025,PI/2).add(G.kug,'#17191d',.05,.99,.8,.014,.014,.014).add(G.kug,'#17191d',-.05,.99,.8,.014,.014,.014).als('stoff').add(G.rb,k2,.46,.72,-.2,.2,.05,.34)}},
rakete:{n:'Raketli',t:'Bodenhaftung nach Lust und Laune.',rad:VIER,feuer:[[-.13,.5,-1.3],[.13,.5,-1.3]],bau(b,k1,k2,G){boden(b,G);
 b.als('lack').add(G.fein,k1,0,.5,.05,.42,.36,1.35).add(G.fein,k2,0,.5,.98,.265,.23,.48).als('metall').add(G.tor,'#e8ecf1',0,.5,.74,.36,.31,.2).add(G.cone,'#5f6873',0,.5,-1.12,.32,.42,.3,PI/2).add(G.tor,'#c3cad3',0,.5,-1.3,.27,.26,.25);
 for(const s of[-1,1]){b.als('lack').add(G.rb,k2,s*.58,.44,-.86,.5,.06,.62,0,s*.35).add(G.rb,k1,s*.82,.5,-1.0,.06,.3,.52).als('metall').add(G.tor,'#e8ecf1',s*.395,.58,.34,.11,.11,.14,0,PI/2).als('glas').add(G.sph,'#a9e6fb',s*.385,.58,.34,.04,.1,.1)}
 b.als('lack').add(G.rb,k2,0,.98,-.98,.06,.62,.5,-.3).als('glas').add(G.sph,'#a9e6fb',0,.8,.6,.24,.17,.05,-.55);lehne(b,G)}},
schlitten:{n:'Hornschlitten',t:'Im Sommer mit Rädern dran.',rad:VIER,feuer:[[-.27,.3,-1.2],[.27,.3,-1.2]],bau(b,k1,k2,G){boden(b,G);
 for(const s of[-1,1]){b.als('holz').add(G.cap,'#a5642f',s*.42,.4,-.05,.065,.52,.065,PI/2).add(G.arc,'#a5642f',s*.42,.78,1.02,.38,.38,.3,0,PI/2,0,0).add(G.rohr,'#a5642f',s*.42,.98,1.42,.05,.44,.05,-.12).als('metall').add(G.kug,'#e0ab35',s*.42,1.24,1.4,.08,.08,.08);for(const z of[-.8,-.1,.55])b.als('holz').add(G.rohr,'#7a4a28',s*.4,.5,z,.04,.24,.04);rohr(b,G,s*.27,.3,-1.19);b.als('lack').add(G.rb,k1,s*.44,.76,-.35,.07,.34,.95).als('metall').add(G.kug,'#ffd66b',s*.44,.56,.75,.06,.06,.06)}
 for(let i=0;i<7;i++)b.als('holz').add(G.rb,i%2?'#c98a4e':'#b87a40',0,.62,-.98+i*.3,.94,.07,.24);b.add(G.rohr,'#7a4a28',0,.98,1.4,.045,.86,.045,0,0,PI/2).als('stoff').add(G.rb,k2,0,.68,-.35,.8,.08,.8).add(G.rb,k1,0,.7,-.35,.82,.08,.16);lampe(b,G,0,1.1,1.42,.1);lehne(b,G,k2)}},
gondel:{n:'Gondeli',t:'Vom Seil gesprungen und weitergerollt.',rad:VIER,feuer:[[-.27,.3,-1.16],[.27,.3,-1.16]],bau(b,k1,k2,G){boden(b,G);
 b.als('lack').add(G.rb,k1,0,.5,0,.98,.56,2.0).add(G.rb,k2,0,.52,0,1.0,.12,2.02).als('glas').add(G.rb,'#a9e6fb',0,.86,.86,.74,.3,.05,-.35).als('metall').add(G.rohr,'#dfe4ea',0,1.02,.8,.03,.78,.03,0,0,PI/2);
 for(const s of[-1,1]){lampe(b,G,s*.32,.42,1.0,.1);rohr(b,G,s*.27,.3,-1.15);b.als('lack').add(G.rb,k1,s*.45,.82,-.55,.07,.14,.9).als('metall').add(G.rohr,'#dfe4ea',s*.28,1.28,-.86,.035,1.1,.035,0,0,s*.25).als('stoff').add(G.cap,'#f4e3b0',s*.54,.72,-.45,.035,.34,.035,PI/2)}
 b.als('metall').add(G.rohr,'#c3cad3',0,1.98,-.86,.045,.34,.045).add(G.rb,'#8e97a3',0,2.16,-.86,.1,.1,.62);for(const z of[-1.08,-.64])b.als('gummi').add(G.cyl,'#23262c',0,2.26,z,.1,.09,.1,0,0,PI/2).als('metall').add(G.cyl,'#e0ab35',0,2.26,z,.045,.12,.045,0,0,PI/2);lehne(b,G)}},
alphorn:{n:'Alphorn Express',t:'Man hört ihn drei Täler weit.',rad:VIER,feuer:[[-.27,.36,-1.2],[.27,.36,-1.2]],bau(b,k1,k2,G){boden(b,G);
 b.als('holz').add(G.cap,'#a5642f',0,.42,-.25,.36,.9,.3,PI/2).add(G.cone,'#c98a4e',0,.5,.86,.52,1.3,.44,-PI/2).add(G.tor,'#7a4a28',0,.5,1.49,.45,.38,.36).als('gummi').add(G.cyl,'#3a2314',0,.5,1.505,.42,.03,.35,PI/2);for(const z of[-.8,-.3,.42]){const r=z>0?.27:.36;b.als('metall').add(G.tor,'#e0ab35',0,z>0?.46:.42,z,r,r*.86,.16)}
 for(const s of[-1,1]){b.als('lack').add(G.cap,k1,s*.54,.38,-.05,.16,.5,.18,PI/2).add(G.sph,k2,s*.62,.42,.1,.12,.12,.12);for(let i=0;i<5;i++){const a=i/5*6.283;b.add(G.kug,'#ffffff',s*.71,.42+Math.sin(a)*.09,.1+Math.cos(a)*.09,.03,.05,.05)}rohr(b,G,s*.27,.36,-1.19);lampe(b,G,s*.5,.72,.92,.085)}
 b.als('stoff').add(G.rb,k2,0,.95,-.9,.5,.4,.05,-.2).add(G.rb,k1,0,.95,-.93,.14,.41,.05,-.2);lehne(b,G,k1)}},
toeffli:{n:'Töffli',t:'Frisiert, aber pssst.',zwei:1,rad:ZWEI(.98,-.86,1.25),feuer:[[-.24,.34,-1.16],[.24,.34,-1.16]],bau(b,k1,k2,G){gabel(b,G,.98,1.25);
 b.als('lack').add(G.cap,k1,0,.62,.2,.17,.42,.15,PI/2-.2).add(G.rb,k2,0,.64,.2,.36,.06,.4,-.2).add(G.arc,k1,0,.34,.98,.42,.42,.5,0,PI/2,0).add(G.arc,k1,0,.34,-.86,.42,.42,.6,0,PI/2,0).als('metall').add(G.rb,'#8e97a3',0,.4,.02,.3,.3,.36).add(G.cyl,'#c3cad3',0,.42,.02,.13,.36,.13,0,0,PI/2).add(G.rohr,'#c3cad3',0,.42,-.45,.035,.85,.035,PI/2).add(G.rb,'#5f6873',0,.86,-.98,.4,.04,.44);
 for(const s of[-1,1])rohr(b,G,s*.24,.34,-1.15);lampe(b,G,0,.88,.72,.13);b.als('stoff').add(G.rb,'#30343c',0,.66,-.4,.38,.13,.62).als('lack').add(G.rb,k2,0,1.02,-.98,.42,.28,.4).add(G.rb,k1,0,1.17,-.98,.44,.05,.42)}},
roller:{n:'Schnurrli',t:'Parkiert überall, fährt überall.',zwei:1,rad:ZWEI(.92,-.76,1.1),feuer:[[-.26,.32,-1.1],[.26,.32,-1.1]],bau(b,k1,k2,G){gabel(b,G,.92,1.1,.9,.6);
 b.als('lack').add(G.rb,k1,0,.62,.64,.62,.66,.1,-.28).add(G.rb,k2,0,.64,.7,.12,.62,.08,-.28).add(G.fein,k1,0,.4,.92,.2,.26,.36).add(G.rb,k1,0,.24,.15,.46,.09,.9).add(G.fein,k1,0,.5,-.66,.35,.34,.58).add(G.fein,k2,0,.46,-1.08,.17,.14,.16);for(const s of[-1,1]){b.als('lack').add(G.fein,k2,s*.3,.46,-.66,.08,.17,.3).als('metall').add(G.rohr,'#c3cad3',s*.34,1.04,.5,.018,.36,.018,0,0,-s*.5).add(G.cyl,'#dfe4ea',s*.43,1.22,.5,.1,.03,.1,PI/2);rohr(b,G,s*.26,.32,-1.09)}
 lampe(b,G,0,.98,.62,.13);b.als('glas').add(G.sph,'#a9e6fb',0,1.07,.68,.24,.15,.03,-.45).als('stoff').add(G.rb,'#7a4a28',0,.76,-.45,.42,.13,.76)}},
chopper:{n:'Donnerhobel',t:'Lange Gabel, langer Bart.',zwei:1,rad:ZWEI(1.25,-.78,1.15,1.45),feuer:[[-.3,.3,-1.3],[.3,.3,-1.3]],bau(b,k1,k2,G){gabel(b,G,1.25,1.15,1.0,.4);
 b.als('lack').add(G.fein,k1,0,.66,.22,.24,.18,.4,.2).add(G.fein,k2,0,.71,.24,.1,.16,.36,.2).add(G.arc,k1,0,.42,-.78,.47,.47,.9,0,PI/2,0).als('metall').add(G.rb,'#5f6873',0,.36,.05,.32,.34,.46);for(const z of[-.08,.16])b.add(G.cyl,'#dfe4ea',0,.5,z,.12,.3,.12,z>0?.35:-.35);
 for(const s of[-1,1]){b.als('metall').add(G.rohr,'#e8ecf1',s*.3,.3,-.6,.06,1.35,.06,PI/2).add(G.rohr,'#e8ecf1',s*.3,.42,-.45,.05,1.0,.05,PI/2);rohr(b,G,s*.3,.3,-1.29);b.add(G.rohr,'#dfe4ea',s*.18,1.02,-.95,.03,.76,.03,-.15)}
 lampe(b,G,0,.86,.72,.14);b.als('stoff').add(G.rb,'#30343c',0,.62,-.34,.44,.14,.6).add(G.rb,k2,0,1.22,-1.0,.36,.34,.1,-.15)}}};
