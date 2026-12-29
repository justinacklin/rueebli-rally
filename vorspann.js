/* Vorspann: Ladebildschirm und Kameraflug vor dem Rennen.
   Während der Ladebildschirm steht, wird alles einmal gezeichnet. So liegen Formen, Bilder und Shader schon auf der Grafikkarte
   und die Fahrt ruckelt nicht, wenn etwas zum ersten Mal ins Bild kommt.
   Der Flug zeigt drei Einstellungen, jede einen Takt der Fanfare lang (auftakt in klang.js, 104 Schläge pro Minute). */
export const FLUG=3*4*60/104,STEH=4.6; // Dauer des Flugs, danach so viele Sekunden bis zum Start
export const VORLAUF=FLUG+STEH;

/* Eine Einstellung: u Anteil der Runde, m gefahrene Meter, a und b Seite, h und k Höhe am Anfang und am Ende,
   v Blick so viele Meter voraus (negativ zurück), z Blickhöhe, f Brennweite. Oder frei in der Welt: p Kamera, l Blickpunkt.
   SEHENS: das Wahrzeichen der Strecke für die zweite Einstellung, dazu bei Bedarf eine eigene erste.
   Neue Strecken gehen auch ohne Eintrag, dann sucht schuesse() selber einen Gleiter und ein Hindernis. */
const SEHENS={chilbi2:[.1],land2:[.3],eis2:[.205],hafen2:[.765],vulkan:[.65,{u:.245,m:60}],tief:[.54],dino:[.485],schloss:[.002],schoggi:[.765],uhr:[.045],pharao:[.15],drache:[.1],pixel:[.65],kueche:[.29],papier:[.04],
 gotthard:[.925],pirat:[.15,{u:.3,m:75}],wolken:[.002],orbit:[{p:[150,70,40],l:[48,35,-90],f:52}],fluss:[{p:[120,28,-150],l:[72,12,-85],f:54}],weihnacht:[{p:[246,46,-84],l:[112,54,44],f:56}],donner:[{p:[206,66,-20],l:[165,86,-45],f:72}],tornado:[{p:[74,34,20],l:[-14,72,92],f:80,r:.03}],pulver:[{p:[455,44,318],l:[405,13,374],f:64},{u:.345,m:70}],bach:[{p:[-60,140,-190],l:[60,84,-480],f:64}],marroni:[{p:[-300,72,-215],l:[0,66,0],f:58}],flipper:[{p:[-20,60,60],l:[56,62,-160],f:72}]},
 GROSS={m:52,a:-2.5,b:2.5,h:7,k:5,v:45,z:6,f:68};
export function schuesse(tr){
 const n=tr.n,ab=(a,b)=>{const d=Math.abs(a-b)%1;return Math.min(d,1-d)},O=tr.d.obj,W=u=>tr.W[Math.floor(u*n)%n],e=SEHENS[tr.d.id]||[],
  f=O.filter(o=>o[0]==='f').map(o=>o[1])[0]??.5;
 // Über den Gleitflug, aber nie durch eine Windhose hindurch
 const u=f-30/tr.L,wind=O.filter(o=>o[0]==='y'&&o[1]>u).map(o=>(o[1]-u)*tr.L)[0]??1e3,eins=e[1]?{...GROSS,...e[1]}:{u:wind<70?u-45/tr.L:u,m:wind<70?wind+12:Math.min(105,wind-33),a:-W(f)*.3,b:W(f)*.4,h:7,k:9,v:42,z:1,f:72};
 const z=O.filter(o=>'txzgym'.includes(o[0])&&ab(o[1],0)>.06&&ab(o[1],f)>.09).sort((a,b)=>'txzgym'.indexOf(a[0])-'txzgym'.indexOf(b[0]))[0]?.[1]??(f+.4)%1;
 return[eins,typeof e[0]==='number'?{...GROSS,u:e[0]}:e[0]||{u:z-62/tr.L,m:46,a:W(z)*.7,b:-W(z)*.5,h:5.5,k:2.6,v:34,z:1.5,f:62},START]}
// Zum Schluss rückwärts vor dem Startfeld her, alle Karts im Bild
const START={u:0,m:-26,a:5,b:-3.5,h:6.5,k:2.4,v:-30,z:1,f:58,s:30};

