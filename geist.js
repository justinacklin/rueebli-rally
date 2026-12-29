/* Geist im Zeitfahren: zeichnet die eigene Fahrt auf und zeigt beim nächsten Versuch die Bestzeit als durchsichtiges Kart.
   Er fährt nur mit, stösst niemanden an und nimmt nichts weg. Gespeichert wird je Strecke, Runden und Tempo die schnellste Fahrt (rr_geist_<id>),
   höchstens MAX Stück, die ältesten fallen weg. Eine Aufnahme sind ganze Zahlen, N je Zeitpunkt, HZ Zeitpunkte pro Sekunde. */
const HZ=8,N=16,MAX=40,V=1;
export function Geist(D){
const{THREE,Kart,kartModel,look,store,cleanChar,fmt}=D,klemm=x=>Math.max(-32767,Math.min(32767,Math.round(x)));
const packe=a=>{const b=new Uint8Array(Int16Array.from(a).buffer);let s='';for(let i=0;i<b.length;i+=4096)s+=String.fromCharCode(...b.subarray(i,i+4096));return btoa(s)};
const lies=s=>{const t=atob(s),b=new Uint8Array(t.length);for(let i=0;i<t.length;i++)b[i]=t.charCodeAt(i);return new Int16Array(b.buffer,0,Math.floor(b.length/2/N)*N)};
const punkt=k=>[k.pos.x*20,k.pos.y*20,k.pos.z*20,k.fwd.x*3e4,k.fwd.y*3e4,k.fwd.z*3e4,k.up.x*3e4,k.up.y*3e4,k.up.z*3e4,k.slip*1e4,k.u*20,k.lat*100,k.h*100,k.steer*1e4,k.v*100,(k.air?1:0)|(k.glide?2:0)|(k.drift+1)<<2|(k.boostT>0?16:0)|(k.ab?32:0)|(k.trick>0?64:0)].map(klemm);
// Aufnahmen von vor der Glättung der Strecken (28.12.2026): mit Ort auf der Bahn, Seite und Höhe auf die neue Fahrbahn setzen
function setzeAuf(tr,a){const V=THREE.Vector3,o={c:new V,T:new V,N:new V,B:new V},p=new V;for(let A=0;A<a.length;A+=N){if(a[A+15]&32)continue;tr.frame(a[A+10]/20,o);p.copy(o.c).addScaledVector(o.B,a[A+11]/100).addScaledVector(o.N,a[A+12]/100);['x','y','z'].forEach((k,i)=>{a[A+i]=klemm(p[k]*20);a[A+6+i]=klemm(o.N[k]*3e4)})}}
function start(r,id){r.auf={a:[],rz:[],rd:0};r.geist=null;const g=store.get('geist_'+id,null);if(!g||g.v!==V)return;
 try{const a=lies(g.a);if(a.length<N*8)return;if(!g.gl)setzeAuf(r.tr,a);const k=new Kart({id:'geist',name:'Geist',ch:cleanChar(g.ch)});k.m=kartModel(k.ch,false,[]);if(k.m.pe){k.m.pe.visible=false;k.m.pe=null}r.w.sc.add(k.m.root,k.m.blob);k.m.root.visible=k.m.blob.visible=false;r.geist={k,a,n:a.length/N,z:g.z,rz:g.rz||[]}}catch(e){console.error(e)}}
function zeige(r,t,dt){const g=r.geist,k=g.k,q=Math.max(0,t)*HZ,i=Math.floor(q),da=i<g.n-1;if(!da){k.fort=true;k.m.root.visible=k.m.blob.visible=false;return}
 const A=i*N,B=A+N,x=q-i,a=g.a,L=j=>a[A+j]+(a[B+j]-a[A+j])*x,f=a[A+15];
 k.pos.set(L(0)/20,L(1)/20,L(2)/20);k.fwd.set(L(3),L(4),L(5)).normalize();k.up.set(L(6),L(7),L(8)).normalize();k.slip=L(9)/1e4;
 k.u=Math.abs(a[B+10]-a[A+10])>r.tr.n*10?a[A+10]/20:L(10)/20;k.lat=L(11)/100;k.h=L(12)/100;k.steer=L(13)/1e4;k.v=L(14)/100;
 k.air=!!(f&1);k.glide=f&2?1:0;k.drift=(f>>2&3)-1;k.boostT=f&16?.3:0;k.ab=f&32?1:0;k.trick=f&64?(k.trick||0)+dt:0;k.dist+=k.v*dt;k.geist=2;k.ev.length=0;
 look(k,dt);k.fort=false;const d=k.pos.distanceTo(D.cam.position);k.m.root.visible=d>4.5;if(k.m.blob.visible)k.m.blob.visible=d>4.5}
return{
 start,
 // Jedes Bild: Geist setzen, eigene Fahrt aufzeichnen, nach jeder Runde den Abstand melden
 takt(r,t,dt){const k=r.me,o=r.auf;if(!o||!k)return;if(r.geist)zeige(r,t,dt);if(t<0||!dt||k.fin&&o.zu)return;
  while(o.a.length/N<=t*HZ){const p=punkt(k);for(const x of p)o.a.push(x)} // fehlt nach einem Ruckler etwas, steht der letzte Ort mehrmals da
  const d=k.fin?r.laps:r.tr.runde(k.dist)-1;if(d>o.rd){o.rd=d;const z=k.fin||t,g=r.geist?.rz[o.rz.length];o.rz.push(+z.toFixed(3));if(g&&!k.fin){const x=z-g;r.ruf=`${r.wort} ${o.rz.length}: ${fmt(z)} (${x<0?'−':'+'}${Math.abs(x).toFixed(2)})`;r.rufT=t}}
  if(k.fin)o.zu=true},
 merke(r,id){const o=r.auf;const alt=store.get('geist_'+id,null);if(!o||!r.me?.fin||alt?.v===V&&alt.z<=r.me.fin)return;const L=store.get('geister',[]).filter(x=>x!==id);while(L.length>=MAX)D.weg('geist_'+L.shift());store.set('geist_'+id,{v:V,z:r.me.fin,rz:o.rz,ch:r.me.ch,a:packe(o.a),gl:1});store.set('geister',[...L,id])}}}
