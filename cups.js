/* Cups: je vier Rennen, 24 Strecken kommen genau einmal vor, weitere stehen auf den Seiten danach. t sind die ids der Strecken, f die Farbe. Die Embleme liegen in cups/ */
export const CUPS=[
{id:'ruebli',n:'Rüebli Cup',f:'#ff7417',t:['land2','papier','chilbi2','dino']},
{id:'znueni',n:'Znüni Cup',f:'#d93829',t:['kueche','haus','schoggi','uhr']},
{id:'edelweiss',n:'Edelweiss Cup',f:'#2589c8',t:['eis2','weihnacht','gotthard','drache']},
{id:'schatz',n:'Schatz Cup',f:'#1fb8a8',t:['tief','pirat','fluss','pharao']},
{id:'laternen',n:'Laternen Cup',f:'#7a3fc0',t:['hafen2','pixel','flipper','schloss']},
{id:'raketen',n:'Raketen Cup',f:'#e0457b',t:['wolken','tornado','vulkan','orbit']}];
// Klassiker Cups: eigene Seite hinter dem Knopf unten rechts. '' ist ein Platz für eine Strecke, die noch kommt. Gesperrt, bis alle vier Strecken da sind (siehe offen() in index.html)
export const KLASSIK=[{id:'klassik',n:'Klassiker Cup',f:'#c8452e',t:['donner','marroni','pulver','bach']}];
export const ALLECUPS=[...CUPS,...KLASSIK];
export const PUNKTE=[15,12,10,9,8,7,6,5,4,3,2,1];
// Sterne wie beim Vorbild: 60 Punkte (alle vier Rennen gewonnen) drei, ab 57 zwei, ab 54 einer. Nur zum goldenen Pokal
export const sterne=(platz,p)=>platz>1?0:p>=60?3:p>=57?2:p>=54?1:0;
// Kleiner Pokal für die Cup Auswahl: r 1 Gold, 2 Silber, 3 Bronze, n Sterne
export const pokalBild=(r,n=0)=>{const[a,b,c]=[['#fff3a0','#ffc21f','#a86a00'],['#ffffff','#c8d3df','#6d7b8c'],['#ffd3a8','#d9813f','#7d3f14']][r-1],i='pk'+r;return`<svg viewBox="0 0 64 64" aria-hidden="true"><defs><linearGradient id="${i}" x1="0" x2="1"><stop offset="0" stop-color="${b}"/><stop offset=".3" stop-color="${a}"/><stop offset=".62" stop-color="${b}"/><stop offset="1" stop-color="${c}"/></linearGradient></defs><g stroke="#1b2331" stroke-width="3" stroke-linejoin="round"><path d="M17 13H8C7 25 13 32 22 33M47 13h9C57 25 51 32 42 33" fill="none" stroke-width="8.5"/><path d="M17 13H8C7 25 13 32 22 33M47 13h9C57 25 51 32 42 33" fill="none" stroke="${b}" stroke-width="3.6"/><path d="M15 7H49C49 25 45 38 35 41V47H44V56H20V47H29V41C19 38 15 25 15 7Z" fill="url(#${i})"/><path d="M20 50H44V57H20Z" fill="#2a3040"/></g></svg>${n?`<i class="st">${'<s class="da"></s>'.repeat(n)}</i>`:''}`};
// v multipliziert das Tempo, der Wert ist auch Teil der Bestzeiten
export const TEMPO=[{v:.84,n:'Gemütlich',t:'Zum Kennenlernen',f:'#b8e04a'},{v:1,n:'Normal',t:'So ist es gedacht',f:'#ffc629'},{v:1.17,n:'Schnell',t:'Jetzt muss man driften',f:'#ff7417'},{v:1.32,n:'Irrsinn',t:'Selber schuld',f:'#d93829'}];
export const zeichen=c=>`<svg viewBox="0 0 64 64" aria-hidden="true"><image href="cups/${c.id}.webp?v=1" width="64" height="64"/></svg>`;
// Tachometer zum Tempo i
export const tacho=i=>Symbol64('tempo'+i);
