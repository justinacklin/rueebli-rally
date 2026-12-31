/* Splitscreen: zwei bis vier Leute an einem Bildschirm, jeder mit eigenem Controller (oder einer an der Tastatur).
   Die Hauptseite zeigt Mitmachen, Strecke, Pause und Resultat. Im Rennen laufen darüber so viele Rahmen mit dem normalen Spiel (index.html?sofa=0 bis 3): zu zweit nebeneinander, sonst in vier Vierteln.
   Zu dritt zeigt das vierte Viertel Karte und Rangliste.
   Jeder Rahmen rechnet und zeichnet sein eigenes Kart, der erste zusätzlich die Bots. Sie reden direkt miteinander statt übers Internet.
   Die Controller liest nur diese Seite, jeder Rahmen bekommt über Sofa.pad(i) genau seinen. */
// Farben der vier Plätze
export const SPIELER=['#ff5a47','#3aa0f5','#ffc61a','#46bf5c'];
export function Sofa(D){
const{$,clock,esc,fmt,mod,snd,fx}=D,FARBE=SPIELER;
/* ---------- Controller ----------
   Quelle q: {t:'ganz',i} ganzer Controller, {t:'duo',l,r} zwei Joy-Con Hälften, {t:'halb',i,h} ein einzelnes Joy-Con quer, {t:'K'} Tastatur, {t:'H',i} Handy als Lenkrad (lenkrad.js, i ist seine Kennung). Sonst ist i die Nummer des Gamepads.
   Chrome fasst irgendein linkes und irgendein rechtes Joy-Con zu einem Controller mit 22 Knöpfen zusammen (Produkt 200e), auch wenn sie zwei Leuten gehören. Darum die Hälften. */
const roh=()=>[...(navigator.getGamepads?.()||[])].filter(p=>p?.connected&&p.buttons.length>=8),nr=i=>roh().find(p=>p.index===i),B=(p,i)=>!!(p.buttons[i]?.pressed||p.buttons[i]?.value>.4);
const art=p=>/200e|L\+R/i.test(p.id)&&p.buttons.length>=20?'paar':/2006|Joy-?Con \(?L\)?/i.test(p.id)?'L':/2007|Joy-?Con \(?R\)?/i.test(p.id)?'R':'ganz';
// Stick und Knöpfe einer Hälfte, wie aufrecht gehalten. Einzeln verbunden meldet Chrome sie schon quer, das wird zurückgedreht
function halb(i,h){const p=nr(i);if(!p)return null;const t=art(p),a=p.axes,b=(...n)=>n.map(k=>B(p,k));let x,y,k;
 if(t==='paar'){x=a[h==='L'?0:2];y=a[h==='L'?1:3];k=h==='L'?b(12,15,13,14,4,6,18,19,8):b(3,1,0,2,5,7,20,21,9)}
 else if(t===h){x=h==='L'?-a[1]:a[1];y=h==='L'?a[0]:-a[0];k=h==='L'?b(2,3,1,0,8,6,4,5,9):b(1,0,2,3,8,7,4,5,9)}else return null;
 const[up,right,down,left,sh,tr,sl,sr,st]=k;return{x,y,up,right,down,left,sh,tr,sl,sr,st}}
// Alles wird zu einem Controller mit Standard Nummern: 0 unten, 1 rechts, 2 links, 3 oben, 4 L, 5 R, 6 ZL, 7 ZR, 9 Start
const bau=(id,axes,an)=>({id,index:-1,connected:true,timestamp:performance.now(),axes,buttons:Array.from({length:17},(_,i)=>({pressed:!!an[i],value:an[i]?1:0}))});
function lies(q){if(!q||q.t==='K')return null;if(q.t==='H')return D.lenk()?.pad(q.i)||null;if(q.t==='ganz')return nr(q.i)||null;
 if(q.t==='duo'){const l=halb(q.l,'L'),r=halb(q.r,'R');return l&&r&&bau('Joy-Con (L+R)',[l.x,l.y,r.x,r.y],{0:r.down,1:r.right,2:r.left,3:r.up,4:l.sh,5:r.sh,6:l.tr,7:r.tr,9:l.st||r.st,12:l.up,13:l.down,14:l.left,15:l.right})}
 const j=halb(q.i,q.h);return j&&(q.h==='L'?bau('Joy-Con quer',[j.y,-j.x],{0:j.left,1:j.down,2:j.up,3:j.right,4:j.sl,5:j.sr,9:j.st}):bau('Joy-Con quer',[-j.y,j.x],{0:j.right,1:j.up,2:j.down,3:j.left,4:j.sl,5:j.sr,9:j.st}))}
const teile=q=>q.t==='duo'?[q.l+'L',q.r+'R']:q.t==='halb'?[q.i+q.h]:q.t==='K'?['K']:[q.i+''],belegt=q=>sitz.some(s=>s.q&&teile(s.q).some(k=>teile(q).includes(k)));
// Wer mitmachen will: unterer Knopf am ganzen Controller, L und R zusammen am Joy-Con Paar, SL und SR am einzelnen
let duoK='',duoT=0,alt={};
function neue(){const o=[],l=[],r=[],jetzt={};for(const p of roh()){const t=art(p),i=p.index;if(t==='ganz'){const an=B(p,0)||B(p,4)&&B(p,5);jetzt[i]=an;if(an&&alt[i]===false)o.push({t,i});continue}
  for(const h of t==='paar'?['L','R']:[t]){if(belegt({t:'halb',i,h}))continue;const j=halb(i,h),an=j.sl&&j.sr;jetzt[i+h]=an;if(an&&alt[i+h]===false)o.push({t:'halb',i,h});else if(j.sh)(h==='L'?l:r).push(i)}}
 // Handy: setzt sich beim Verbinden von selbst, nach dem Aussteigen wieder mit OK
 for(const i of D.lenk()?.ids()||[]){const q={t:'H',i},an=B(D.lenk().pad(i),0),neu=D.lenk().neu(i);jetzt['H'+i]=an;if(neu||an&&alt['H'+i]===false)o.push(q)}
 alt=jetzt;const k=l.length===1&&r.length===1?l[0]+'/'+r[0]:'';if(k!==duoK){duoK=k;duoT=performance.now()}else if(k&&performance.now()-duoT>250)o.push({t:'duo',l:l[0],r:r[0]});
 return o.filter(q=>!belegt(q))}
const tasten=p=>{const i=p?.id||'';return/Handy/.test(i)?['OK','Zurück','‹','›','Pause','Mehr']:/quer/.test(i)?['Unten','Rechts','SL','SR','+ oder −','Oben']:/nintendo|057e|pro controller|joy-con/i.test(i)?['B','A','L','R','+','X']:/054c|dualsense|dualshock|sony|playstation|wireless controller/i.test(i)?['✕','○','L1','R1','Options','△']:['A','B','LB','RB','Menü','Y']};

/* ---------- Sitze ---------- */
const store=D.store,sitz=[],neuerSitz=i=>({i,q:null,ok:false,teil:0,f:null,api:null,ch:null,was:null,x:0}),START=[null,{fz:'toeffli',rd:'normal',gl:'segel'},{fz:'kaefer',rd:'rot',gl:'schirm'},{fz:'kiste',rd:'normal',gl:'segel'}];sitz.push(neuerSitz(0),neuerSitz(1));let phase='aus',lauf=false,pausiert=0,ohneC=false,cfg=null,ende=0,lauf_nr=0,wl=null,rTick=0,flug=0;
const figuren=alt=>D.allChars(alt).map(D.cleanChar);
const nurTeile=c=>({fz:c.fz,rd:c.rd,gl:c.gl}),gemerkt=s=>store.get('sofateile'+s.i,START[s.i]||nurTeile(D.myChar()));
// Eigene Walzen je Sitz, gebaut in index.html (walzenBau). Die Bilder tragen die Farben der gewählten Figur
function walzen(s){return s.w||=D.walzenBau({get ch(){return s.ch},get an(){return s.teil-1},set an(v){const f=s.teil===3;if(s.teil===v+1)return;s.teil=v+1;if(f!==(s.teil===3))D.modell(s.i,s.ch,s.teil===3)},setze(k,id){s.ch={...s.ch,[k]:id};store.set('sofateile'+s.i,nurTeile(s.ch));D.modell(s.i,s.ch,s.teil===3)},text(){male();for(const w of s.w)w.bild(3)},fertig(){}})}
// Beim Fahrzeug: hoch und runter dreht das Teil, links und rechts wechselt zwischen Auto, Rädern und Gleiter
function stick(s,x,y){if(!s.teil){if(x)figur(s,x);else return}else{const w=walzen(s)[s.teil-1+x];if(!w)return;if(y)w.dreh(y);else w.an()}fx('ui_move');male()}
const vergeben=s=>sitz.filter(o=>o!==s&&o.q).map(o=>o.ch?.n);
// Knopf oben (Y, Dreieck, X) oder Taste C: zwischen neuen und alten Charakteren wechseln
function alte(s){if(s.ok||s.teil||!s.ch)return;s.alt=!s.alt;figur(s,1);fx('ui_move');male()}
function figur(s,g){const A=figuren(s.alt),fremd=vergeben(s);let i=A.findIndex(c=>c.n===s.ch?.n);if(i<0)i=g?0:-1;for(let k=0;k<A.length;k++){i=mod(i+(g||1),A.length);if(!fremd.includes(A[i].n))break}s.ch={...A[i],...(s.ch?nurTeile(s.ch):gemerkt(s))};store.set('sofafigur'+s.i,s.ch.n);D.modell(s.i,s.ch)}
function setzen(s,q){s.q=q;s.ok=false;s.teil=0;s.was=null;s.x=0;const w=store.get('sofafigur'+s.i,s.i?'':D.myChar().n);s.alt=D.istAlt({n:w});s.ch=figuren(s.alt).find(c=>c.n===w&&!vergeben(s).includes(w))||null;if(s.ch)s.ch=D.cleanChar({...s.ch,...gemerkt(s)});else figur(s,1);D.modell(s.i,s.ch);fx('join');male()}
function weg(s){s.q=null;s.ok=false;D.modell(s.i,null);fx('ui_back');male()}
const kb=t=>`<kbd>${t}</kbd>`;
function male(){for(const s of sitz){const e=$('sofa'+s.i),n='Spieler '+(s.i+1);e.classList.toggle('ok',s.ok);e.style.setProperty('--sp',FARBE[s.i]);
  if(!s.q){e.innerHTML=`<b class="sn">${n}</b><div class="tafel"><h2>Mitmachen</h2><p>${kb('A')} oder ${kb('✕')} am Controller</p><p>Switch: ${kb('B')}, Paar ${kb('L')}${kb('R')}, einzeln ${kb('SL')}${kb('SR')}</p>${sitz.some(o=>o.q?.t==='K')?'':`<p>Tastatur: ${kb('Enter')}</p>`}${$('bLenk').hidden?'':`<button data-handy aria-label="QR Code gross zeigen"><i>${D.lenk()?.qr(()=>S.male())||''}</i><span>Handy: Code scannen</span></button>`}</div>`;for(const b of e.querySelectorAll('[data-handy]'))b.onclick=()=>D.lenk()?.zeig();continue}
  const K=s.q.t==='K',T=K?['Enter',D.zTaste()]:tasten(lies(s.q));
  e.classList.toggle('dreht',!!s.teil);const fuss=`${s.ok?'Bereit!':kb(T[0])+(s.teil===3?' bereit':s.teil?' weiter':' weiter zum Fahrzeug')} &nbsp; ${kb(T[1])} ${s.ok?'doch nicht':s.teil?'zurück':'aussteigen'}`;
  const war=!s.teil&&!!e.querySelector('.wz');
  // Fahrzeug: die Walzen bleiben stehen, nur Text und Werte ändern sich
  if(s.teil){const W=walzen(s),neu=!e.contains(W[0].el);if(neu){e.innerHTML=`<b class="sn">${n}</b><div class="tafel"><div class="wz"></div><div class="wn"></div><div class="werte"></div><p></p></div>`;e.querySelector('.wz').append(...W.map(w=>w.el));herein(e)}
   D.walzenText(W);const[k,,TT]=D.TEILE[s.teil-1];e.querySelector('.wn').textContent=TT[s.ch[k]].n;e.querySelector('.werte').innerHTML=D.werteHtml(s.ch);e.querySelector('p').innerHTML=fuss;if(neu)D.walzenAuf(W,3);continue}
  e.innerHTML=`<b class="sn">${n}</b><div class="tafel"><div class="sf"><button class="rund" data-g="-1" aria-label="Vorherige Figur">${Symbol64('weiter')}</button><h2>${esc(s.ch.n)}</h2><button class="rund" data-g="1" aria-label="Nächste Figur">${Symbol64('weiter')}</button></div>${s.ok?'':`<button data-alt>${kb(K?'C':T[5])} ${s.alt?'Neue':'Alte'} Charaktere</button>`}<p>${fuss}</p></div>`;
  if(war)herein(e);
  for(const b of e.querySelectorAll('[data-g]'))b.onclick=()=>{if(!s.ok)stick(s,+b.dataset.g,0)};for(const b of e.querySelectorAll('[data-alt]'))b.onclick=()=>alte(s)}}
// Wechsel zwischen Figur und Fahrzeug: die Tafel schiebt sich herein
const herein=e=>e.querySelector('.tafel').classList.add('rein');
const wer=a=>a.map(s=>'Spieler '+(s.i+1)).join(', ').replace(/, ([^,]*)$/,' und $1');
function bereit(s){if(s.teil<3){s.teil++;D.modell(s.i,s.ch,s.teil===3);fx('ui_ok');return male()}s.ok=true;fx('ui_ok');male();if(sitz.every(s=>s.ok))setTimeout(()=>{if(phase==='sitze'&&sitz.every(s=>s.ok))strecke()},350)}
const zurueck=s=>{if(s.ok){s.ok=false;fx('ui_back');male()}else if(s.teil){s.teil--;D.modell(s.i,s.ch,false);fx('ui_back');male()}else weg(s)};
function strecke(){phase='strecke';for(const s of sitz)rahmen(s);D.waehlen()}
// n ist die Anzahl Spieler aus dem Menü. Ohne n bleibt alles, wie es ist (Zurück aus der Cup Auswahl)
function oeffnen(n){if(n&&n!==sitz.length){for(const s of sitz){raus(s);D.modell(s.i,null)}sitz.length=0;for(let i=0;i<n;i++)sitz.push(neuerSitz(i))}
 $('sofas').dataset.n=sitz.length;$('sofas').replaceChildren(...sitz.map(s=>{const e=document.createElement('div');e.className='sofas';e.id='sofa'+s.i;return e}));phase='sitze';for(const s of sitz){s.ok=false;s.was=null}alt={};D.bereich();D.show('sofa');male()}
// Ganz heraus: Rahmen und Controller freigeben
function schliessen(){phase='aus';lauf=false;for(const s of sitz){raus(s);s.q=null;s.ok=false;D.modell(s.i,null)}$('halb').hidden=true;try{wl?.release()}catch{}wl=null}

/* ---------- Rahmen ---------- */
function rahmen(s){if(s.f)return;s.f=document.createElement('iframe');s.f.allow='autoplay; gamepad';s.f.title='Spieler '+(s.i+1);s.f.tabIndex=-1;s.f.src='index.html?sofa='+s.i;$('halb').append(s.f);$('halb').dataset.n=sitz.length}
function raus(s){try{s.api?.aus()}catch{}s.f?.remove();s.f=s.api=null}
const warte=async(f,ms=40000)=>{const t=performance.now();while(!f()){if(performance.now()-t>ms)throw Error('Zeit abgelaufen');await new Promise(r=>setTimeout(r,40))}};
async function start(c){const nr=++lauf_nr,gilt=()=>nr===lauf_nr;cfg=c={...c,vor:true,nr};ende=0;phase='lade';lauf=true;pausiert=0;snd.init();const w=await D.ladebild(c);if(!gilt())return;$('halb').classList.add('vorflug');$('halb').hidden=false;viertel();D.leeren();for(const s of sitz)rahmen(s);
 try{navigator.wakeLock?.request('screen').then(w=>{if(lauf)wl=w;else w.release()}).catch(()=>{})}catch{}
 try{await warte(()=>nr!==lauf_nr||sitz.every(s=>s.api));if(nr!==lauf_nr)return;const t=JSON.stringify({...c,t0:clock()+99});
  for(const s of sitz){await new Promise(r=>setTimeout(r,30));if(nr!==lauf_nr)return;await s.api.start(t);w(.5+(s.i+1)/sitz.length*.45)} // einer nach dem andern, alle laden alles auf die Grafikkarte
  await D.tonDa(c,gilt);if(!gilt())return;w(1);const t0=clock()+D.VORLAUF+.25;flug=t0-D.STEH;for(const s of sitz)s.api.t0(t0);phase='rennen';D.show(null);if(document.hidden)pause()}
 catch(e){console.error(e);if(nr===lauf_nr){schliessen();D.menu();D.toast('Splitscreen konnte nicht starten')}}}
// Kameraflug: läuft über die ganze Breite, danach teilt sich das Bild. Überspringen darf jeder
function teilen(){flug=0;$('halb').classList.remove('vorflug')}
function flugWeg(){if(!flug||pausiert||phase!=='rennen')return;teilen();const t=clock()+D.STEH-.1;for(const s of sitz)s.api.t0(t,1)}
const feld=()=>baue({}).grid;
const baue=t=>{const g=D.bots(Math.min(sitz.length>2?12-sitz.length:10,D.gegner()),sitz.map(s=>s.ch.n)).map(b=>({...b,owner:'p0'}));for(const s of sitz)g.push({id:'p'+s.i,name:s.ch.n,ch:s.ch,bot:false,owner:'p'+s.i});return{...t,grid:g}};
function pause(txt){if(!lauf||phase!=='rennen'||pausiert||ende===2)return;pausiert=clock();for(const s of sitz)s.api.halt(true);$('pn').textContent=txt||'';$('pr2').disabled=D.imCup();fx('pause');D.show('pause')}
function weiter(){if(!pausiert)return;const d=clock()-pausiert;pausiert=0;if(flug)flug+=d;for(const s of sitz)s.api.halt(false,d);fx('resume');D.show(null)}
function beenden(){D.cupAus();ablegen();D.strecken()}
// Rennen weg, Rahmen für das nächste vorbereiten
function ablegen(){++lauf_nr;pausiert=0;lauf=false;ende=0;for(const s of sitz)raus(s);$('halb').hidden=true;$('halb').classList.remove('vorflug');$('res').classList.remove('mittig');D.neu();phase='strecke';for(const s of sitz)rahmen(s)}
function resultat(){if(D.cupStand())return;$('res').classList.add('mittig');const r=sitz[0].api.race();if(!r)return;const o=sitz.map(s=>r.karts.find(k=>k.id==='p'+s.i)),v=o.reduce((m,k,i)=>k.rank<o[m].rank?i:m,0);$('rt').textContent='Spieler '+(v+1)+' gewinnt!';$('rs').textContent=D.cupNr()+o.map((k,i)=>'Spieler '+(i+1)+': '+k.rank+'. Platz').join(', ');
 const H=r.order.map((k,i)=>{const p=o.indexOf(k);return`<div class="r${i+1}"${p<0?'':` style="background:${FARBE[p]}"`}><b>${i+1}</b><span>${p<0?'':'S'+(p+1)+' '}${esc(k.name)}</span><em>${k.fin?fmt(k.fin):'fährt noch'}${D.punkt(i)}</em></div>`}).join('');if($('rb')._h!==H){$('rb')._h=H;$('rb').className='';$('rb').innerHTML=H}}

/* ---------- Zu dritt: Karte und Rangliste im freien Viertel ---------- */
let vi=null,vT=0;
function viertel(){vi?.remove();vi=null;if(sitz.length!==3)return;vi=document.createElement('div');vi.className='viertel';vi.innerHTML='<canvas width="312" height="312"></canvas><ol></ol>';$('halb').append(vi)}
// Highlights: der erste Rahmen kennt alle Fahrer und zeigt sie über die ganze Breite
let fTick=0;function film(v){fTick=flug=0;const a=sitz[0].api;if(!a?.film?.(v))return;$('halb').classList.add('vorflug');$('rh').hidden=false;if(v)D.show('film')}
function viertelBild(r){const t=performance.now();if(!vi||t-vT<120)return;vT=t;const m=sitz[0].f.contentDocument?.getElementById('map'),x=vi.firstChild.getContext('2d');if(m){x.clearRect(0,0,312,312);x.drawImage(m,0,0)}
 const O=rl?.nr===r.cfg.nr?rl.zeigen.map(i=>r.karts.find(k=>k.id===i)):r.order,H=O.map((k,i)=>{const p=k.human?+k.id.slice(1):-1;return`<li${p<0?'':` style="--f:${FARBE[p]}" class="ich"`}><b>${i+1}</b>${esc(k.name)}</li>`}).join('');if(vi._h!==H){vi._h=H;vi.lastChild.innerHTML=H}}

/* ---------- Eine Rangliste für alle Rahmen ----------
   Jeder Rahmen sieht die anderen leicht verzögert. Rechnete jeder selber, zeigten zwei fast gleichauf denselben Platz.
   Darum gilt hier von jedem Kart nur das Original aus dem Rahmen, der es fährt. order gilt sofort, zeigen (die Anzeige) wechselt höchstens alle .22 s, für alle im gleichen Bild */
let rl=null;
function rangliste(){if(sitz.some(s=>s.api?.race()?.cfg.nr!==cfg.nr)||sitz[0].api.filmAn())return;
 const K=sitz.flatMap(s=>s.api.race().karts.filter(k=>k.local)).sort((a,b)=>(a.fin||1e9)-(b.fin||1e9)||b.dist-a.dist),order=K.map(k=>k.id),t=performance.now(),neu=rl?.nr!==cfg.nr;
 if(neu)rl={nr:cfg.nr,zeigen:order,t};rl.order=order;if(t-rl.t>220&&order.some((x,i)=>x!==rl.zeigen[i])){rl.zeigen=order;rl.t=t}}

/* ---------- Takt, einmal pro Bild ---------- */
function takt(){if(phase==='aus')return;
 if(phase==='sitze'){for(const q of neue()){const s=sitz.find(s=>!s.q);if(s)setzen(s,q)}
  for(const s of sitz){if(!s.q||s.q.t==='K')continue;const p=lies(s.q);if(!p){weg(s);continue}const n=p.buttons.map((_,i)=>B(p,i)),hit=i=>s.was&&n[i]&&!s.was[i],ax=p.axes[0]||0,ay=p.axes[1]||0,quer=Math.abs(ax)>=Math.abs(ay),x=n[14]?-1:n[15]?1:quer&&Math.abs(ax)>.55?Math.sign(ax):0,y=n[12]?-1:n[13]?1:!quer&&Math.abs(ay)>.55?Math.sign(ay):0,ri=x||y*2;
   if(ri&&ri!==s.x&&!s.ok)stick(s,x,y);s.x=ri;if(hit(1))zurueck(s);else if(hit(3))alte(s);else if(hit(0)&&!s.ok)bereit(s);s.was=n}return}
 if(phase!=='rennen')return;
 // Controller weg: anhalten. Der gleiche kommt von selbst zurück, sonst übernimmt der nächste, der sich meldet
 const ohne=()=>sitz.filter(s=>s.q.t!=='K'&&!lies(s.q)),w=ohne();if(w.length){for(const q of neue()){const s=ohne()[0];if(s)s.q=q}const x=ohne(),t=x.length?'Controller oder Handy weg: '+wer(x)+'. Verbinde ihn wieder oder drück am neuen den unteren Knopf. Ein Handy verbindet sich von selbst wieder.':'Controller ist wieder da.';if(!pausiert)pause(t);else if($('pn').textContent!==t)$('pn').textContent=t}else{alt={};if(ohneC&&pausiert)$('pn').textContent='Controller ist wieder da.'}ohneC=w.length>0;
 if(pausiert)return;if(flug&&clock()>=flug)teilen();rangliste();const r=sitz[0].api.race();if(!r?.order)return;viertelBild(r);const m=r.karts.filter(k=>k.human);
 if(!ende&&m.every(k=>k.fin)){ende=1;rTick=performance.now()+3200}
 if(ende===1&&performance.now()>rTick){ende=2;fTick=performance.now()+2300;resultat();D.show('res')}else if(ende===2&&fTick&&performance.now()>fTick){fTick=0;film(false)}if(ende===2&&D.cur()==='res'&&performance.now()>rTick+300){rTick=performance.now();resultat()}}
document.addEventListener('visibilitychange',()=>{if(document.hidden)pause()});
// Tastatur: im Rennen weiter an den Rahmen des Sitzes, beim Mitmachen Enter, Pfeile und Esc
function taste(e,ab){const s=sitz.find(s=>s.q?.t==='K');
 if(phase==='rennen'&&!pausiert&&s?.api&&!ende){const W=s.f.contentWindow;W.dispatchEvent(new W.KeyboardEvent(ab?'keydown':'keyup',{code:e.code,key:e.key,repeat:e.repeat}));return false}
 if(phase!=='sitze'||!ab||D.cur()!=='sofa')return false;if(e.repeat)return true;const c=e.code;
 if(c==='Enter'||c==='NumpadEnter'){if(!s){const f=sitz.find(s=>!s.q);if(f)setzen(f,{t:'K'})}else if(!s.ok)bereit(s);return true}
 if(c==='KeyC'&&s){alte(s);return true}
 if(c==='Escape'||c==='Backspace'){if(s)zurueck(s);else verlassen();return true}
 const g=c==='ArrowLeft'||c==='KeyA'?-1:c==='ArrowRight'||c==='KeyD'?1:0;const h=c==='ArrowUp'||c==='KeyW'?-1:c==='ArrowDown'||c==='KeyS'?1:0;if((g||h)&&s&&!s.ok)stick(s,g,g?0:h);return!!g||!!h||/^Arrow|Space/.test(c)}
const verlassen=()=>{schliessen();D.menu()};
// Alle Controller zusammen als einer, für Strecke, Pause und Resultat
let letzter=null;
function alle(){const L=sitz.map(s=>lies(s.q)).filter(Boolean);if(!L.length)return null;const an=p=>p.buttons.some((_,i)=>B(p,i))||Math.hypot(p.axes[0]||0,p.axes[1]||0)>.5,a=L.find(an);if(a)letzter=a.id;const st=L.reduce((m,p)=>Math.hypot(p.axes[0]||0,p.axes[1]||0)>Math.hypot(m.axes[0]||0,m.axes[1]||0)?p:m);
 return bau(letzter||L[0].id,[st.axes[0]||0,st.axes[1]||0],Array.from({length:17},(_,i)=>L.some(p=>B(p,i))))}
const S={get an(){return phase!=='aus'},get lauf(){return lauf},get phase(){return phase},sitz,get voll(){return sitz.every(s=>s.q)},rennen:i=>sitz.find(s=>s.q?.t==='H'&&s.q.i===i)?.api?.race(),kart:i=>S.rennen(i)?.me,platz(i){const s=phase!=='aus'&&sitz.find(s=>s.q?.t==='H'&&s.q.i===i);return s?[s.i+1,FARBE[s.i]]:[0,'']},male(){if(phase==='sitze')male()},takt,taste,alle,oeffnen,verlassen,pause,weiter,beenden,fertig:ablegen,feld,fahren:start,order:()=>sitz[0].api.race().order,film,fotos(){try{return sitz[0].api.fotos()}catch(e){console.error(e);return[]}},filmZu(){if(D.cur()==='film')D.show('res');sitz[0].api?.film(false)},flugWeg,
 los:t=>start(baue(t)),nochmals(){pausiert=0;D.show(null);start(cfg)},
 // Für die Rahmen
 rang:nr=>rl?.nr===nr?rl:null,
 snd,pad:i=>lies(sitz[i].q),tastatur:i=>sitz[i].q?.t==='K',melde(i,api){sitz[i].api=api},an_:(i,m)=>{for(const s of sitz){const a=s.i!==i&&s.api;if(!a||a.race()?.cfg.nr!==m.n)continue; /* noch im letzten Rennen oder schon im nächsten */if(m.s)a.recv(m);else if(m.m==='ev')a.ev(JSON.stringify(m.e))}}};
return window.Sofa=S}
