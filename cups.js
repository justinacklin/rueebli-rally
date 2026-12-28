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
export const tacho=i=>Symbol64('tempo'+i);