export default({THREE,ren,cam})=>{
 const V=()=>new THREE.Vector3,neu=()=>({c:V(),T:V(),N:V(),B:V()}),A=neu(),B=neu(),auf=V(),blick=V(),welt=new THREE.Vector3(0,1,0),
  bild=()=>new Promise(ok=>{let z=false;const f=()=>{if(!z){z=true;ok()}};requestAnimationFrame(()=>setTimeout(f));setTimeout(f,120)}); // das zweite hilft, wenn der Tab im Hintergrund liegt
 /* Kamera für die Zeit s seit Beginn des Flugs. Bleibt immer im freien Raum über der Strasse */
 function kamera(r,s){const L=r.vf||=schuesse(r.tr),tr=r.tr,i=Math.max(0,Math.min(L.length-1,Math.floor(s/FLUG*L.length))),o=L[i],q=Math.max(0,Math.min(1,s/FLUG*L.length-i)),
   e=q+(q-q*q*(3-2*q))*-.35,mix=(a,b)=>a+(b-a)*e,u=o.u*tr.n+((o.s||0)+o.m*e)/tr.ds;
  if(o.p){blick.set(...o.l);A.T.copy(blick).sub(cam.position.set(...o.p));A.N.copy(welt);A.B.crossVectors(A.T,welt).normalize();cam.position.addScaledVector(A.T,e*(o.r??.16)).addScaledVector(A.B,(e-.5)*A.T.length()*.14);A.T.normalize();auf.copy(welt)}
  else{tr.frame(u,A);tr.frame(u+o.v/tr.ds,B);auf.copy(A.N).lerp(welt,.6).normalize();
  cam.position.copy(A.c).addScaledVector(A.B,mix(o.a,o.b)).addScaledVector(A.N,mix(o.h,o.k));blick.copy(B.c).addScaledVector(B.N,o.z)}
  cam.up.copy(auf);cam.lookAt(blick);cam.fov=o.f;cam.updateProjectionMatrix();
  // Schatten und Lichter folgen dem Bildausschnitt statt dem eigenen Kart
  const g=r.vg||={pos:V(),fwd:V(),up:V(),drift:0,air:true,boostT:0,wind:0};g.pos.lerpVectors(cam.position,blick,.6);g.fwd.copy(A.T);g.up.copy(A.N);return g}
 /* Alles einmal auf die Grafikkarte laden. dazu: Formen, die erst im Rennen auftauchen, zum Beispiel Panzer */
 async function waermen(r,dazu,weiter,gilt){const sc=r.w.sc,extra=new THREE.Group();extra.add(...dazu);sc.add(extra);
  const alt=[],teile=[];
  try{
   await Promise.race([ren.compileAsync(sc,cam),new Promise(ok=>setTimeout(ok,8000))]);if(!gilt())return;weiter(.55);await bild();if(!gilt())return;
   const G=4;sc.traverse(o=>{if(o.isLight)return;alt.push([o,o.visible,o.frustumCulled,o.layers.mask]);if(o.isMesh||o.isPoints||o.isSprite||o.isLine)teile.push(o)});
   const gl=ren.getContext(),px=new Uint8Array(4),je=Math.ceil(teile.length/G);
   for(let i=0;i<G;i++){for(const[o]of alt){o.visible=true;o.frustumCulled=false}teile.forEach((o,k)=>o.layers.mask=Math.floor(k/je)===i?1:0);
    // Nur eine Ecke ausfüllen, es geht ums Hochladen. readPixels wartet, bis die Grafikkarte fertig ist
    ren.setScissorTest(true);ren.setScissor(0,0,48,48);ren.render(sc,cam);ren.setScissorTest(false);gl.readPixels(0,0,1,1,gl.RGBA,gl.UNSIGNED_BYTE,px);
    for(const[o,v,f,m]of alt){o.visible=v;o.frustumCulled=f;o.layers.mask=m}
    weiter(.6+.3*(i+1)/G);await bild();if(!gilt())return}
  }catch(e){console.error(e)}finally{ren.setScissorTest(false);for(const[o,v,f,m]of alt){o.visible=v;o.frustumCulled=f;o.layers.mask=m}sc.remove(extra)}}
 return{kamera,waermen,bild}};
