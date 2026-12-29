/* Glatte Fahrbahn. Die Kurve durch die Streckenpunkte knickt in Steigung und Querneigung bei jedem Punkt ein wenig. Hier wird beides
   nachgezogen: höchstens STEIL Steigung, höchstens KNICK Änderung davon pro Meter, und die Drehung um die eigene Achse (Twirl) läuft in einem Zug
   durch, mit weichem Anfang und Ende. Wo sich Strassen kreuzen, bleibt der Abstand in der Höhe, und das Startfeld bleibt, wie es ist */
export const STEIL=.3,KNICK=.0105,DREH=2.2,DRUCK=.07,ECKE=.052; // DREH: Grad pro Meter, DRUCK: Änderung davon pro Meter, ECKE: engste Kurve als 1 / Radius
const mod=(a,n)=>((a%n)+n)%n;
function weich(a,s,zu=0,J=null){const n=a.length,r=Math.ceil(s*2.6),w=[];let sum=0;for(let k=-r;k<=r;k++)sum+=w[k+r]=Math.exp(-k*k/(2*s*s));return a.map((_,i)=>{let q=0;for(let k=-r;k<=r;k++){if(J!=null){q+=w[k+r]*a[mod(Math.max(0,Math.min(n-1,mod(i-J,n)+k))+J,n)];continue}const j=i+k;q+=w[k+r]*(a[mod(j,n)]+Math.floor(j/n)*zu)}return q/sum})}
/* a: Werte am Kreis, d: Meter von Stelle zu Stelle, s1 und s2: Grenzen für Steigung und Krümmung, fest: Stellen, die bleiben,
   paare: [i, j, Abstand], a[i] bleibt mindestens so viel höher als a[j]. zu: um so viel wächst der Wert pro Runde */
function zwang(a,d,s1,s2,fest,paare,zu,mal){const n=a.length,b=Float64Array.from(a),g=i=>fest[i]?0:1;
 for(let z=0;z<mal;z++){let max=0;
  for(let q=0;q<n;q++){const i=z&1?n-1-q:q,j=(i+1)%n,h=(i-1+n)%n,oj=j<i?zu:0,oh=h>i?-zu:0,gi=g(i),gj=g(j),gh=g(h);
   let v=b[j]+oj-b[i],e=Math.abs(v)-s1*d[i];if(e>0&&gi+gj){e*=Math.sign(v)/(gi+gj)*1;b[i]+=e*gi;b[j]-=e*gj;max=Math.max(max,Math.abs(e))}
   v=(b[j]+oj-b[i])/d[i]-(b[i]-b[h]-oh)/d[h];const m=(d[i]+d[h])/2,f=Math.abs(v)-s2*m,G=gj+gh+4*gi;if(f>0&&G){const c=Math.sign(v)*f*m/G*1.5;b[i]+=2*c*gi;b[j]-=c*gj;b[h]-=c*gh;max=Math.max(max,Math.abs(c))}}
  for(const[i,j,x]of paare){const f=x-(b[i]-b[j]),G=g(i)+g(j);if(f>0&&G){b[i]+=f*g(i)/G;b[j]-=f*g(j)/G}}
  if(max<2e-4)break}
 return b}
