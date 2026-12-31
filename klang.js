/* Ton von Kario Kart 8. Lieder mit Gemini aufgenommen liegen in lieder/ (Liste in lieder/liste.js). Fehlt eine Aufnahme oder lädt sie nicht,
   erzeugt der Browser das Lied aus noten.js. Geräusche liegen als echte Aufnahmen in sfx/ (Liste in sfx/liste.js),
   Melodien und Pieptöne aus effekte.js entstehen im Browser. Fehlt eine Aufnahme, springt auch dort das Rezept aus effekte.js ein.
   Es klingt immer nur ein Lied. Vor jedem Wechsel wird das alte ausgeblendet. */
window.Klang=(()=>{
const SEMI={C:0,D:2,E:4,F:5,G:7,A:9,B:11},midi=n=>{const o=n.match(/-?\d+$/)[0];let s=SEMI[n[0]]+(+o+1)*12;for(const c of n.slice(1,-o.length))s+=c==='#'?1:-1;return s},hz=n=>440*Math.pow(2,(n-69)/12);
const AK={'':[0,4,7],m:[0,3,7],7:[0,4,7,10],m7:[0,3,7,10],maj7:[0,4,7,11],sus4:[0,5,7]},akkord=s=>{const m=s.match(/^([A-G][#b]?)(.*)$/),r=midi(m[1]+'4');return(AK[m[2]]||AK['']).map(i=>{let n=r+i;while(n>70)n-=12;return n})};
const rausch=(a,d)=>{const b=a.createBuffer(1,Math.ceil(a.sampleRate*d),a.sampleRate),x=b.getChannelData(0);for(let i=0;i<x.length;i++)x[i]=Math.random()*2-1;return b};
const SR=32000;
/* ---------- Fanfare für den Kameraflug: drei Takte und ein Schlussschlag ----------
   Sie steht in der Tonart der Strecke und nimmt deren Instrumente, jede Strecke klingt also anders */
function auftakt(id){const N=window.NOTEN,S=N.find(s=>s.id===id)||N[1],c=S.takte[0].match(/^0([A-G][#b]?)(m(?!aj))?/),moll=!!c[2],m=s=>moll?s.replace(/A(?=\d)/g,'Ab').replace(/E(?=\d)/g,'Eb'):s,x=moll?'m':'';
 return{id:'auf_'+id,bpm:104,swing:0,lead:S.lead,harm:S.harm===S.lead?'brass':S.harm,einmal:true,tr:(midi(c[1]+'4')%12+6)%12-6,takte:[
 '0C'+x+'|'+m('0,2,C5 2,1,C5 3,1,C5 4,2,E5 6,2,G5 8,3,C6 11,1,B5 12,2,G5 14,2,E5')+'|'+m('0,2,G4 2,1,G4 3,1,G4 4,2,C5 6,2,E5 8,3,G5 11,1,G5 12,2,E5 14,2,C5')+'|0,2,C2 2,1,C2 3,1,C2 4,2,C3 6,2,C2 8,2,C2 10,2,C3 12,2,G2 14,2,Bb2|0 3 6 8 11 14|4 12|0:90 2:60 4:80 6:60 8:85 10:60 12:80 14:70|2 3 6 10 11 14',
 '0Ab 8Bb|0,3,C6 3,1,Bb5 4,2,Ab5 6,2,C6 8,3,D6 11,1,C6 12,2,Bb5 14,2,D6|0,3,Eb5 3,1,Eb5 4,2,C5 6,2,Eb5 8,3,F5 11,1,F5 12,2,D5 14,2,F5|0,2,Ab1 2,2,Ab2 4,2,Ab1 6,2,Ab2 8,2,Bb1 10,2,Bb2 12,2,Bb1 14,2,Bb2|0 3 6 8 11 14|4 12 15|0:85 2:60 4:80 6:60 8:85 10:60 12:80 14:70|2 3 6 10 11 14',
 '0F'+x+' 8G|'+m('0,2,A5 2,2,C6 4,2,A5 6,2,F5 8,1,G5 9,1,A5 10,1,B5 11,1,C6 12,2,D6 14,2,B5')+'|'+m('0,2,F5 2,2,A5 4,2,F5 6,2,C5 8,2,D5 10,2,D5 12,2,G5 14,2,F5')+'|0,2,F1 2,2,F2 4,2,F1 6,2,A1 8,2,G1 10,2,G2 12,1,G1 13,1,G1 14,1,G2 15,1,B1|0 3 6 8 10 12 14|4 8 9 10 11 12 13 14 15|0:85 2:60 4:80 6:60 8:90 9:50 10:85 11:50 12:90 13:60 14:90 15:70|2 6 8 10 12 14'.replace('A1',moll?'Ab1':'A1'),
 '0C'+x+'|0,1,C6 2,7,C6|'+m('0,1,G5 2,7,E5')+'|0,1,C2 2,6,C2|0 2|0 2|0:90 2:90|0']}}
/* ---------- Ein Lied als Schleife berechnen ---------- */
async function lied(S){
 const st=60/S.bpm/4,tr=S.tr||0,len=S.takte.length*16*st,tail=1.6,a=new OfflineAudioContext(2,Math.ceil((len+tail)*SR),SR),nb=rausch(a,2);
 const out=a.createDynamicsCompressor();out.threshold.value=-15;out.ratio.value=4;out.attack.value=.004;out.release.value=.16;const mg=a.createGain();mg.gain.value=.8;mg.connect(out).connect(a.destination);
 // Kleiner Raum
 const hall=a.createConvolver(),ir=a.createBuffer(2,SR*1.1,SR);for(let c=0;c<2;c++){const x=ir.getChannelData(c);for(let i=0;i<x.length;i++)x[i]=(Math.random()*2-1)*Math.pow(1-i/x.length,3.2)}hall.buffer=ir;const hg=a.createGain();hg.gain.value=.5;hall.connect(hg).connect(mg);
 const bus=(g,pan,send)=>{const n=a.createGain(),p=a.createStereoPanner();n.gain.value=g;p.pan.value=pan;n.connect(p).connect(mg);if(send){const s=a.createGain();s.gain.value=send;p.connect(s).connect(hall)}return n};
 const at=(b,s)=>(b*16+s+(s%4===2?S.swing*2:s%2?S.swing:0))*st;
 const env=(t,d,g,at_,dec,sus,rel)=>{const v=a.createGain();v.gain.setValueAtTime(0,t);v.gain.linearRampToValueAtTime(g,t+at_);v.gain.setTargetAtTime(g*sus,t+at_,dec);v.gain.setTargetAtTime(0,t+Math.max(d,at_),rel);return v};
 const osc=(ty,f,t,e,dst,g=1,det=0,vib)=>{const o=a.createOscillator();o.type=ty;o.frequency.value=f;o.detune.value=det;if(vib){const l=a.createOscillator(),lg=a.createGain();l.frequency.value=vib[0];lg.gain.setValueAtTime(0,t);lg.gain.linearRampToValueAtTime(vib[1],t+.25);l.connect(lg).connect(o.detune);l.start(t);l.stop(e)}if(g!==1){const v=a.createGain();v.gain.value=g;o.connect(v).connect(dst)}else o.connect(dst);o.start(t);o.stop(e)};
 const flt=(ty,f0,f1,t,tc,q,dst)=>{const f=a.createBiquadFilter();f.type=ty;f.Q.value=q;f.frequency.setValueAtTime(f0,t);f.frequency.setTargetAtTime(f1,t,tc);f.connect(dst);return f};
 const I={
  brass(f,t,d,g,o){const v=env(t,d*.9,g*.34,.02,.12,.7,.05);v.connect(o);const x=flt('lowpass',900,Math.min(6000,f*5),t,.03,1.2,v);osc('sawtooth',f,t,t+d+.4,x,1,-7);osc('sawtooth',f,t,t+d+.4,x,1,7);osc('square',f/2,t,t+d+.4,x,.3)},
  accordion(f,t,d,g,o){const v=env(t,d*.92,g*.24,.018,.2,.8,.04);v.connect(o);const x=flt('lowpass',3800,2800,t,.2,.7,v);osc('square',f,t,t+d+.3,x,.7,-9);osc('sawtooth',f,t,t+d+.3,x,.8,10);osc('square',f*2,t,t+d+.3,x,.28,4)},
  bell(f,t,d,g,o){const e=t+Math.max(d,.3)+.9,v=env(t,.01,g*.55,.003,.3,0,.34);v.connect(o);osc('sine',f,t,e,v);osc('triangle',f*2,t,e,v,.22,3);const w=env(t,.01,g*.2,.002,.08,0,.09);w.connect(o);osc('sine',f*3.98,t,t+.6,w)},
  synth(f,t,d,g,o){const v=env(t,d*.95,g*.25,.012,.25,.75,.09);v.connect(o);const x=flt('lowpass',5200,Math.max(1400,f*2.4),t,.16,3,v);osc('sawtooth',f,t,t+d+.6,x,1,-11);osc('sawtooth',f,t,t+d+.6,x,1,11);osc('square',f/2,t,t+d+.6,x,.4)},
  whistle(f,t,d,g,o){const v=env(t,d*.92,g*.5,.03,.3,.85,.05);v.connect(o);osc('sine',f,t,t+d+.3,v,1,0,[5.6,16]);osc('triangle',f*2,t,t+d+.3,v,.1)},
  organ(f,t,d,g,o){const v=env(t,d*.8,g*.3,.008,.1,.8,.03);v.connect(o);for(const[m,q]of[[.5,.4],[1,1],[2,.5],[3,.25]])osc('sine',f*m,t,t+d+.2,v,q)},
  pluck(f,t,d,g,o){const v=env(t,.02,g*.5,.003,.14,0,.13);v.connect(o);const x=flt('lowpass',5000,500,t,.07,4,v);osc('sawtooth',f,t,t+.9,x);osc('square',f,t,t+.9,x,.4,8)},
  guitar(f,t,d,g,o){const v=env(t,.02,g*.6,.003,.2,0,.2);v.connect(o);const x=flt('lowpass',3600,900,t,.1,1.5,v);osc('triangle',f,t,t+1.1,x);osc('sawtooth',f,t,t+1.1,x,.35,5)}};
 const nz=(t,d,ty,f,q,g,dst)=>{const s=a.createBufferSource(),x=a.createBiquadFilter(),v=a.createGain();s.buffer=nb;x.type=ty;x.frequency.value=f;x.Q.value=q;v.gain.setValueAtTime(g,t);v.gain.exponentialRampToValueAtTime(.0008,t+d);s.connect(x).connect(v).connect(dst);s.start(t,Math.random()*1.5,d+.02)};
 const swp=(t,d,f0,f1,g,dst)=>{const o=a.createOscillator(),v=a.createGain();o.frequency.setValueAtTime(f0,t);o.frequency.exponentialRampToValueAtTime(f1,t+d*.45);v.gain.setValueAtTime(g,t);v.gain.exponentialRampToValueAtTime(.0008,t+d);o.connect(v).connect(dst);o.start(t);o.stop(t+d)};
 const L=bus(.92,0,.22),H=bus(.42,-.32,.25),B=bus(.62,0,0),D=bus(.85,0,.05),C=bus(.2,.34,.3),X=bus(.4,.25,.12);
 const takt=(z,b)=>{const[ch,l,h,ba,k,s,hh,p]=z.split('|').map(x=>x.split(' ').filter(Boolean));
  const no=(e,f)=>{const[q,d,n]=e.split(',');f(at(b,+q),+d*st,hz(midi(n)+tr))};
  l.forEach(e=>no(e,(t,d,f)=>I[S.lead](f,t,d,1,L)));h.forEach(e=>no(e,(t,d,f)=>I[S.harm](f,t,d,1,H)));
  ba.forEach(e=>no(e,(t,d,f)=>{const v=env(t,d*.86,.62,.006,.18,.6,.03);v.connect(B);const x=flt('lowpass',f*9,f*3.2,t,.07,2.5,v);osc('sawtooth',f,t,t+d+.2,x,.7);osc('sine',f,t,t+d+.2,v,.8)}));
  // Akkorde als kurze Schläge auf den Nebenzeiten
  const ak=ch.map(c=>{const m=c.match(/^(\d+)([A-G].*)$/);return[+m[1],akkord(m[2])]});for(const q of[2,6,10,14]){const c=ak.filter(x=>x[0]<=q).pop();c&&c[1].forEach(n=>I.organ(hz(n+tr),at(b,q),st*1.2,1,C))}
  k.forEach(q=>{const t=at(b,+q);swp(t,.24,165,46,.95,D);nz(t,.012,'highpass',2500,.7,.25,D)});
  s.forEach(q=>{const t=at(b,+q),g=+q%4?.32:.55;nz(t,.17,'bandpass',2100,.7,g*1.5,D);swp(t,.11,260,170,g*.7,D)});
  hh.forEach(e=>{const[q,v]=e.split(':');nz(at(b,+q),+q%4===2?.07:.04,'highpass',7800,.8,+v/100*.24,D)});
  p.forEach(q=>swp(at(b,+q),.09,+q%8<4?620:470,+q%8<4?540:400,.34,X));
  if(b%8===0)nz(at(b,0),1.1,'highpass',5200,.5,.2,D)};
 // Takt für Takt planen, damit nie alle Noten gleichzeitig rechnen. Firefox kennt suspend hier nicht und plant alles auf einmal
 takt(S.takte[0],0);for(let b=1;b<S.takte.length;b++)if(a.suspend)a.suspend(b*16*st-.05).then(()=>{takt(S.takte[b],b);a.resume()});else takt(S.takte[b],b);
 const r=await a.startRendering(),n=S.einmal?r.length:Math.round(len*SR),d=[0,1].map(c=>{const x=r.getChannelData(c),y=x.slice(0,n);for(let i=n;i<x.length;i++)y[i-n]+=x[i];return y});
 // Alle Lieder gleich laut
 let e=0;for(let i=0;i<n;i+=7)e+=d[0][i]*d[0][i]+d[1][i]*d[1][i];const g=Math.min(4,.15/Math.sqrt(e/(n/7*2)+1e-9));return{d:d.map(x=>x.map(v=>Math.tanh(v*g))),n}}

/* ---------- Aufnahme laden ----------
   Das Lied läuft einmal von vorne und dann in der Schleife weiter. Anfang und Länge der Schleife stehen in LIEDER, die Naht ist in der Datei schon überblendet */
const NURECHT=['menu','titel2','pause','ziel','stern'],HALT=['pause','stern']; // HALT: hält das laufende Lied nur an, danach geht es an derselben Stelle weiter
let fanfare=null; // gilt für alle Strecken, darum nur einmal laden
async function aufnahme(a,n){const auf=n.startsWith('auf_');if(auf){if(fanfare)return fanfare;n='fanfare'}const L=window.LIEDER?.[n];if(!L)return null;const ab=new AbortController(),t=setTimeout(()=>ab.abort(),auf?12000:45000);
 try{const r=await fetch('lieder/'+n+'.mp3?v='+L[2],{signal:ab.signal,priority:'high'});if(!r.ok)throw Error(r.status);const b=await a.decodeAudioData(await r.arrayBuffer());if(auf)fanfare=b;else b.schleife=[L[0],L[0]+L[1]];return b}catch(e){console.warn('Aufnahme nicht geladen:',n,e);return null}finally{clearTimeout(t)}}

/* ---------- Geräusche laden ----------
   MP3 hat vorne je nach Browser etwas Stille, darum beginnt jede Aufnahme erst beim ersten hörbaren Ton (an) */
/* Windows unterscheidet Gross und klein nicht: use_T.mp3 und use_t.mp3 wären dort dieselbe Datei */
const SFXDATEI={use_T:'use_stern'};
async function geraeusche(a,T){for(const[n,[z]]of Object.entries(window.SFX||{}))for(let i=0;i<z;i++)fetch('sfx/'+(SFXDATEI[n]||n)+(z>1?i+1:'')+'.mp3?v='+SFXV,{priority:'low'}).then(r=>{if(!r.ok)throw Error(r.status);return r.arrayBuffer()}).then(b=>a.decodeAudioData(b)).then(b=>{const x=b.getChannelData(0);let j=0;while(j<x.length&&Math.abs(x[j])<.004)j++;b.an=Math.max(0,j/b.sampleRate-.002);(T[n]||=[]).push(b)}).catch(e=>console.warn('Geräusch fehlt:',n,e))}

return store=>({ac:null,geteilt:null,sfx:{},
 // Splitscreen: beide Rahmen spielen über den Tonausgang und die Lieder der Hauptseite, je etwas nach links und rechts
 teile(snd,pan){this.geteilt={snd,pan};this.bufs=snd.bufs;this.sfx=snd.sfx;this.jobs=snd.jobs},
 aus(){if(!this.ac)return;try{this.cur?.s.stop();for(const o of[this.el,...this.eo.map(x=>x[0]),this.lt.s,this.lg.s,this.lw.s,...Object.values(this.kl||{}).map(x=>x.s)])o.stop();this.out.disconnect();this.pan?.disconnect()}catch{}this.ac=this.kl=null},vm:store.get('vm',.7),vs:store.get('vs',.85),mAn:store.get('mAn',store.get('vm',.7)>0),sAn:store.get('sAn',store.get('vs',.85)>0),bufs:{},jobs:{},want:null,cur:null,merk:{},last:{},letzt:{},
 init(){if(this.ac)return;try{const g=this.geteilt;if(g&&!g.snd.ac)return;const a=this.ac=g?g.snd.ac:new(window.AudioContext||webkitAudioContext)();this.out=a.createDynamicsCompressor();this.out.threshold.value=-10;this.out.ratio.value=5;if(g){const p=this.pan=a.createStereoPanner();p.pan.value=g.pan;this.out.connect(p).connect(a.destination)}else this.out.connect(a.destination);
  this.m=a.createGain();this.mu=a.createGain();this.du=a.createGain();this.m.connect(this.out);this.mu.connect(this.du).connect(this.out);this.nb=rausch(a,2);this.vol();if(!g)geraeusche(a,this.sfx);
  const lp=(ty,f,q)=>{const s=a.createBufferSource(),x=a.createBiquadFilter(),g=a.createGain();s.buffer=this.nb;s.loop=true;x.type=ty;x.frequency.value=f;x.Q.value=q;g.gain.value=0;s.connect(x).connect(g).connect(this.m);s.start();return{x,g,s}};
  // Motor: zwei Zylinder plus Knattern, dazu Schleifen für Reifen, Wiese und Fahrtwind
  this.ef=a.createBiquadFilter();this.ef.type='lowpass';this.ef.Q.value=2;this.eg=a.createGain();this.eg.gain.value=0;this.es=a.createGain();this.es.gain.value=.75;this.el=a.createOscillator();const lg=a.createGain();lg.gain.value=.25;this.el.type='square';this.el.connect(lg).connect(this.es.gain);this.el.start();
  this.eo=[['sawtooth',1,.8],['square',.5,.7],['triangle',2.01,.3]].map(([t,m,g])=>{const o=a.createOscillator(),v=a.createGain();o.type=t;v.gain.value=g;o.connect(v).connect(this.ef);o.start();return[o,m]});this.ef.connect(this.es).connect(this.eg).connect(this.m);
  this.lt=lp('bandpass',1700,3);this.lg=lp('lowpass',420,1);this.lw=lp('bandpass',700,.8)}catch{this.ac=null}},
 vol(){if(!this.ac)return;const t=this.ac.currentTime;this.m.gain.setTargetAtTime(this.sAn?this.vs:0,t,.02);this.mu.gain.setTargetAtTime(this.mAn?this.vm*.8:0,t,.02)},
 set(k,v){this[k]=v;store.set(k,v);this.vol()},
 // Einen Effekt spielen. g Lautstärke, r Tonhöhe
 play(n,g=1,r=1){const a=this.ac,E=window.EFFEKTE[n],B=this.sfx[n];if(!a||!E&&!B||a.state!=='running'||!this.sAn||this.vs<=0)return;const now=a.currentTime;if(now-(this.last[n]??-9)<.035)return;this.last[n]=now;
  // Echte Aufnahme: von mehreren nie zweimal dieselbe, dazu jedes Mal eine Spur höher oder tiefer
  if(B){const L=window.SFX[n],i=B.length>1?(this.letzt[n]=((this.letzt[n]??-1)+1+Math.floor(Math.random()*(B.length-1)))%B.length):0,s=a.createBufferSource(),v=a.createGain();s.buffer=B[i];s.playbackRate.value=r*(1+(Math.random()-.5)*(L[2]??.06));v.gain.value=g*L[1];s.connect(v).connect(this.m);s.start(now,B[i].an);return}
  for(const s of E){const t=now+s.t,v=a.createGain(),A=Math.min(s.a||.003,s.d*.5);v.gain.setValueAtTime(.0001,t);v.gain.linearRampToValueAtTime(s.g*g,t+A);v.gain.exponentialRampToValueAtTime(.0006,t+s.d);v.connect(this.m);let o;
   if(s.w==='noise'){o=a.createBufferSource();o.buffer=this.nb;o.loop=true}else{o=a.createOscillator();o.type=s.w;o.frequency.setValueAtTime(s.f[0]*r,t);o.frequency.exponentialRampToValueAtTime(s.f[1]*r,t+s.d);if(s.v){const l=a.createOscillator(),lg=a.createGain();l.frequency.value=s.v[0];lg.gain.value=s.v[1];l.connect(lg).connect(o.frequency);l.start(t);l.stop(t+s.d)}}
   if(s.ft){const f=a.createBiquadFilter();f.type=s.ft;f.Q.value=s.q||1;f.frequency.setValueAtTime(s.ff[0],t);f.frequency.exponentialRampToValueAtTime(s.ff[1],t+s.d);o.connect(f).connect(v)}else o.connect(v);
   s.w==='noise'?o.start(t,Math.random()):o.start(t);o.stop(t+s.d+.02)}},
 duck(d=1.6){if(!this.ac)return;const g=this.du.gain,t=this.ac.currentTime;g.cancelScheduledValues(t);g.setTargetAtTime(.28,t,.04);g.setTargetAtTime(1,t+d,.25)},
 // Motor: Drehzahl folgt dem Gas. Beim Fahren vier Gänge, im Countdown heult er im Stand auf
 loops(k,on,gas,stand){if(!this.ac)return;this.laufe();const K=this.kl||{};const a=this.ac,t=a.currentTime,S=(p,v,c=.06)=>p.setTargetAtTime(v,t,c),v=on?Math.abs(k.v):0,air=on&&k.air,bo=on&&k.boostT>0;
  let u;if(stand)u=gas?.92+Math.sin(t*47)*.05:.12;else{const x=Math.min(3.99,v/31*4),g=Math.floor(x);u=v>31?.9+(v-31)*.012:.26+g*.09+(x-g)*(.62-g*.09);if(!gas)u*=.72;if(air&&gas)u=Math.min(1.15,u+.22);if(bo)u+=.12;if(v<2)u=gas?.6:.1}
  if(gas&&!this.og&&on){this.stoss=t;if(!K.motor){const s=a.createBufferSource(),x=a.createBiquadFilter(),g=a.createGain();s.buffer=this.nb;x.type='bandpass';x.frequency.setValueAtTime(320,t);x.frequency.exponentialRampToValueAtTime(1500,t+.16);x.Q.value=1.6;g.gain.setValueAtTime(.001,t);g.gain.linearRampToValueAtTime(.32,t+.03);g.gain.exponentialRampToValueAtTime(.001,t+.24);s.connect(x).connect(g).connect(this.m);s.start(t,Math.random());s.stop(t+.26)}}
  if(!gas&&this.og&&on&&(stand||v>12))for(const d of[.05,.13])this.knall(t+d);this.og=gas;
  const st=Math.max(0,1-(t-(this.stoss??-9))/.35),f=42+u*118,la=gas?1:0;for(const[o,m]of this.eo)S(o.frequency,f*m,stand?.09:.045);S(this.el.frequency,f/4,.05);S(this.ef.frequency,220+u*900+la*620+st*900,.05);S(this.ef.Q,2+la*2.5);const eg=on?.045+la*.05+st*.05+(bo?.02:0):0;S(this.eg.gain,K.motor?0:eg,.05);
  if(K.motor){const M=K.motor;S(M.s.playbackRate,.5+u*1.05,stand?.09:.045);S(M.x.frequency,700+u*2600+la*2600+st*2500,.06);S(M.g.gain,eg*2.1,.05)}
  const sl=on&&!air?Math.max(k.drift?.55:0,Math.min(1,Math.max(0,Math.abs(k.slip)-.15)*3)):0;S(this.lt.g.gain,K.reifen?0:sl*.13,.04);S(this.lt.x.frequency,1250+v*18+Math.abs(k?.slip||0)*500);const wi=on&&k.off?Math.min(1,v/14)*.34:0,fw=on?(k.glide?.3:k.wind>0?.24:k.boostT>0?.12:v>24?.03:0):0;S(this.lg.g.gain,K.wiese?0:wi);S(this.lw.g.gain,K.wind?0:fw,.12);
  if(K.reifen){S(K.reifen.g.gain,sl*.1,.05);S(K.reifen.s.playbackRate,.88+v*.006+Math.abs(k?.slip||0)*.15)}if(K.wiese){S(K.wiese.g.gain,wi*.42);S(K.wiese.s.playbackRate,.75+Math.min(1,v/31)*.45)}if(K.wind){S(K.wind.g.gain,fw,.12);S(K.wind.s.playbackRate,.8+v*.012-(k?.glide?(k.pitch||0)*.3:0),.1)}
  S(this.lw.x.frequency,k?.glide?900-(k.pitch||0)*450:650+v*12,.1)},
 // Schleifen aus echten Aufnahmen starten, sobald sie geladen sind. Sie ersetzen dann die berechneten
 laufe(){const a=this.ac,K=this.kl||={};for(const n of['motor','reifen','wiese','wind']){const b=this.sfx['lauf_'+n]?.[0];if(K[n]||!b)continue;const s=a.createBufferSource(),x=a.createBiquadFilter(),g=a.createGain();s.buffer=b;s.loop=true;s.loopStart=b.an+.08;s.loopEnd=s.loopStart+window.SFX['lauf_'+n][3];x.type='lowpass';x.frequency.value=16000;g.gain.value=0;s.connect(x).connect(g).connect(this.m);s.start(0,s.loopStart);K[n]={s,x,g}}},
 // Fehlzündung beim Gaswegnehmen
 knall(t){const B=this.sfx.knall;if(B){const s=this.ac.createBufferSource(),v=this.ac.createGain(),b=B[Math.floor(Math.random()*B.length)];s.buffer=b;s.playbackRate.value=.9+Math.random()*.25;v.gain.value=window.SFX.knall[1];s.connect(v).connect(this.m);s.start(t,b.an);return}
  const a=this.ac,s=a.createBufferSource(),x=a.createBiquadFilter(),g=a.createGain();s.buffer=this.nb;x.type='lowpass';x.frequency.value=700;g.gain.setValueAtTime(.2,t);g.gain.exponentialRampToValueAtTime(.001,t+.06);s.connect(x).connect(g).connect(this.m);s.start(t,Math.random());s.stop(t+.07)},
 // Ein Lied im Voraus berechnen, damit es am Start sofort da ist. Eines nach dem andern, das schont schwache Geräte
 // eilig: kommt als Nächstes dran, sonst wartet das gewählte Lied auf alle, die man vorher in der Auswahl angetippt hat
 vor(n,eilig){const a=this.ac,J=this.jobs;if(!n||!a||this.bufs[n]||J.jetzt===n||n==='pause'&&!window.LIEDER?.pause||J.warte?.[n]>performance.now())return;const L=J.L||=[],i=L.indexOf(n);if(i>=0){if(!eilig||!i)return;L.splice(i,1)}eilig?L.unshift(n):L.push(n);if(J.jetzt)return;
  (async()=>{while(L.length){const n=J.jetzt=L.shift();try{let b=await aufnahme(a,n);
   // Lädt eine Aufnahme nicht, gleich nochmals versuchen. Im Menü, in der Pause und bei der Siegerehrung nie das berechnete Ersatzlied, im Rennen erst nach drei Fehlern
   if(!b&&window.LIEDER?.[n]){const f=(J.fehl||={})[n]=(J.fehl[n]||0)+1;if(f<3||NURECHT.includes(n)){(J.warte||={})[n]=performance.now()+Math.min(8000,400*2**f);continue}}
   if(!b){const r=await lied(n.startsWith('auf_')?auftakt(n.slice(4)):window.NOTEN.find(s=>s.id===n)||window.NOTEN.find(s=>s.id==='menu'));b=a.createBuffer(2,r.n,SR);r.d.forEach((d,i)=>b.copyToChannel(d,i))}this.raeumen();this.bufs[n]=b}catch(e){console.error(e)}}J.jetzt=null})()},
 // Aufnahmen brauchen viel Speicher: nur eine auf Vorrat behalten, dazu die laufende, die verlangte, das Pausenlied und das angehaltene Lied
 raeumen(){const B=this.bufs,K=Object.keys(B).filter(n=>B[n].schleife&&!HALT.includes(n)&&n!==this.want&&n!==this.cur?.n&&!(n in this.merk));while(K.length>1)delete B[K.shift()]},
 // Wird in jedem Bild aufgerufen: sorgt dafür, dass genau ein Lied läuft
 // ab: einmal abspielen, bei dieser Sekunde. Negativ heisst erst in so vielen Sekunden. Kleine Verspätung zählt nicht, das Lied beginnt trotzdem vorne
 // 'pause' hält das laufende Lied an: es blendet weich aus, das Pausenlied ein. 'stern' tut dasselbe, aber sofort. Danach geht es an derselben Stelle weiter (merk)
 lied(n,rate=1,ab){this.want=n;const a=this.ac;if(!a)return;
  this.vor(n,true);
  const c=this.cur,t=a.currentTime;if(c){c.p+=(t-c.t)*c.r;c.t=t}
  if(!HALT.includes(n))for(const k in this.merk)if(k!==n)delete this.merk[k];
  if(c&&c.n!==n){const w=n==='pause'||c.n==='pause'&&!!n,st=!w&&(n==='stern'||c.n==='stern');if(HALT.includes(n)&&c.s.loop&&c.n!=='pause'){const l=c.s.buffer.schleife||[0,c.s.buffer.duration];this.merk[c.n]=c.p<l[1]?c.p:l[0]+(c.p-l[0])%(l[1]-l[0])}
   c.g.gain.cancelScheduledValues(t);c.g.gain.setTargetAtTime(0,t,w?.2:.07);c.s.stop(t+(w?1.4:.4));this.free=t+(w?.5:st?n==='stern'?.03:.15:.42);this.weich=w||c.n==='stern'&&!!n;this.cur=null}
  if(this.cur){if(this.cur.r!==rate){this.cur.r=rate;this.cur.s.playbackRate.setTargetAtTime(rate,t,.25)}return}
  if(!n||!this.bufs[n]||a.state!=='running'||t<(this.free||0))return;const s=a.createBufferSource(),g=a.createGain(),m=this.merk[n]||0;delete this.merk[n];s.buffer=this.bufs[n];s.loop=ab===undefined;const sl=s.buffer.schleife;if(sl){s.loopStart=sl[0];s.loopEnd=sl[1]}s.playbackRate.value=rate;
  if(this.weich){g.gain.value=0;g.gain.setTargetAtTime(1,t,n==='pause'?.45:.3);this.weich=false}
  s.connect(g).connect(this.mu);s.start(ab<0?t-ab:0,m||(ab>.6?ab:0));this.cur={n,s,g,r:rate,t,p:m||(ab>.6?ab:0)}},
 render:lied})})();
