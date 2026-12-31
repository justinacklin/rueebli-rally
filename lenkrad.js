/* Handy als Lenkrad, gedacht für den Tesla: das Auto zeigt das Spiel, das Handy lenkt durch Kippen.
   Webseiten kommen im Tesla nicht an das echte Lenkrad und die Pedale, darum dieser Weg.
   Das Handy öffnet lenkrad.html über einen QR Code. Verbindung wie beim Online Spiel: direkt über PeerJS, sonst über netz.js.
   Für das Spiel sieht jedes Handy aus wie ein normaler Controller, siehe pad(). Mehrere Handys teilen sich denselben QR Code:
   im Splitscreen belegt jedes einen Platz (sofa.js), allein fährt das Handy, das zuletzt im Menü gedrückt hat (haupt).
   Vom Handy: {s:[['L',lenken,hoch und runter beim Item,Neigung nach vorne in Grad,Knöpfe als Bits]]}, {m:'hi',i:eigene Kennung}, {m:'aus'}, {m:'qr'} QR Code gross zeigen oder schliessen.
   Bit 16 ist das Schütteln: löst nur einen Stunt aus, nie einen Hüpfer oder Drift.
   Bit 17: Automatik, das Spiel gibt selber Gas. Bit 18: Item Knopf gerade gedrückt, ohne die Wartezeit fürs Halten (Startboost, Vorspann überspringen).
   Zum Handy: {m:'z',z:'r' Rennen oder 'm' Menü,p:Platz im Splitscreen,f:Farbe,w:Item (0 keines, 1 eines, 2 lässt sich hinten halten, 3 hängt hinten),q:QR Code ist offen,s:Countdown läuft}, {m:'v',ms}, {m:'weg'} */
