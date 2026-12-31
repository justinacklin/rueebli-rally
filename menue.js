/* Menüs: Hauptmenü und Untermenüs mit einer Spalte Knöpfe links und einem Bild, das zum gewählten Punkt passt.
   Darüberfahren, Pfeiltasten und Controller wählen, ein Klick bestätigt. Unten läuft immer eine Leiste mit Zurück, Beschreibung und OK.
   Die Bilder in menue/ sind gestellte Szenen aus dem Spiel */
export function Menue(D){
const{$,store,cur,pad,touch}=D,hg=$('hg'),ebene=hg.firstElementChild,V=6;
const MUSTER=['gang','cups','bereit','solo','set','lobby'],LEISTE=['menu','modus','gang','chars','wagen','cups','bereit','solo','sofa','net','lobby','set'];
const NAME={net:'Online spielen',lobby:'Eigener Raum',set:'Einstellungen',sofa:'Wer fährt mit?'};
let bild='',wahl={menu:'bEinzel'},art='einzel',zahl=Math.min(4,Math.max(2,+store.get('spieler',2)||2));

/* ---------- Hintergrund: zwei Bilder blenden ineinander ---------- */
const vor={};function laden(n){return vor[n]||=Object.assign(new Image(),{src:`menue/${n}.jpg?v=${V}`})}
function zeigBild(n){if(!n||bild===n)return;bild=n;const im=laden(n),i=document.createElement('i');i.style.backgroundImage=`url("${im.src}")`;
 const rein=()=>{if(bild!==n)return;ebene.append(i);setTimeout(()=>{while(ebene.children.length>1&&ebene.lastElementChild===i)ebene.firstElementChild.remove()},480)};im.complete?rein():im.decode().then(rein,rein)}

/* ---------- Muster für die Auswahl: feine Umrisse auf Blau ---------- */
const kachel=document.createElement('canvas'),tx={};kachel.width=kachel.height=360;
function kacheln(){const x=kachel.getContext('2d');x.clearRect(0,0,360,360);x.strokeStyle=x.fillStyle='#fff';x.lineWidth=3;x.lineJoin='round';
 const an=(X,Y,w,f)=>{for(const a of[-360,0,360])for(const b of[-360,0,360]){x.save();x.translate(X+a,Y+b);x.rotate(w);f();x.restore()}},weg=p=>{x.stroke(new Path2D(p))};
 an(80,84,-.2,()=>{x.beginPath();x.roundRect(-38,-38,76,76,10);x.roundRect(-28,-28,56,56,6);x.stroke();weg('M0 22C-10 12-14-2-8-10C-3-14 3-14 8-10C14-2 10 12 0 22ZM0-13C-2-22-8-24-11-22M0-13C1-23 5-25 9-23')});
 an(250,70,.16,()=>{weg('M-46 24V-30M-46-30C-20-42 10-16 46-30V6C10 20-20-6-46 6');for(let i=0;i<4;i++)x.fillRect(-40+i*20,-24+i%2*9,10,9)});
 an(276,214,-.2,()=>{x.beginPath();x.arc(0,0,40,0,7);x.arc(0,0,24,0,7);x.stroke();for(let i=0;i<5;i++){x.rotate(1.2566);x.strokeRect(-3,-22,6,13)}});
 an(96,244,-.2,()=>{x.font='italic 900 38px Kanit,sans-serif';x.textAlign='center';x.fillText('KARIO',0,-4);x.fillText('KART 8',0,32)});
 an(178,322,.2,()=>weg('M-30 0L0-26L30 0L30 16L0-10L-30 16Z'));
 document.documentElement.style.setProperty('--muster',`url(${kachel.toDataURL()})`);for(const k in tx)delete tx[k]}
kacheln();document.fonts?.load('italic 800 38px Kanit').then(kacheln,()=>{}); // nochmals, sobald die Schrift da ist
// Dasselbe Muster als Hintergrund für die 3D Bühne. asp ist das Seitenverhältnis des Ausschnitts
function tapete(T,a,b,asp){const k=a+b+asp.toFixed(1);if(tx[k])return tx[k];const h=720,w=Math.max(64,Math.round(h*asp)),c=document.createElement('canvas');c.width=w;c.height=h;const x=c.getContext('2d'),g=x.createLinearGradient(0,0,w*.3,h);g.addColorStop(0,a);g.addColorStop(1,b);x.fillStyle=g;x.fillRect(0,0,w,h);x.globalAlpha=.13;x.rotate(-.12);x.translate(-120,20);x.fillStyle=x.createPattern(kachel,'repeat');x.fillRect(-200,-200,w+800,h+800);
 const t=tx[k]=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;return t}

/* ---------- Leiste unten ---------- */
const text=s=>{$('ft').innerHTML=s||''};
function leiste(){const s=cur(),da=LEISTE.includes(s),[a,b,l,r]=D.tasten();$('fuss').hidden=!da;document.body.classList.toggle('mitfuss',da);if(!da)return;
 $('fz').style.visibility=s==='menu'?'hidden':'';const kz=$('fz').firstElementChild;kz.textContent=pad()?b:D.zTaste();kz.hidden=!pad()&&touch()||pad()&&b==='Zurück';$('fz').lastElementChild.textContent=s==='lobby'?'Raum verlassen':'Zurück';
 const rt=$(s).querySelector('.reiter')||s==='wagen'||s==='solo';$('fh').innerHTML=pad()?(rt?`<span><kbd>${l}</kbd><kbd>${r}</kbd>Blättern</span>`:'')+(s==='sofa'?'':`<span><kbd>${a}</kbd>${a==='OK'?'':'OK'}</span>`):touch()?'':s==='sofa'?'':'<span><kbd>Enter</kbd>OK</span>'}

/* ---------- Knöpfe ---------- */
function waehle(b,still){const s=b.closest('.scr').id;wahl[s]=b.id||b.dataset.w;for(const x of b.parentNode.children)x.classList.toggle('on',x===b);if(b.dataset.b)zeigBild(b.dataset.b);if(b.dataset.i)text(b.dataset.i);if(!still)b._schau?.()}
function anzahl(n){zahl=Math.min(4,Math.max(2,n));store.set('spieler',zahl);for(const u of $('bMehr').querySelectorAll('u'))u.classList.toggle('an',+u.dataset.n===zahl)}
const hin=e=>{const b=e.target.closest?.('.scr .mk');if(b){if(!b.classList.contains('on'))waehle(b);const u=e.type==='pointerover'&&e.target.closest('u[data-n]');if(u)anzahl(+u.dataset.n)}else{const i=e.target.closest?.('.scr [data-i]');if(i)text(i.dataset.i)}};
addEventListener('pointerover',e=>{if(e.pointerType==='mouse')hin(e)});addEventListener('focusin',hin);
// Bestätigen: der Knopf blitzt kurz auf, dann geht es weiter
function knopf(b,f){b.onclick=e=>{const u=e.target.closest?.('u[data-n]');if(u)anzahl(+u.dataset.n);waehle(b,true);if(b._los)return;b.classList.add('los');const weg=()=>{b._los=0;b.classList.remove('los');f(e)};if(e.isTrusted){b._los=1;const s=cur();setTimeout(()=>cur()===s?weg():(b._los=0,b.classList.remove('los')),190)}else weg()}}
const mk=(o,b)=>{const e=document.createElement('button');e.className='mk';e.dataset.w=o.w;e.dataset.i=o.i;if(b)e.dataset.b=b;e.innerHTML=`<i>${o.s}</i><span>${o.t}</span>`;e._schau=o.schau;knopf(e,o.f);return e};
/* Untermenü: a ist einzel oder mehr */
function modus(a){art=a;const L=[{w:'cup',t:'Cup fahren',s:D.symbol('pokal'),i:'Vier Rennen hintereinander. Die Punkte zählen, am Schluss wartet der Pokal.',f:()=>D.gang('cup')},
  a==='einzel'&&{w:'zeit',t:'Zeitfahren',s:D.symbol('stoppuhr'),i:'Allein auf der Strecke mit drei Pilzen. Knack deine Bestzeit gegen deinen eigenen Geist.',f:()=>D.gang('zeit')},
  {w:'solo',t:'Einzelrennen',s:D.symbol('fahne'),i:'Eine Strecke nach Wahl, Runden und Gegner stellst du selber ein.',f:()=>D.gang('solo')}].filter(Boolean);
 $('mKopf').innerHTML=a==='einzel'?'Einzelspieler <u>1P</u>':`Mehrspieler <u>${zahl}P</u>`;$('mList').replaceChildren(...L.map(o=>mk(o,a==='einzel'?'einzel':'mehr')));D.show('modus')}

/* ---------- Wird bei jedem Bildschirmwechsel gerufen ---------- */
/* Wechsel zwischen zwei Bildschirmen: der alte gleitet hinaus, der neue herein, vorwärts von rechts, zurück von links.
   Ändert sich auch der Hintergrund, zieht der alte als Kopie mit gelber Kante weg. Bewegt wird nur translate, das bleibt flüssig */
const STUFE={titel:0,menu:1,net:2,sofa:2,modus:3,lobby:3,gang:4,chars:5,wagen:6,cups:7,solo:7,bereit:8,set:9,ed:9,ecode:10,laden:11},RUHIG=['titel','film','sieger','res','pause'];
let vorher='menu',lauf=0,geist=null;
function wechsel(b,m){const a=vorher;vorher=b;if(a===b)return;const nr=++lauf,vor=(STUFE[b]??5)>=(STUFE[a]??5)?'wvor':'wrueck',A=a&&$(a),B=b&&$(b),titel=document.body.classList.contains('vomtitel');
 for(const e of document.querySelectorAll('.scr.geht,.scr.kommt,.scr.hinter')){e.classList.remove('geht','kommt','hinter','wvor','wrueck');e.inert=false}
 geist?.remove();geist=null;hg.classList.remove('herein','wvor','wrueck');
 if(titel||a==='titel')return;
 if(b==='bereit'&&A){A.classList.add('hinter');A.inert=true}
 else if(A&&!RUHIG.includes(a)){A.classList.add('geht',vor);A.inert=true}
 if(B&&!RUHIG.includes(b)&&b!=='laden'&&b!=='bereit')B.classList.add('kommt',a==='bereit'?'still':vor);if(a!=='bereit')B?.classList.remove('still');
 const alt=hg.hidden?'':hg.dataset.m;
 if(b&&alt!==m){if(alt){geist=hg.cloneNode(true);geist.removeAttribute('id');geist.className='geist '+(b==='laden'?'steht':vor);hg.after(geist)}else if(a)hg.classList.add('herein',vor)}
 setTimeout(()=>{if(nr!==lauf)return;if(A&&b!=='bereit'){A.classList.remove('geht','wvor','wrueck');A.inert=false}geist?.remove();geist=null;hg.classList.remove('herein','wvor','wrueck')},480)}
function zeig(s){const m=s==='menu'||s==='modus'||s==='net'?'bild':MUSTER.includes(s)?s==='gang'?'fenster':'muster':'';wechsel(s,m);hg.hidden=!m;hg.dataset.m=m;leiste();if(!LEISTE.includes(s))return;
 if(NAME[s])text(NAME[s]);if(s==='net')zeigBild('online');
 if(s==='menu'||s==='modus'||s==='gang'){const L=[...$(s).querySelectorAll('.mk')];if(L.length)waehle(L.find(b=>s==='gang'?b.classList.contains('on'):(b.id||b.dataset.w)===wahl[s])||L[0])}}
// Liegt etwas Deckendes vor dem Rennen im Hintergrund, muss es niemand zeichnen
const verdeckt=()=>!hg.hidden&&(hg.dataset.m==='muster'||hg.dataset.m==='bild'&&ebene.children.length>0);
$('fz').onclick=()=>D.zurueck();
for(const n of['einzel','mehr','online','garage','bauen'])setTimeout(()=>laden(n),1200);
anzahl(zahl);
// Vom Startbildschirm her: dasselbe Bild steht ohne Überblendung schon da
function sofort(n){bild=n;const i=document.createElement('i');i.className='jetzt';i.style.backgroundImage=`url("${laden(n).src}")`;ebene.replaceChildren(i)}
return{sofort,bildUrl:n=>laden(n).src,zeig,leiste,text,modus,mk,knopf,anzahl,tapete,verdeckt,get zahl(){return zahl},get art(){return art}}}
