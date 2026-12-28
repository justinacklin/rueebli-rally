/* Siegerehrung nach dem vierten Rennen eines Cups. Ablauf: Titel und Kranfahrt über das Stadion, Platz 3, 2 und 1 landen auf dem Podest,
   dann schwebt der Pokal herunter und die Sterne schlagen ein, zum Schluss steht links die Tabelle.
   Die Figuren kommen als fertige Modelle von aussen, neue Figuren brauchen hier also nichts. Eine beliebige Taste springt ans Ende.
   Auf der Leinwand hinter dem Podest laufen die Fotos aus den Rennen (gp.fotos), sonst das Emblem des Cups. */
export const METALL=['#ffc21f','#d3dde8','#dd8345'];
const NAMEN=['Goldener Pokal','Silberner Pokal','Bronzener Pokal'],PODEST=[[0,1.5],[-3.35,1],[3.35,.65]],
 ABEND={top:'#1b2f8a',bot:'#ff9f70',fog:'#a5698a',ground:'#3d6b46',sun:'#ffd2a0',wolken:1};
export function Sieg(D){
const{THREE,ren,cam,G,Bake,kMat,Parts,kartModel,mimik,wehen,OB,fx,VW,VH,$,spar,esc}=D,V=(x=0,y=0,z=0)=>new THREE.Vector3(x,y,z);
const klemm=(x,a=0,b=1)=>Math.max(a,Math.min(b,x)),weich=x=>{x=klemm(x);return x*x*(3-2*x)},rnd=(a,b=0)=>b+Math.random()*(a-b),FARBEN=['#ff4d3d','#ffc61a','#2f9bf0','#4cc85e','#ff7ab8','#ffffff'];
const UNTEN=[-3.1,4.3];
let z=null;

const RUND=new THREE.CylinderGeometry(1,1,1,72);
/* ---------- Pokal: Sockel, Knauf, Kelch mit Rippen, geschwungene Griffe und das Emblem des Cups ---------- */
const bild=src=>{const t=new THREE.TextureLoader().load(src);t.colorSpace=THREE.SRGBColorSpace;t.anisotropy=4;return t};
function pokal(c,rang){const f='#ffffff',g=new THREE.Group(),b=new Bake(),k=new Bake(),dreh=(p,n=48)=>new THREE.LatheGeometry(new THREE.SplineCurve(p.map(([x,y])=>new THREE.Vector2(x,y))).getPoints(p.length*5),n);
 b.als('metall').add(dreh([[.02,.36],[.3,.37],[.34,.42],[.2,.5],[.1,.6],[.09,.68],[.17,.74],[.17,.82],[.09,.88],[.13,.96],[.36,1.06],[.52,1.28],[.58,1.6],[.64,1.92],[.7,1.98],[.66,2.02],[.6,1.95],[.52,1.6],[.42,1.3],[.02,1.12]]),f);
 for(const s of[-1,1])b.add(new THREE.TubeGeometry(new THREE.CatmullRomCurve3([V(s*.6,1.84),V(s*.86,1.96),V(s*1.04,1.76),V(s*.95,1.45),V(s*.68,1.26),V(s*.6,1.12),V(s*.7,1.05)]),36,.052,10),f).add(G.sph,f,s*.7,1.05,0,.085,.085,.085);
 k.als('lack').add(RUND,'#1c1f2b',0,.1,0,.52,.2,.52).add(RUND,'#262b3b',0,.28,0,.42,.18,.42).add(RUND,c.f,0,1.86,0,.668,.05,.668);b.add(RUND,f,0,.2,0,.53,.035,.53).add(G.rb,f,0,.1,.5,.42,.12,.07);
 b.add(new THREE.TorusGeometry(.375,.045,14,56),f,0,1.54,.6,1,1,1,-.1);const m=new THREE.Mesh(b.geo(),polier(rang)),m2=new THREE.Mesh(k.geo(),kMat);m.castShadow=m2.castShadow=!spar;g.add(m2);
 const e=new THREE.Mesh(new THREE.CircleGeometry(.35,40),new THREE.MeshBasicMaterial({map:bild(`cups/${c.id}.webp?v=1`),transparent:true}));e.position.set(0,1.54,.63);e.rotation.x=-.1;
 const h=new THREE.Mesh(new THREE.CircleGeometry(.36,40),new THREE.MeshBasicMaterial({color:'#1b2331'}));h.position.set(0,1.54,.615);h.rotation.x=-.1;g.add(m,h,e);return g}

// Poliertes Metall: eine gemalte Kugel, in der sich Himmel, Horizont und Scheinwerfer spiegeln
const politur={};function polier(r){if(politur[r])return politur[r];const[a,h,m,d]=[['#fffbe0','#ffd640','#e79a05','#6b3500'],['#ffffff','#dfe8f1','#93a3b6','#364254'],['#fff0dc','#f0a566','#b96028','#4d210a']][r],c=document.createElement('canvas');c.width=c.height=256;const x=c.getContext('2d'),g=x.createLinearGradient(40,0,0,256);for(const[p,f]of[[0,a],[.2,h],[.43,m],[.5,d],[.54,m],[.72,h],[.86,m],[1,d]])g.addColorStop(p,f);x.fillStyle=g;x.fillRect(0,0,256,256);
 const l=(X,Y,R,A)=>{const g=x.createRadialGradient(X,Y,0,X,Y,R);g.addColorStop(0,`rgba(255,255,250,${A})`);g.addColorStop(1,'rgba(255,255,240,0)');x.fillStyle=g;x.fillRect(0,0,256,256)};l(82,62,46,1);l(186,84,24,.8);l(206,176,40,.45);const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;return politur[r]=new THREE.MeshMatcapMaterial({matcap:t})}

/* ---------- Lichtstrahlen hinter dem Pokal ---------- */
const strahlen=(()=>{let t;return()=>{if(t)return t;const c=document.createElement('canvas');c.width=c.height=512;const x=c.getContext('2d');x.translate(256,256);for(let i=0;i<18;i++){x.rotate(6.2832/18);const w=i%2?.1:.055,g=x.createRadialGradient(0,0,20,0,0,250);g.addColorStop(0,'rgba(255,236,170,.95)');g.addColorStop(1,'rgba(255,210,90,0)');x.fillStyle=g;x.beginPath();x.moveTo(0,0);x.lineTo(256,-256*w*2);x.lineTo(256,256*w*2);x.fill()}
 const g=x.createRadialGradient(0,0,0,0,0,150);g.addColorStop(0,'rgba(255,250,225,.9)');g.addColorStop(1,'rgba(255,220,120,0)');x.fillStyle=g;x.fillRect(-256,-256,512,512);t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;return t}})();

/* ---------- Stadion ---------- */
function stadion(gr,c){const b=new Bake(),holz=c.f;
 b.als('gras').add(RUND,'#4c9a45',0,-.35,0,60,.3,60);b.als('bande').add(RUND,'#e9eef6',0,-.1,0,9.4,.22,9.4).add(RUND,holz,0,-.07,0,8.7,.22,8.7).add(RUND,'#f4f7fb',0,-.04,0,8.3,.22,8.3);
 b.als('stoff').add(G.box,'#c4242c',0,.08,8.6,3,.03,17.4);for(const s of[-1,1])b.als('metall').add(G.box,'#e2b13c',s*1.5,.085,8.6,.08,.035,17.4);
 PODEST.forEach(([x,h],i)=>{b.als('lack').add(RUND,i?'#f4f7fb':holz,x,h/2,0,1.55,h,1.55);b.als('metall').add(RUND,METALL[i],x,h-.05,0,1.64,.14,1.64).add(RUND,METALL[i],x,.12,0,1.62,.1,1.62)});
 // Leinwand mit Rahmen und zwei Türmen
 b.als('lack').add(G.rb,'#1a2030',0,5.35,-6.4,10.4,6,.5);for(const s of[-1,1]){b.als('lack').add(G.box,'#c9d2de',s*5.8,4.6,-6.4,.5,9.6,.5).add(G.box,'#c9d2de',s*8.8,4.4,-5.2,.35,9.2,.35);b.als('lack').add(G.rb,holz,s*5.8,9.5,-6.4,1.1,.6,1.1).add(G.rb,holz,s*8.8,9.1,-5.2,.9,.5,.9)}
 b.als('lack').add(G.box,'#c9d2de',0,8.9,-6.4,11.8,.35,.4);
 // Tribünen im Halbkreis
 const plaetze=[];for(let r=0;r<5;r++){const R=13+r*1.7,h=.7+r*1.05,n=Math.round(R*2.2);for(let i=0;i<=n;i++){const A=Math.PI+.1+(i/n)*(Math.PI-.2);const x=Math.cos(A)*R,zz=Math.sin(A)*R*.82+2;if(i<n)b.als('putz').add(G.box,r%2?'#8f9bb3':'#a7b1c6',x,h/2-.2,zz,R*Math.PI/n*1.12,h,1.75,0,-A+Math.PI/2);if(Math.random()<(spar?.55:.9))plaetze.push([x+rnd(.2,-.2),h-.2,zz+rnd(.2,-.2),-A-Math.PI/2])}}
 // Fahnen am Rand
 for(let i=0;i<8;i++){const s=i%2?1:-1,x=s*(9.5+Math.floor(i/2)*1.5),y=1-Math.floor(i/2)*2.6+6;b.als('metall').add(G.rohr,'#d5dbe4',x,3,y,.06,6,.06)}
 const m=new THREE.Mesh(b.geo(),kMat);m.receiveShadow=!spar;m.castShadow=false;gr.add(m);
 z.fahnen=[];for(let i=0;i<8;i++){const s=i%2?1:-1,x=s*(9.5+Math.floor(i/2)*1.5),y=7-Math.floor(i/2)*2.6,g=new THREE.PlaneGeometry(1.9,1.1,8,1);g.translate(.95,0,0);const f=new THREE.Mesh(g,new THREE.MeshLambertMaterial({color:i%4<2?c.f:'#ffffff',side:THREE.DoubleSide}));f.position.set(x,5.4,y);f.userData.p=g.attributes.position.array.slice();gr.add(f);z.fahnen.push(f)}
 // Publikum
 const k=new Bake().als('stoff').add(G.cap||G.sph,'#ffffff',0,.42,0,.24,.24,.2).geo(),kopf=new THREE.InstancedMesh(new Bake().als('haut').add(G.mit,'#ffffff',0,1,0,.2,.22,.2).add(G.kug,'#1b2331',-.075,1.04,.18,.028,.045,.02).add(G.kug,'#1b2331',.075,1.04,.18,.028,.045,.02).add(G.kug,'#7a2a2a',0,.93,.185,.05,.028,.02).geo(),kMat,plaetze.length),L=new THREE.InstancedMesh(k,kMat,plaetze.length),f=new THREE.Color();plaetze.forEach((p,i)=>{L.setColorAt(i,f.set(FARBEN[Math.floor(Math.random()*6)]).lerp(new THREE.Color('#fff'),.15));kopf.setColorAt(i,f.set(['#ffdcbd','#f2c199','#c98b5e','#8a5a3b'][i*7%4]));p.push(rnd(6.3),rnd(9,5),rnd(1.25,.95))});L.frustumCulled=false;kopf.frustumCulled=false;gr.add(L,kopf);z.leute={m:L,k:kopf,p:plaetze};
 // Leinwand
 const w=z.wand=new THREE.Mesh(new THREE.PlaneGeometry(9.6,5.4),new THREE.MeshBasicMaterial({color:'#ffffff'}));w.position.set(0,5.35,-6.12);gr.add(w);
 const wc=document.createElement('canvas');wc.width=768;wc.height=432;z.wx=wc.getContext('2d');z.wt=new THREE.CanvasTexture(wc);z.wt.colorSpace=THREE.SRGBColorSpace;w.material.map=z.wt;z.wb=[];z.wn=-1;z.wz=0;
 const em=new Image();em.onload=()=>{if(z)z.em=em,z.wn=-1};em.src=`cups/${c.id}.webp?v=1`;for(const s of z.o.fotos||[]){const i=new Image();i.onload=()=>z?.wb.push(i);i.src=s}
 // Scheinwerfer
 const km=()=>new THREE.ShaderMaterial({transparent:true,depthWrite:false,side:THREE.DoubleSide,blending:THREE.AdditiveBlending,uniforms:{c:{value:new THREE.Color(FARBEN[1])},s:{value:.3}},vertexShader:'varying float h;varying vec3 n,v;void main(){h=-position.y;vec4 p=modelViewMatrix*vec4(position,1.);n=normalize(normalMatrix*normal);v=normalize(-p.xyz);gl_Position=projectionMatrix*p;}',fragmentShader:'uniform vec3 c;uniform float s;varying float h;varying vec3 n,v;void main(){gl_FragColor=vec4(c,s*pow(1.-clamp(h,0.,1.),1.6)*pow(abs(dot(normalize(n),normalize(v))),1.5));}'}),kg=new THREE.ConeGeometry(.17,1,28,1,true);kg.translate(0,-.5,0);
 z.strahler=[[-5.8,9.3,-6.1,'#fff0c0'],[5.8,9.3,-6.1,'#fff0c0'],[-8.8,8.9,-5,c.f],[8.8,8.9,-5,c.f]].map(([x,y,q,f])=>{const o=new THREE.Mesh(kg,km());o.material.uniforms.c.value.set(f);o.position.set(x,y,q);o.scale.set(15,15,15);gr.add(o);const l=new THREE.Mesh(G.mit,new THREE.MeshBasicMaterial({color:'#fffbe6'}));l.position.set(x,y,q);l.scale.setScalar(.3);gr.add(l);return o})}
// Leinwand malen: zuerst das Emblem, dann der Reihe nach die Fotos
function wand(t){const n=z.wb.length+1,i=Math.floor(t/2.6)%n,q=i+'/'+n+(z.em?1:0);if(z.wn===q)return;z.wn=q;const x=z.wx,W=768,H=432;if(i&&z.wb[i-1]){const b=z.wb[i-1],s=Math.max(W/b.width,H/b.height);x.drawImage(b,(W-b.width*s)/2,(H-b.height*s)/2,b.width*s,b.height*s);x.strokeStyle='#fff';x.lineWidth=14;x.strokeRect(7,7,W-14,H-14)}
 else{const g=x.createLinearGradient(0,0,W,H);g.addColorStop(0,z.o.c.f);g.addColorStop(1,'#141c33');x.fillStyle=g;x.fillRect(0,0,W,H);x.save();x.globalAlpha=.13;x.fillStyle='#fff';x.translate(W/2,H/2);for(let k=0;k<12;k++){x.rotate(Math.PI/6);x.beginPath();x.moveTo(0,0);x.lineTo(600,-70);x.lineTo(600,70);x.fill()}x.restore();if(z.em)x.drawImage(z.em,W/2-190,H/2-190,380,380)}z.wt.needsUpdate=true}

/* ---------- Konfetti: kleine Papierstücke, die sich beim Fallen drehen ---------- */
function konfettiBau(gr){const n=spar?170:380,m=new THREE.InstancedMesh(new THREE.PlaneGeometry(.17,.1),new THREE.MeshBasicMaterial({side:THREE.DoubleSide}),n),c=new THREE.Color(),L=[];for(let i=0;i<n;i++){m.setColorAt(i,c.set(FARBEN[i%6]));L.push({p:V(0,-50,0),v:V(),a:rnd(6),w:rnd(9,-9),b:rnd(6),u:rnd(9,-9)})}m.frustumCulled=false;gr.add(m);z.ko={m,L,i:0,e:0}}
function wurf(x,y,q,vx,vy,vz){const k=z.ko.L[z.ko.i=(z.ko.i+1)%z.ko.L.length];k.p.set(x,y,q);k.v.set(vx,vy,vz)}
function kanone(x,n=60){for(let i=0;i<n;i++)wurf(x,.4,1.6,rnd(2.6,-2.6)-x*.25,rnd(11,6),rnd(1.5,-2.5))}
const mm=new THREE.Matrix4(),mq=new THREE.Quaternion(),me=new THREE.Euler(),ms=V(1,1,1),mp=V();
function konfetti(dt){const k=z.ko;k.e+=dt*(z.regen?(spar?24:48):0);while(k.e>1){k.e--;wurf(rnd(11,-11),rnd(11,8),rnd(6,-5),rnd(.6,-.6),-1,rnd(.5,-.5))}
 k.L.forEach((o,i)=>{if(o.p.y<-1)return ms.setScalar(0),k.m.setMatrixAt(i,mm.compose(o.p,mq,ms));o.v.y=Math.max(o.v.y-9*dt,o.v.y<-1.7?-1.7:-99);o.v.x*=1-dt*.9;o.v.z*=1-dt*.9;o.a+=o.w*dt;o.b+=o.u*dt;o.p.addScaledVector(o.v,dt);o.p.x+=Math.sin(o.a)*dt*.5;ms.setScalar(o.p.distanceToSquared(cam.position)<14?0:1);k.m.setMatrixAt(i,mm.compose(o.p,mq.setFromEuler(me.set(o.a,o.b,0)),ms))});k.m.instanceMatrix.needsUpdate=true}
function feuerwerk(){const x=rnd(15,-15),y=rnd(15,10),q=rnd(-13,-19),a=FARBEN[Math.floor(Math.random()*5)];for(let i=0;i<(spar?46:90);i++){const u=rnd(6.283),w=Math.acos(rnd(1,-1)),v=i%3?rnd(9,7.5):rnd(5,3);z.pa.emit(x,y,q,Math.sin(w)*Math.cos(u)*v,Math.cos(w)*v,Math.sin(w)*Math.sin(u)*v,rnd(1.5,.9),.55,i%3?a:'#fff6d8',4)}fx('pop',.3,.5)}

/* ---------- Ablauf ----------
   o: c Cup, L Rangliste [{ch,name,p,ich}], best eigener Platz, sterne 0 bis 3, fotos */
function start(o){ende();z={o,t:0,n:0,fertig:false,regen:false};const sc=z.sc=new THREE.Scene(),gr=z.gr=new THREE.Group();sc.add(gr);OB.landschaft(ABEND,0);sc.fog=new THREE.Fog(ABEND.fog,30,85);z.himmel=OB.himmel(ABEND);sc.add(z.himmel);
 sc.add(new THREE.HemisphereLight('#cfd6ff','#c78f74',1.75));const l=new THREE.DirectionalLight('#ffe2bd',2.7);l.position.set(7,12,11);if(!spar){l.castShadow=true;l.shadow.mapSize.setScalar(2048);Object.assign(l.shadow.camera,{left:-10,right:10,top:10,bottom:-8,near:1,far:40});l.shadow.bias=-.0006;l.shadow.normalBias=.04}sc.add(l);const r=new THREE.DirectionalLight('#8fb4ff',1.2);r.position.set(-9,6,-8);sc.add(r);
 stadion(gr,o.c);konfettiBau(gr);z.pa=new Parts(sc,spar?900:2200);
 z.M=o.L.slice(0,3).map((g,i)=>{const m=kartModel(g.ch);m.root.position.set(PODEST[i][0],40,0);m.root.rotation.y=-PODEST[i][0]*.1;m.root.visible=false;gr.add(m.root);return m});
 // Wer es nicht aufs Podest schafft, steht unten neben dem Teppich und winkt trotzdem
 if(o.best>3){const m=kartModel(o.L[o.best-1].ch);m.root.position.set(UNTEN[0],0,UNTEN[1]);m.root.rotation.y=.22;m.root.visible=false;gr.add(m.root);z.M.push(m)}
 if(o.best<4){z.po=pokal(o.c,o.best-1);z.po.visible=false;gr.add(z.po);z.ha=new THREE.Mesh(new THREE.PlaneGeometry(7,7),new THREE.MeshBasicMaterial({map:strahlen(),transparent:true,depthWrite:false,blending:THREE.AdditiveBlending,opacity:0}));gr.add(z.ha)}
 // Zeitplan: [Sekunde, was dann passiert]
 const P=[2.3,3.9,5.5],zeig=i=>()=>{const g=o.L[i];z.M[i].root.visible=true;z.M[i].t0=z.t;band(`<b class="r${i+1}">${i+1}</b><span>${esc(g.name)}</span><em>${g.p} Punkte</em>`,g.ich)};
 z.plan=[[.05,()=>{$('sgK').className='an';fx('go',.6)}],[2.05,()=>$('sgK').className=''],[P[0],zeig(2)],[P[0]+.42,()=>rums(2)],[P[1],zeig(1)],[P[1]+.42,()=>rums(1)],[P[2],zeig(0)],[P[2]+.42,()=>{rums(0);z.regen=true;kanone(-6.5);kanone(6.5);fx('win',.8)}],[P[2]+.7,feuerwerk],[P[2]+1.1,feuerwerk],[P[2]+1.6,feuerwerk]];
 let e=P[2]+2.3;if(z.po){z.p0=e;z.plan.push([e,()=>{band('');z.po.visible=true;fx('orb')}],[e+1.9,()=>{fx(o.best===1?'win':'podium');kanone(PODEST[o.best-1][0]-4,45);kanone(PODEST[o.best-1][0]+4,45);$('sgP').innerHTML=`<b>${NAMEN[o.best-1]}</b>${o.best===1?`<i>${'<s></s>'.repeat(3)}</i>`:''}`;$('sgP').className='an pl'+o.best}]);
  for(let i=0;i<o.sterne;i++)z.plan.push([e+2.7+i*.42,()=>{$('sgP').querySelectorAll('s')[i]?.classList.add('da');fx('mt'+(i+1))}]);if(o.sterne===3)z.plan.push([e+4,()=>{fx('record');feuerwerk();feuerwerk()}]);e+=3.6+o.sterne*.5}else{z.p1=e;const g=o.L[o.best-1];z.plan.push([e,()=>{z.M[3].root.visible=true;z.M[3].t0=z.t-.5;band(`<b>${o.best}</b><span>${esc(g.name)}</span><em>${g.p} Punkte</em>`,true);fx('trick')}]);e+=2.4}
 z.plan.push([z.ende=e,schluss]);$('sieger').className='scr ehrung';$('sgP').className=$('sgK').className='';$('sgP').innerHTML='';band('');$('sgK').innerHTML=`<i>${D.zeichen(o.c)}</i><span><small>Siegerehrung</small><b>${esc(o.c.n)}</b></span>`}
function band(h,ich){const e=$('sgB');e.className='';e.innerHTML=h;if(h){void e.offsetWidth;e.className='an'+(ich?' ich':'')}}
function rums(i){const[x,h]=PODEST[i];z.stoss=1;fx('land');for(let k=0;k<20;k++){const a=k/20*6.283;z.pa.emit(x+Math.cos(a)*.9,h+.15,Math.sin(a)*.9,Math.cos(a)*3.4,rnd(1.6,.4),Math.sin(a)*3.4,.55,.5,'#fff8e6',1)}}
// Schlussbild: alles steht, die Tabelle fährt herein
function schluss(){if(!z||z.fertig)return;z.fertig=true;z.regen=true;z.f0=z.t;z.M.forEach(m=>{m.root.visible=true;m.t0??=-9});if(z.po)z.po.visible=true;band('');$('sgK').className=$('sgP').className='';$('sieger').className='scr';D.fertig()}
function weiter(){if(!z||z.fertig||z.t<.5)return;schluss()}
function ende(){if(!z)return;z.sc.traverse(o=>{if(o.isInstancedMesh)o.dispose();if(o.geometry&&!Object.values(G).includes(o.geometry)&&!o.userData.fremd&&!z.M.some(m=>enthaelt(m.root,o)))o.geometry.dispose()});z.wt.dispose();z=null}
const enthaelt=(r,o)=>{for(;o;o=o.parent)if(o===r)return true;return false};

const kp=V(),kl=V();
function kamera(t,quer){const o=z.o,mix=(a,b,q)=>a+(b-a)*q;let f=quer?42:60;
 if(z.fertig){const s=t-z.f0,q=weich(s/1.6);kp.set(Math.sin(s*.22)*2.2,mix(4.6,3.6,q),mix(17,quer?13.6:16,q));kl.set(0,quer?2.6:-3.1,0)}
 else if(t<2.3){const q=weich(t/2.3);kp.set(mix(-9,0,q),mix(12,4.4,q),mix(23,14,q));kl.set(0,mix(6,3.4,q),-2);f=quer?52:72}
 else if(z.po&&t>=z.p0){const s=t-z.p0,[x,h]=PODEST[o.best-1],q=weich(s/2.2);kp.set(x+mix(2.4,-.9,weich(s/5)),h+mix(3.4,1.9,q),mix(9.4,7.9,q)+(quer?0:1.6));kl.set(x,h+mix(2.6,1.02,q),1.4);f=quer?40:52}
 else if(z.p1&&t>=z.p1){const s=t-z.p1;kp.set(UNTEN[0]+1.7-s*.2,1.5+s*.1,UNTEN[1]+(quer?5.6:7.4)-s*.2);kl.set(UNTEN[0],1.15,UNTEN[1]);f=quer?40:52}
 else{const i=t<3.9?2:t<5.5?1:0,s=t-[5.5,3.9,2.3][i],[x,h]=PODEST[i],a=[.6,-2.1,2.1][i];kp.set(x+a-a*.35*weich(s/2),h+.75+s*.18,(quer?6.2:8)-s*.35);kl.set(x,h+1.15,0);f=quer?40:52}
 if(z.stoss>0){kp.y+=Math.sin(z.t*70)*.07*z.stoss}
 cam.up.set(0,1,0);cam.fov=f;cam.position.copy(kp);cam.lookAt(kl);const v=z.fertig?weich((t-z.f0)/.7):0;if(quer&&v)cam.setViewOffset(VW(),VH(),-VW()*.2*v,0,VW(),VH());cam.updateProjectionMatrix()}
function zeichne(now,dt){if(!z)return;z.t+=dt;const t=z.t,quer=VW()>VH();while(!z.fertig&&z.n<z.plan.length&&z.plan[z.n][0]<=t)z.plan[z.n++][1]();z.stoss=Math.max(0,(z.stoss||0)-dt*3.5);
 z.M.forEach((m,i)=>{if(!m.root.visible)return;const h0=i<3?PODEST[i][1]+.02:.12,s=t-m.t0,fall=klemm(s/.42),sq=s>.42?Math.exp(-(s-.42)*6)*Math.cos((s-.42)*17)*.3:0,an=weich((s-(i<3?.7:1.9))/.4);m.root.position.y=h0+(1-fall*fall)*11;m.g.scale.set(1+sq*.5,1-sq,1+sq*.5);
  const h=Math.abs(Math.sin(t*(4.4-i*.5)+i))*an;m.fa.visible=an>.02;m.ar.visible=!m.fa.visible;m.fa.scale.setScalar(.55+.6*an);m.fa.rotation.set((1-an)*1.4-.1,0,.45-h*.2);m.fa.position.y=.8+an*.1+h*.3;m.g.position.y=h*(i?.14:.26);m.hd.rotation.z=Math.sin(t*5+i)*.14*an;mimik(m.ge,i===3&&s<1.6&&!z.fertig?'traurig':s<.5?'schreck':'froh',Math.sin(t+i),dt);wehen(m.sl,t,s<.45?26:12,0)});
 if(z.po&&z.po.visible){const[x,h]=PODEST[z.o.best-1],s=z.fertig?9:t-z.p0,q=1-Math.pow(1-klemm(s/1.9),3),v=z.fertig?weich((t-z.f0)/1):0;z.po.position.set(x+v*1.05*(x>0?-1:1),h+(1-q)*7+.35*(1-v)+Math.sin(t*2)*.05,2.1-v*.95);z.po.rotation.y=(1-q)*14+Math.sin(t*.9)*.45;z.po.scale.setScalar(1.12-v*.2);
  z.ha.position.copy(z.po.position);z.ha.position.y+=1.3;z.ha.position.z-=.9;z.ha.quaternion.copy(cam.quaternion);z.ha.rotateZ(t*.25);z.ha.material.opacity=q*(1-v*.55)*(z.o.best===2?.36:.5)*(1+Math.sin(t*3)*.12);z.ha.scale.setScalar(1-v*.45);
  if(Math.random()<dt*14)z.pa.emit(z.po.position.x+rnd(.9,-.9),z.po.position.y+rnd(2.1,.4),z.po.position.z+.6,0,.3,0,.55,rnd(.3,.12),'#fffbe0')}
 {const L=z.leute,j=z.regen?1:.35;L.p.forEach(([x,y,q,r,a,w,g],i)=>{L.m.setMatrixAt(i,mm.compose(mp.set(x,y+Math.max(0,Math.sin(t*w+a))*.42*j,q),mq.setFromEuler(me.set(0,r,Math.sin(t*3+a)*.1)),ms.setScalar(g)));L.k.setMatrixAt(i,mm)});L.m.instanceMatrix.needsUpdate=L.k.instanceMatrix.needsUpdate=true}
 z.fahnen.forEach((f,i)=>{const p=f.geometry.attributes.position,a=f.userData.p;for(let k=0;k<p.count;k++){const x=a[k*3];p.array[k*3+2]=Math.sin(x*2.6-t*6+i)*.16*x;p.array[k*3+1]=a[k*3+1]*(1-x*.22)}p.needsUpdate=true;f.rotation.y=.25+Math.sin(t*.7+i)*.15});
 z.strahler.forEach((o,i)=>{const s=i%2?1:-1;o.rotation.set(-.62+Math.sin(t*.8+i*1.7)*.22,0,s*-.42+Math.sin(t*1.1+i)*.3);o.material.uniforms.s.value=z.regen?.42:.26});
 wand(t);if(z.fertig&&(z.fw=(z.fw||.4)-dt)<0){z.fw=rnd(1.5,.7);if(z.o.best<4||t-z.f0<6)feuerwerk()}konfetti(dt);z.pa.tick(dt);
 kamera(t,quer);z.himmel.position.copy(cam.position);OB.U.uT.value=now/1000;ren.render(z.sc,cam);if(cam.view)cam.clearViewOffset()}
return{start,zeichne,weiter,ende,get da(){return!!z},get fertig(){return!z||z.fertig},_z:()=>z}}