export function Lenkrad(D){
const{$,toast}=D,STILL=700,WEG=3500,MAX=8,TASTEN=0x1ffff,H=new Map(),von=new Map(); // H: Kennung zu Handy, von: Verbindung zu Kennung
let code=null,peer=null,umweg=null,haupt=null,beat=0,tok=null;
const merk={get(){try{return sessionStorage.getItem('rr_lenk')}catch{return null}},set(v){try{v?sessionStorage.setItem('rr_lenk',v):sessionStorage.removeItem('rr_lenk')}catch{}}};
const neuerCode=()=>Array.from(crypto.getRandomValues(new Uint8Array(10)),x=>'ABCDEFGHJKMNPQRSTUVWXYZ23456789'[x%31]).join('');
const melde=t=>{$('lkStand').textContent=t},stand=()=>{melde(!H.size?'Warte auf dein Handy …':H.size===1?'Verbunden!':H.size+' Handys verbunden');$('lkAus').hidden=!H.size};
const zahl=(x,a=1)=>Math.max(-a,Math.min(a,+x||0));
const an=(c,m)=>{try{c?.open&&c.send(m)}catch{}};
function rein(key,c,m){if(!m)return;const j=performance.now();
 if(m.m==='hi'){const id=/^[a-z0-9]{6,20}$/.test(m.i)?m.i:key;let h=H.get(id);if(h)von.delete(h.key);else{if(H.size>=MAX)return an(c,{m:'weg'});H.set(id,h={id,w:[0,0,0,0],b:0,zu:0,tipp:0,n:null,neu:true})}
  Object.assign(h,{c,key,zeit:j,sicht:'',sichtT:0});von.set(key,id);if(h.da)return;h.da=true;haupt=id;stand();toast('Handy verbunden');D.verbunden(id);setTimeout(()=>{if(H.size&&D.genug(H.size))$('lenk').hidden=true},1100);return}
 const h=H.get(von.get(key));if(!h)return;h.zeit=j;
 if(m.m==='aus')return trennen(h);
 if(m.m==='qr'){if(offen())zu();else if(!D.imRennen())zeig();return}
 const s=m.s?.[0];if(!Array.isArray(s)||s[0]!=='L')return;const alt=h.w,p=zahl(s[3],180);h.w=[zahl(s[1]),zahl(s[2]),p,s[4]|0];h.tipp|=h.w[3]&~alt[3];if(h.w[3]&TASTEN&~alt[3]&&!D.imRennen())haupt=h.id;
 // Normale Haltung: läuft am Boden langsam mit und steht im Gleitflug fest, dort zählt der Unterschied dazu
 if(h.n===null)h.n=p;else if(!D.gleitet(h.id))h.n+=(p-h.n)*Math.min(1,(j-h.nT)/900);h.nT=j}
function trennen(h){if(H.get(h.id)!==h)return;H.delete(h.id);von.delete(h.key);const war=haupt===h.id;if(war)haupt=H.keys().next().value||null;stand();toast('Handy getrennt');D.getrennt(war)}
async function start(){if(tok)return;const t=tok={};code=merk.get()||neuerCode();merk.set(code);melde('Verbindung wird vorbereitet …');
 clearInterval(beat);beat=setInterval(takt,100);
 let fehler=null;await Promise.all([D.loadPeer().catch(e=>fehler=e),D.loadNetz()]);if(tok!==t)return;
 const bereit=()=>{if(tok===t)stand()};
 if(D.canRelay())umweg=Netz.host('lenk'+code,(i,c)=>c.on('data',m=>rein('u'+i,c,m)),bereit);
 else if(fehler){tok=null;clearInterval(beat);return melde('Keine Verbindung zum Internet. Versuch es nochmals.')}
 if(fehler)return;
 const auf=()=>{if(tok!==t)return;const p=peer=new Peer(D.PRE+'lenk-'+code,D.peerOpts());p.on('open',bereit);
  p.on('error',e=>{if(e.type==='unavailable-id'&&peer===p){p.destroy();setTimeout(auf,2500)}}); // nach dem Neuladen ist die alte Kennung noch kurz belegt
  p.on('disconnected',()=>{if(peer===p&&!p.destroyed)setTimeout(()=>{try{p.reconnect()}catch{}},1500)});
  p.on('connection',c=>{c.on('data',m=>rein(c.peer,c,m));c.on('close',()=>{const h=c.label==='main'&&H.get(von.get(c.peer));if(h)trennen(h)})})};auf()}
function stopp(){tok=null;clearInterval(beat);for(const h of[...H.values()]){an(h.c,{m:'weg'});trennen(h)}merk.set(null);const p=peer,u=umweg;peer=umweg=null;setTimeout(()=>{try{p?.destroy()}catch{}try{u?.stop()}catch{}},300)}
let taktT=0,bildR=false,abT=0,abN=0;
/* Automatik: nach dem Start immer Gas, ausser beim Bremsen. Im Countdown zählt der Item Knopf als Gas: einmal bei der 2 drücken genügt, nochmals drücken setzt neu an */
function automatik(h){const ph=D.phase(h.id),it=!!(h.b>>18&1),neu=it&&!h.itA;h.itA=it;let g;
 if(ph==='flug'){g=it;h.vor=false}else if(ph==='start'){g=h.vor&&!neu||neu&&!h.vor;if(neu)h.vor=true}else{g=!(h.b&1);h.vor=false}
 if(ph!=='los')h.b&=~16;if(performance.now()<abT||abN<4)g=false; // nach einer Pause kurz loslassen, sonst gilt das Gas als noch vom Menü gedrückt
 h.b=g?h.b|2:h.b&~2}
function takt(){const j=performance.now(),steh=j-taktT;taktT=j;if(steh>1500)for(const h of H.values())h.zeit+=steh; // das Spiel selbst stand still, zum Beispiel beim Laden: die Handys können nichts dafür
 for(const h of[...H.values()]){if(j-h.zeit>WEG){trennen(h);continue}const[p,f]=D.platz(h.id),z=D.imRennen()?'r':'m',w=D.ware(h.id),q=offen()?1:0,s=z==='r'&&D.phase(h.id)==='start'?1:0,k=z+p+w+q+s;if(k!==h.sicht||j-h.sichtT>1000){h.sicht=k;h.sichtT=j;an(h.c,{m:'z',z,p,f,w,q,s})}}}
// Der QR Code als Bild: gross im Fenster, klein beim Mitmachen im Splitscreen. qr() gibt ihn sofort oder '' und ruft fertig(), sobald er da ist
let bildZu='',svg='';const offen=()=>!$('lenk').hidden,zu=()=>{$('lenk').hidden=true};
function qr(fertig){start();if(bildZu===code&&svg)return svg;
 const mach=()=>{const u=new URL('lenkrad.html',location.href),alt=new URLSearchParams(location.search);for(const k of['server','broker'])if(alt.get(k))u.searchParams.set(k,alt.get(k));u.hash=code;
  bildZu=code;if(!window.qrcode)return svg=`<small>${u.href.replace(/&/g,'&amp;')}</small>`;const q=qrcode(0,'M');q.addData(u.href);q.make();return svg=q.createSvgTag({cellSize:4,margin:16,scalable:true})};
 if(window.qrcode)return mach();const s=document.createElement('script');s.src='qr.js?v=1';s.onload=s.onerror=()=>{mach();fertig()};document.head.append(s);return''}
function zeig(){$('lenk').hidden=false;if(tok)stand();const f=()=>{$('lkQr').innerHTML=svg};if(qr(f))f()}
if(merk.get())start(); // Seite neu geladen: dasselbe Handy findet von selbst zurück
return{zeig,stopp,qr,get da(){return H.size>0},ids:()=>[...H.keys()],
 bild(){const r=D.imRennen();if(r!==bildR){bildR=r;abT=performance.now()+250;abN=0;for(const h of H.values()){h.zu=r?0:h.w[3]&TASTEN;h.tipp=0}} // Pause: noch gehaltenes Gas wäre im Menü «Zurück» und liesse gleich weiterfahren
  abN++;for(const h of H.values()){h.zu&=h.w[3];h.b=(h.w[3]|h.tipp)&~h.zu;h.tipp=0;
   if(offen()){if(h.b&3)zu();h.zu|=h.b&TASTEN;h.b=0}else if(r&&h.b>>17&1)automatik(h)}}, // Fenster mit dem QR Code: OK oder Zurück schliesst es, sonst geht nichts durch. Einmal pro Bild: ein kurzer Tipp geht auch bei einem Ruckler nicht verloren
 neu(id){const h=H.get(id),n=!!h?.neu;if(h)h.neu=false;return n}, // frisch verbunden: nimmt im Splitscreen von selbst Platz
 pad(id=haupt){const h=H.get(id);if(!h)return null;const j=performance.now(),[s,y,p]=j-h.zeit>STILL?[0,0,h.n]:h.w,b=j-h.zeit>STILL?0:h.b,ay=y||(D.gleitet(h.id)?zahl((h.n-p)/22):0); // nach vorne gekippt: Nase runter
  return{id:'Handy Lenkrad',index:-1,connected:true,timestamp:h.zeit,axes:[s,ay,0,0],buttons:Array.from({length:17},(_,i)=>({pressed:!!(b>>i&1),value:b>>i&1})),vibrationActuator:{playEffect(_,o){an(h.c,{m:'v',ms:o.duration})}}}}}}