// Alle 4 Stellen ein Stützwert: so wandert der Ausgleich schnell genug über lange Stücke
function loese(a,d,s1,s2,fest,paare,zu,F=4){const n=a.length,m=Math.floor(n/F),K=Array.from({length:m},(_,k)=>Math.round(k*n/m)),nr=new Int32Array(n);K.forEach((k,q)=>{const e=q+1<m?K[q+1]:n;for(let i=k;i<e;i++)nr[i]=i-k>(e-k)/2?(q+1)%m:q});
 const D=K.map((k,q)=>{let s=0;const e=q+1<m?K[q+1]:n;for(let i=k;i<e;i++)s+=d[i];return s}),b=zwang(K.map(k=>a[k]),D,s1,s2,K.map(k=>fest[k]),paare.map(([i,j,x])=>[nr[i],nr[j],x]),zu,1500),w=(q)=>b[mod(q,m)]+Math.floor(q/m)*zu,o=new Array(n);
 for(let q=0;q<m;q++){const e=q+1<m?K[q+1]:n;for(let i=K[q];i<e;i++){const t=(i-K[q])/(e-K[q]),p0=w(q-1),p1=w(q),p2=w(q+1),p3=w(q+2);o[i]=((-p0+3*p1-3*p2+p3)*t**3+(3*p0-6*p1+3*p2)*t*t+(3*p2-3*p0)*t+p0+4*p1+p2)/6}} // B-Spline: hält die Grenzen ein
 return o}
// Zu enge Ecken rund ziehen, sonst wird aus ihnen an der Steilwand ein Knick
function ecken(x,z,ds,J=null){const n=x.length;for(let m=0;m<600;m++){let zu=0;for(let i=0;i<n;i++){if(J!=null){const p=mod(i-J,n);if(p<2||p>n-3)continue}const a=(i-2+n)%n,b=(i+2)%n,X=(x[a]+x[b])/2-x[i],Z=(z[a]+z[b])/2-z[i],k=Math.hypot(X,Z)*2/(4*ds*ds);if(k>ECKE){const f=.5*(1-ECKE/k);x[i]+=X*f;z[i]+=Z*f;zu=Math.max(zu,k)}}if(zu<ECKE*1.03)break}}
// loch: [Anfang, Ende] je Sprung, dort bleibt die Querneigung bis nach der Landung wie gezeichnet
// offen {J, steil}: Strecke von A nach B, zwischen J-1 und J hängt nichts zusammen
export function glaetten(C,roll,ds,loch=[],offen=null){const n=C.length,J=offen?offen.J:null;let x=weich(C.map(c=>c.x),2,0,J),z=weich(C.map(c=>c.z),2,0,J);ecken(x,z,ds,J);x=weich(x,1.5,0,J);z=weich(z,1.5,0,J);const y0=C.map(c=>c.y);
 const d=x.map((_,i)=>Math.max(.4,Math.hypot(x[(i+1)%n]-x[i],z[(i+1)%n]-z[i]))),fest=x.map((_,i)=>i>=n-20||i<=6),paare=[];
 for(let i=0;i<n;i+=2)for(let j=i+20;j<n;j+=2){if(n-j+i<20)continue;const h=y0[i]-y0[j],a=Math.abs(h);if(a<5||a>40||Math.hypot(x[i]-x[j],z[i]-z[j])>26)continue;const s=Math.min(a,15);paare.push(h>0?[i,j,s]:[j,i,s])}
 let y=loese(y0,d,offen?.steil||STEIL,KNICK,fest,paare,0);
 const zu=offen?0:Math.round((roll[n-1]-roll[0])/360)*360,fr=fest.map((f,i)=>f||loch.some(([a,b])=>mod(i-a,n)<=b-a)),ro=loese(weich(roll,4,zu,J),d,DREH,DRUCK,fr,[],zu);y=weich(y,2,0,J);
 // In das Startfeld hinein weich zur alten Lage
 const s=i=>{const a=i>n/2?i-(n-20):6-i,t=Math.min(1,Math.max(0,a/8+1));return t*t*(3-2*t)};
 // An der Naht reicht der Ausgleich sonst vom Ende bis zum Start hinüber
 const na=i=>J==null?1:Math.min(1,Math.max(0,(Math.min(mod(i-J,n),mod(J-1-i,n))-9)/9));
 C.forEach((c,i)=>{c.x=x[i];c.z=z[i];c.y=y0[i]+(y[i]-y0[i])*(1-s(i))*na(i);if(J!=null)ro[i]=roll[i]+(ro[i]-roll[i])*na(i)});return ro}
