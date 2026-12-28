/* Highlights: zeichnet jedes Rennen im Kleinen auf, merkt sich die spannenden Momente und zeigt sie nach dem Ziel nochmals,
   mit eigenen Kameras und Zeitlupe. Läuft zuerst still hinter der Rangliste, der Knopf «Highlights» zeigt sie im ganzen Bild.
   Abgespielt wird mit remote() wie bei Mitspielern im Netz: Jede Aufnahme ist ein Paket aus pack(), also braucht ein neues Feld dort hier nichts.
   Nach dem Start eines Films wird das Rennen nicht mehr weitergerechnet, darum bekommen Bots, die noch fahren, eine geschätzte Zeit. */
export function Film(D){
const{THREE,$,cam,ren,clock,pack,remote,look,fx,VW,VH,spar,esc}=D,HZ=spar?10:15,V=()=>new THREE.Vector3,klemm=(x,a=0,b=1)=>Math.max(a,Math.min(b,x)),weich=x=>{x=klemm(x);return x*x*(3-2*x)};
const TEXT={treffer:'Volltreffer!',autsch:'Autsch!',chaos:'Chaos!',vorne:'Neu an der Spitze!',vorbei:'Überholt!',drift:'Super Drift!',trick:'Trick!',flug:'Abflug!',stern:'Superstern!',rakete:'Rakete!',sturz:'Hoppla!',start:'Raketenstart!',ziel:'Zieleinlauf',sieg:'Sieg!',foto:'Fotofinish!'};
let f=null;const Q1={c:V(),T:V(),N:V(),B:V()},Q2={c:V(),T:V(),N:V(),B:V()}; // laufender Film: {r, C Ausschnitte, i, t, voll, P Geschosse}

/* ---------- Aufnehmen ---------- */
const neu=r=>r.film||={S:[],E:[],M:[],v:{},n:-1};
function merk(r,t,art,w,k,o){const M=neu(r).M;M.push({t,art,w,k:k.id,o:o?.id});if(M.length>260){M.sort((a,b)=>b.w-a.w);M.length=200}}
function takt(r,t){const a=neu(r);if(t<-.2||f?.r===r||a.zu)return;if(t<a.n)return;a.n=t+1/HZ;
 a.S.push({t,a:r.karts.map(pack),p:r.projs.length?r.projs.map(p=>[p.id,p.k,...p.mesh.position.toArray(),...p.mesh.quaternion.toArray(),p.mesh.scale.x]):null});
 let sp=0,opfer=null;for(const k of r.karts){const v=a.v[k.id]||={r:k.rank,s:0,l:0,b:0,g:0,w:0,k:0,x:0,tr:0,f:0},h=k.human&&!k.bot;
  if(k.spin>0&&!v.s){sp++;opfer=k;v.st=t;if(h)merk(r,t,'autsch',3.1,k)}
  if(h){if(!k.fin&&t>5&&k.rank<v.r){const o=r.order?.[k.rank];merk(r,t,k.rank===1?'vorne':'vorbei',2+(k.rank===1?2.6:k.rank<4?1.2:0)+(k.dist>(r.laps-1)*r.tr.n?1.4:0),k,o)}
   const l=k.local?k.drift?k.lvl():0:k.rl||0;if(v.l>=3&&!l&&k.boostT>.3&&k.spin<=0)merk(r,t,'drift',2.1,k);v.l=l;
   if(k.trick>0&&!v.tr)merk(r,t+.3,'trick',1.5,k);if(k.glide&&!v.g)merk(r,t+.8,'flug',1.9,k);if(k.wind>0&&!v.w)merk(r,t+.6,'stern',2.9,k);if(k.rak>0&&!v.k)merk(r,t+.8,'rakete',3,k);if(k.ret&&!v.x)merk(r,t-.4,'sturz',2.4,k);if(t<.8&&k.boostT>0&&!v.b){v.b=1;merk(r,t+.5,'start',2.3,k)}
   if(k.fin&&!v.f)merk(r,k.fin,'ziel',100-k.rank,k)}
  v.r=k.rank;v.s=k.spin>0;v.g=k.glide;v.w=k.wind>0;v.k=k.rak>0;v.x=k.ret;v.tr=k.trick>0;v.f=k.fin}
 if(sp>1)merk(r,t,'chaos',3.6+sp*.3,opfer);
 // Lange Rennen: Altes ohne spannenden Moment vergessen
 if(a.S.length>150*HZ){const z=t-40;a.S=a.S.filter(s=>s.t>z||a.M.some(m=>m.w>2.2&&Math.abs(m.t-s.t)<4));a.E=a.E.filter(e=>a.S.some(s=>Math.abs(s.t-e.t)<.2));if(a.S.length>140*HZ){a.M=a.M.filter(m=>m.t>z||m.w>3.4)}}}
function ereignis(r,e,t){if(!f&&(e.t==='box'||e.t==='coin'))neu(r).E.push({t,e})}
// k hat jemanden getroffen: das Opfer ist, wer gerade ins Schleudern kam und am nächsten ist
function treffer(r,k,t){if(f||!k.human||k.bot)return;let o=null,b=1e9;for(const x of r.karts){const d=x!==k&&x.spin>.4?x.pos.distanceToSquared(k.pos):1e9;if(d<b){b=d;o=x}}merk(r,t,'treffer',4.8,k,o)}

/* ---------- Die besten Momente aussuchen ---------- */
function auswahl(r,n=5){const a=neu(r);if(!a.S.length)return[];const t0=a.S[0].t,t1=a.S[a.S.length-1].t,da=t=>a.S.some(s=>Math.abs(s.t-t)<.3),M=a.M.filter(m=>m.t>t0+.3&&m.t<=t1&&da(m.t)&&da(Math.max(t0,m.t-1.5))).map(m=>({...m})),C=[],passt=m=>C.every(c=>Math.abs(c.t-m.t)>3.7);
 const z=M.filter(m=>m.art==='ziel').sort((a,b)=>b.w-a.w)[0];if(z){const k=r.karts.find(k=>k.id===z.k),d=Math.min(...r.karts.filter(o=>o!==k&&o.fin).map(o=>Math.abs(o.fin-k.fin)));z.art=d<.35?'foto':k.rank===1?'sieg':'ziel';C.push(z)}
 const zahl={};while(C.length<n){let b=null;for(const m of M)if(m.art!=='ziel'&&passt(m)){const w=m.w*Math.pow(.62,zahl[m.art]||0);if(!b||w>b.g){m.g=w;b=m}}if(!b)break;zahl[b.art]=(zahl[b.art]||0)+1;C.push(b)}
 C.sort((a,b)=>a.t-b.t);C.forEach((m,i)=>{m.a=Math.max(t0+.05,m.t-(m.art==='flug'?1.1:2.1));m.b=Math.min(t1-.05,m.t+(/ziel|sieg|foto/.test(m.art)?1.7:1.9));m.nr=i});return C}

/* ---------- Abspielen ---------- */
function schaetzen(r,t){for(const k of r.karts)if(!k.fin&&(k.bot||!k.human))k.fin=Math.min(t*r.laps*r.tr.n/Math.max(k.dist,r.tr.n*.3),t+240);r.order=[...r.karts].sort((a,b)=>(a.fin||1e9)-(b.fin||1e9)||b.dist-a.dist);r.order.forEach((k,i)=>k.rank=i+1)}
function start(r,t){if(f?.r===r)return true;const C=auswahl(r);if(!C.length)return false;schaetzen(r,t);r.film.zu=true;for(const p of r.projs)r.w.sc.remove(p.mesh);r.projs.length=0;for(const c of r.loose)c.m.visible=false;
 f={r,C,i:-1,t:0,voll:false,P:new Map(),fin:new Map(r.karts.map(k=>[k,k.fin]))};for(const k of r.karts)k.local=false;D.FO.visible=D.TF.visible=false;r.shake=0;clip(0);return true}
function clip(i){f.i=i;const c=f.c=f.C[i],r=f.r,a=r.film;f.t=c.a;f.neu=true;r.karts.forEach((k,n)=>{k.buf=a.S.filter(s=>s.t>c.a-.5&&s.t<c.b+.5).map(s=>({t:s.t,a:s.a[n]}));k.lt=undefined;k.spin=k.trick=k.boostT=0;k.ev.length=0;k.pv=undefined;k.jb=0});
 f.S=a.S.filter(s=>s.t>c.a-.5&&s.t<c.b+.5);f.E=a.E.filter(e=>e.t>=c.a&&e.t<=c.b);f.e=0;for(const p of f.P.values())r.w.sc.remove(p);f.P.clear();r.parts.l.fill(0);
 // Wen die Kamera verfolgt und von wo
 const id=c.art==='treffer'&&c.o||c.k;f.k=r.karts.find(k=>k.id===id)||r.karts[0];f.o=r.karts.find(k=>k.id===(id===c.k?c.o:c.k));
 const s=f.S.reduce((m,s)=>Math.abs(s.t-c.t)<Math.abs(m.t-c.t)?s:m,f.S[0]),p=s.a[r.karts.indexOf(f.k)],g=(i*7+Math.round(c.t*10))%2?1:-1;
 f.art=/ziel|sieg|foto/.test(c.art)?'rand':{treffer:'kreis',autsch:'kreis',chaos:'rand',vorne:'front',vorbei:'front',drift:'rand',trick:'kreis',flug:'flug',stern:'front',rakete:'rand',sturz:'kreis',start:'front'}[c.art]||'front';f.g=g;
 const u=/ziel|sieg|foto/.test(c.art)?p[12]+8/r.tr.ds:p[12]+(c.art==='trick'?6:7)/r.tr.ds,q=r.tr.frame(u,Q1);f.ort=q.c.clone().addScaledVector(q.B,g*Math.max(3,(r.tr.W[Math.floor(((u%r.tr.n)+r.tr.n)%r.tr.n)]||9)-1.2)).addScaledVector(q.N,1.5);f.auf=q.N.clone();f.w0=g*(.6+(i%3)*.5);
 const e=$('fblitz');e.classList.remove('an');if(f.voll){void e.offsetWidth;e.classList.add('an')}text()}
function text(){const c=f.c,k=f.r.karts.find(k=>k.id===c.k),o=f.r.karts.find(k=>k.id===c.o),e=$('fband');$('fzahl').innerHTML=f.C.map((_,i)=>`<i class="${i<=f.i?'an':''}"></i>`).join('');e.className='';void e.offsetWidth;e.className='an';e.innerHTML=`<b>${TEXT[c.art]}</b><span>${esc(k.name)}${o&&/treffer|vorbei|vorne/.test(c.art)?` <small>${c.art==='treffer'?'trifft':'vor'}</small> ${esc(o.name)}`:''}</span>`}
const q1=new THREE.Quaternion(),q2=new THREE.Quaternion(),p1=V(),p2=V(),R=V(),kp=V(),kl=V(),fw=V(),welt=new THREE.Vector3(0,1,0);
function geschosse(t){const S=f.S;let i=S.length-1;while(i>0&&S[i].t>t)i--;const A=S[i],B=S[Math.min(S.length-1,i+1)],q=B.t>A.t?klemm((t-A.t)/(B.t-A.t)):0,da=new Set();
 for(const a of A.p||[]){const b=B.p?.find(x=>x[0]===a[0])||a;let m=f.P.get(a[0]);if(!m){m=new THREE.Mesh(D.PG[a[1]],D.kMat);m.castShadow=true;m.userData.k=a[1];f.r.w.sc.add(m);f.P.set(a[0],m)}da.add(a[0]);m.position.fromArray(a,2).lerp(p1.fromArray(b,2),q);m.quaternion.fromArray(a,5).slerp(q1.fromArray(b,5),q);m.scale.setScalar(a[9]+(b[9]-a[9])*q)}
 for(const[id,m]of f.P)if(!da.has(id)){f.r.w.sc.remove(m);f.P.delete(id);const k=m.userData.k;if('ob'.includes(k)){f.r.parts.burst(m.position,46,k==='b'?['#4a90f0','#fff8e6','#ffd23d']:['#ff6a1c','#ffd23d','#fff8e6','#4a4540'],15,.75,.7);D.ring(m.position,welt,k==='b'?'#4a90f0':'#ff8a1c');fx('bumm',.8)}else f.r.parts.burst(m.position,14,['#fff8e6','#ffd23d'])}}
function kamera(dt){const k=f.k,c=f.c,s=f.t-c.a,l=c.b-c.a,q=s/l;fw.copy(k.fwd);R.crossVectors(fw,k.up).normalize();let fov=52;kl.copy(k.pos).addScaledVector(k.up,.9);
 if(f.art==='rand'){kp.copy(f.ort).addScaledVector(f.auf,Math.sin(q*3)*.2);const d=kp.distanceTo(kl);fov=klemm(2*Math.atan(3.7/d)*57.3,17,74)}
 else if(f.art==='front'){if(f.o&&f.o.pos.distanceToSquared(k.pos)<150)kl.lerp(p1.copy(f.o.pos).addScaledVector(f.o.up,.9),.35);kp.copy(k.pos).addScaledVector(fw,7.3-q*1.3).addScaledVector(k.up,1.25+q*.9).addScaledVector(R,f.g*(2.9-q*3.4));fov=54}
 else if(f.art==='flug'){kp.copy(k.pos).addScaledVector(fw,4.5-q*9).addScaledVector(k.up,.9+q*2.2).addScaledVector(R,f.g*5.4);fov=58}
 else{const w=f.w0+q*1.9*f.g;kp.copy(k.pos).addScaledVector(fw,Math.cos(w)*6.4).addScaledVector(R,Math.sin(w)*5).addScaledVector(k.up,2.1);fov=54}
 // Nie unter die Strasse und beim Kreisen nie neben die Bahn, dort stehen Bauten
 {const g=f.r.tr.frame(k.u,Q2),n=p2.copy(kp).sub(g.c),h=n.dot(g.N),b=n.dot(g.B),W=(f.r.tr.W[Math.floor(k.u)%f.r.tr.n]||9)+1.5;if(f.art!=='rand'&&!k.ab){if(h<.8)kp.addScaledVector(g.N,.8-h);if(Math.abs(b)>W&&f.r.tr.N[Math.floor(k.u)%f.r.tr.n].y>.7)kp.addScaledVector(g.B,(Math.sign(b)*W-b)*.8)}}
 if(f.neu||f.art==='rand')cam.position.copy(kp);else cam.position.lerp(kp,1-Math.exp(-11*dt));if(f.neu){f.kl=kl.clone();cam.up.copy(k.up)}else f.kl.lerp(kl,1-Math.exp(-16*dt));cam.up.lerp(f.art==='rand'?f.auf:k.up,.12).normalize();
 cam.lookAt(f.kl);cam.fov=D.weit(fov);f.neu=false}
function schieben(){const quer=VW()>VH(),x=D.seite();if(x&&quer)cam.setViewOffset(VW(),VH(),VW()*x,0,VW(),VH());else if(cam.view)cam.clearViewOffset();cam.updateProjectionMatrix()}
function stand(t,dt){const r=f.r;r.t0=clock()-t;r.tr.zeit=t;const me=r.me;r.me=null;geschosse(t);
 for(const k of r.karts){const z=f.fin.get(k);k.fin=z&&t>=z?z:0;remote(k,t);look(k,dt);k.fin=z}
 for(;f.e<f.E.length&&f.E[f.e].t<=t;f.e++){const{e}=f.E[f.e];if(e.t==='box'&&r.tr.boxes[e.i]){const b=r.tr.boxes[e.i];b.t=D.BOXT;r.w.kis.splitter(b.p,b.d?22:14);fx('box',.5)}else if(e.t==='coin'&&r.tr.coins[e.i])r.tr.coins[e.i].t=D.COINT}
 r.focus=f.k;D.stimmung(dt);r.me=me}
// Karts, die der Kamera zu nahe kommen oder das Motiv verdecken, bleiben kurz weg
function frei(){const a=cam.position,z=f.kl,l=p1.copy(z).sub(a).length()||1;p1.divideScalar(l);for(const k of f.r.karts){let da=true;if(k!==f.k){p2.copy(k.pos).addScaledVector(k.up,.8).sub(a);const q=p2.dot(p1);da=p2.length()>2.6&&!(q>0&&q<l-1.2&&p2.addScaledVector(p1,-q).length()<1.25)}k.m.root.visible=da}}
function malen(dt){const r=f.r;kamera(dt);frei();schieben();r.w.tick(dt,clock(),f.k.pos);D.lichter();ren.render(r.w.sc,cam);D.leuchten()}
function bild(dt){dt=Math.min(dt,.05);const c=f.c,s=f.t-c.t,zl=1-.68*weich((s+.35)/.25)*weich((.75-s)/.35),d=dt*zl;f.t+=d;$('film').classList.toggle('lupe',zl<.75);
 if(f.t>=c.b){if(f.i+1>=f.C.length&&f.voll){f.voll=false;clip(0);D.zu();return}clip((f.i+1)%f.C.length);return}
 stand(f.t,d);malen(d)}
/* Zwei Fotos vom Rennen für die Leinwand an der Siegerehrung */
function fotos(r,t,n=2){try{if(!start(r,t))return[];const alt=f.i,L=[...f.C].sort((a,b)=>(b.w>50?4.6:b.w)-(a.w>50?4.6:a.w)).slice(0,n),o=[];f.still=true;for(const c of L){clip(f.C.indexOf(c));for(let i=3;i>=0;i--)stand(c.t+.15-i*.03,.03);f.t=c.t+.15;kamera(.03);frei();if(cam.view)cam.clearViewOffset();cam.updateProjectionMatrix();r.w.tick(.001,clock(),f.k.pos);ren.render(r.w.sc,cam);
   const x=document.createElement('canvas'),e=ren.domElement,W=640,H=360,z=Math.max(W/e.width,H/e.height);x.width=W;x.height=H;x.getContext('2d').drawImage(e,(W-e.width*z)/2,(H-e.height*z)/2,e.width*z,e.height*z);o.push(x.toDataURL('image/jpeg',.82))}
  f.still=false;clip(Math.max(0,alt));return o}catch(e){console.error(e);if(f)f.still=false;return[]}}
return{takt,ereignis,treffer,start,bild,fotos,get an(){return!!f&&f.r===D.race()},get stumm(){return!!f&&f.r===D.race()&&(f.still||!f.voll)},voll(v){if(!f)return;f.voll=v;if(v)clip(0)},aus(){f=null},auswahl,_f:()=>f}}
