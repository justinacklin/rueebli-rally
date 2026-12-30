/* Handy als Lenkrad, gedacht für den Tesla: das Auto zeigt das Spiel, das Handy lenkt durch Kippen.
   Webseiten kommen im Tesla nicht an das echte Lenkrad und die Pedale, darum dieser Weg.
   Das Handy öffnet lenkrad.html über einen QR Code. Verbindung wie beim Online Spiel: direkt über PeerJS, sonst über netz.js.
   Für das Spiel sieht das Handy aus wie ein normaler Controller, siehe pad().
   Vom Handy: {s:[['L',lenken,hoch und runter beim Item,hoch und runter beim Gas,Knöpfe als Bits]]}, {m:'hi'}, {m:'aus'}. Zum Handy: {m:'z',z:'r' Rennen oder 'm' Menü}, {m:'v',ms}, {m:'weg'} */
export function Lenkrad(D){
const{$,toast}=D,STILL=700,WEG=3500;
let code=null,peer=null,umweg=null,akt=null,wer=null,zeit=0,da=false,werte=[0,0,0,0],stand='',standT=0,beat=0,tok=null;
const merk={get(){try{return sessionStorage.getItem('rr_lenk')}catch{return null}},set(v){try{v?sessionStorage.setItem('rr_lenk',v):sessionStorage.removeItem('rr_lenk')}catch{}}};
const neuerCode=()=>Array.from(crypto.getRandomValues(new Uint8Array(10)),x=>'ABCDEFGHJKMNPQRSTUVWXYZ23456789'[x%31]).join('');
const melde=t=>{$('lkStand').textContent=t};
const zahl=(x,a=1)=>Math.max(-a,Math.min(a,+x||0));
const an=(c,m)=>{try{c?.open&&c.send(m)}catch{}};
function rein(id,c,m){if(!m)return;
 if(m.m==='hi'){if(wer!==id){if(akt)an(akt,{m:'weg'});wer=id;akt=c}else akt=c;zeit=performance.now();stand='';if(!da){da=true;melde('Verbunden!');toast('Handy verbunden');D.verbunden();setTimeout(()=>{if(da)$('lenk').hidden=true},1100)}return}
 if(id!==wer)return;zeit=performance.now();
 if(m.m==='aus')return trennen();
 const s=m.s?.[0];if(Array.isArray(s)&&s[0]==='L')werte=[zahl(s[1]),zahl(s[2]),zahl(s[3]),s[4]|0]}
function trennen(){if(!da)return;da=false;wer=null;akt=null;werte=[0,0,0,0];melde('Warte auf dein Handy …');toast('Handy getrennt');D.getrennt()}
async function start(){if(tok)return;const t=tok={};code=merk.get()||neuerCode();merk.set(code);melde('Verbindung wird vorbereitet …');
 clearInterval(beat);beat=setInterval(takt,100);
 let fehler=null;await Promise.all([D.loadPeer().catch(e=>fehler=e),D.loadNetz()]);if(tok!==t)return;
 const bereit=()=>{if(tok===t&&!da)melde('Warte auf dein Handy …')};
 if(D.canRelay())umweg=Netz.host('lenk'+code,(i,c)=>c.on('data',m=>rein('u'+i,c,m)),bereit);
 else if(fehler)return melde('Keine Verbindung zum Internet. Versuch es nochmals.');
 if(fehler)return;
 const auf=()=>{if(tok!==t)return;const p=peer=new Peer(D.PRE+'lenk-'+code,D.peerOpts());p.on('open',bereit);
  p.on('error',e=>{if(e.type==='unavailable-id'&&peer===p){p.destroy();setTimeout(auf,2500)}}); // nach dem Neuladen ist die alte Kennung noch kurz belegt
  p.on('disconnected',()=>{if(peer===p&&!p.destroyed)setTimeout(()=>{try{p.reconnect()}catch{}},1500)});
  p.on('connection',c=>{c.on('data',m=>rein(c.peer,c,m));c.on('close',()=>{if(c.peer===wer)trennen()})})};auf()}
function stopp(){tok=null;clearInterval(beat);an(akt,{m:'weg'});trennen();merk.set(null);const p=peer,u=umweg;peer=umweg=null;setTimeout(()=>{try{p?.destroy()}catch{}try{u?.stop()}catch{}},300)}
function takt(){const j=performance.now();if(!da)return;if(j-zeit>WEG)return trennen();const z=D.imRennen()?'r':'m';if(z!==stand||j-standT>1000){stand=z;standT=j;an(akt,{m:'z',z})}}
async function zeig(){$('lenk').hidden=false;$('lkAus').hidden=!da;start();
 if(!window.qrcode)await new Promise(ok=>{const s=document.createElement('script');s.src='qr.js?v=1';s.onload=s.onerror=ok;document.head.append(s)});
 const u=new URL('lenkrad.html',location.href),alt=new URLSearchParams(location.search);for(const k of['server','broker'])if(alt.get(k))u.searchParams.set(k,alt.get(k));u.hash=code;
 if(window.qrcode){const q=qrcode(0,'M');q.addData(u.href);q.make();$('lkQr').innerHTML=q.createSvgTag({cellSize:4,margin:16,scalable:true})}else $('lkQr').textContent=u.href;if(da)melde('Verbunden!')}
if(merk.get())start(); // Seite neu geladen: dasselbe Handy findet von selbst zurück
return{zeig,stopp,get da(){return da},vib(ms){if(da)an(akt,{m:'v',ms})},
 pad(){if(!da)return null;const j=performance.now(),[s,y,g,b]=j-zeit>STILL?[0,0,0,0]:werte,ay=y||(D.gleitet()?g:0);
  return{id:'Handy Lenkrad',index:-1,connected:true,timestamp:zeit,axes:[s,ay,0,0],buttons:Array.from({length:17},(_,i)=>({pressed:!!(b>>i&1),value:b>>i&1}))}}}}
