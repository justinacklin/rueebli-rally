/* Cups: je vier Rennen, alle 24 Strecken kommen genau einmal vor. t sind die ids der Strecken, f die Farbe. Die Embleme liegen in cups/ */
export const CUPS=[
{id:'ruebli',n:'Rüebli Cup',f:'#ff7417',t:['land2','papier','chilbi2','dino']},
{id:'znueni',n:'Znüni Cup',f:'#d93829',t:['kueche','haus','schoggi','uhr']},
{id:'edelweiss',n:'Edelweiss Cup',f:'#2589c8',t:['eis2','weihnacht','gotthard','drache']},
{id:'schatz',n:'Schatz Cup',f:'#1fb8a8',t:['tief','pirat','fluss','pharao']},
{id:'laternen',n:'Laternen Cup',f:'#7a3fc0',t:['hafen2','pixel','flipper','schloss']},
{id:'raketen',n:'Raketen Cup',f:'#e0457b',t:['wolken','tornado','vulkan','orbit']}];
export const PUNKTE=[15,12,10,9,8,7,6,5,4,3,2,1];
// v multipliziert das Tempo, der Wert ist auch Teil der Bestzeiten
export const TEMPO=[{v:.84,n:'Gemütlich',t:'Zum Kennenlernen',f:'#b8e04a'},{v:1,n:'Normal',t:'So ist es gedacht',f:'#ffc629'},{v:1.17,n:'Schnell',t:'Jetzt muss man driften',f:'#ff7417'},{v:1.32,n:'Irrsinn',t:'Selber schuld',f:'#d93829'}];
export const zeichen=c=>`<svg viewBox="0 0 64 64" aria-hidden="true"><image href="cups/${c.id}.webp?v=1" width="64" height="64"/></svg>`;
// Tachometer zum Tempo i
export const tacho=(i,f)=>{const a=-95+i*63,seg=[0,1,2,3].map(k=>{const p=x=>{const w=(x*63-126-90)*Math.PI/180;return`${(50+38*Math.cos(w)).toFixed(1)} ${(52+38*Math.sin(w)).toFixed(1)}`};return`<path d="M${p(k+.06)}A38 38 0 0 1 ${p(k+.94)}" stroke="${k<=i?f:'#efe2c2'}" stroke-width="13" stroke-linecap="butt"/>`}).join('');
 return`<svg viewBox="0 0 100 84" fill="none" aria-hidden="true"><circle cx="50" cy="52" r="47" fill="#1c1917"/>${seg}<circle cx="50" cy="52" r="28" fill="#fff8e6"/><path d="M50 52L50 22" stroke="#d93829" stroke-width="6" stroke-linecap="round" transform="rotate(${a} 50 52)"/><circle cx="50" cy="52" r="7" fill="#1c1917"/></svg>`};
