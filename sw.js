/* Zwischenspeicher für Kario Kart 8.
   Alles mit ?v= in der Adresse (Skripte, Bilder, Lieder, Geräusche) kommt sofort aus dem Speicher des Browsers.
   Ist die Datei älter als eine halbe Stunde, fragt der Browser im Hintergrund nach, ob sie sich geändert hat, und legt die neue für den nächsten Besuch ab.
   Eine neue Zahl hinter ?v= gilt wie bisher sofort.
   index.html und alles ohne ?v= geht immer direkt zum Server, damit Login, Spielstand und neue Versionen sofort gelten. */
const NAME='kk-dateien-1',FRISCH=30*60*1000,zuletzt=new Map(); // FRISCH: so lange gilt eine Datei ohne Nachfragen
self.addEventListener('install',()=>self.skipWaiting());
self.addEventListener('activate',e=>e.waitUntil((async()=>{for(const k of await caches.keys())if(k!==NAME&&k.startsWith('kk-'))await caches.delete(k);await self.clients.claim()})()));
// Holt die Datei vom Server und legt sie ab. Scheitert das Ablegen (Speicher voll, privates Fenster), kommt die Antwort trotzdem im Spiel an
async function holen(req,c){const r=await fetch(req.url,{cache:'no-cache',credentials:'same-origin'});
 if(c&&r.ok&&r.status===200&&r.type==='basic')try{const h=new Headers(r.headers);h.set('x-kk-zeit',Date.now());await c.put(req.url,new Response(await r.clone().blob(),{status:200,headers:h}));
  // ältere Versionen derselben Datei entfernen
  const u=new URL(req.url);for(const k of await c.keys(u.origin+u.pathname,{ignoreSearch:true}))if(k.url!==req.url)c.delete(k)}catch{}
 return r}
self.addEventListener('fetch',e=>{const req=e.request;if(req.method!=='GET'||req.headers.has('range'))return;
 const u=new URL(req.url);if(u.origin!==location.origin||!u.searchParams.has('v')||req.mode==='navigate')return;
 e.respondWith((async()=>{let c=null,da;try{c=await caches.open(NAME);da=await c.match(req.url)}catch{}
  if(da){const t=Date.now();if(t-Math.max(zuletzt.get(req.url)||0,+da.headers.get('x-kk-zeit')||0)>FRISCH){zuletzt.set(req.url,t);e.waitUntil(holen(req,c).catch(()=>{}))}return da}
  zuletzt.set(req.url,Date.now());try{return await holen(req,c)}catch{return fetch(req)}})())});
// Erster Besuch: die Seite hat schon alles geladen, bevor dieser Speicher bereit war. Sie nennt die Dateien, und sie werden hier nachgetragen
self.addEventListener('message',e=>{const L=e.data?.fuellen;if(!Array.isArray(L))return;e.waitUntil((async()=>{const c=await caches.open(NAME);
 for(const url of L.slice(0,400))try{const u=new URL(url);if(u.origin!==location.origin||!u.searchParams.has('v')||await c.match(url))continue;zuletzt.set(url,Date.now());await holen({url},c)}catch{}})())});
