// Gemeinsamer Kern: Teile, Murmelweg und Physik. Läuft in der Seite und im Prüfprogramm bauen.mjs.
// Längen in Noppen, H = Höhe eines Steins in Noppen. Maße aus SPEC.md, Abschnitt 6.1.
const H=1.2, R=.85;
// w,d Grundfläche; h Höhe in Steinen; q Bestand; top/sock Felder mit Noppen bzw. Steckpunkten [x,y,w,d]
const T={
 'brick-2x2':{n:'Stein 2×2',w:2,d:2,h:1,q:78,c:'#a9714b',top:[0,0,2,2]},
 'brick-2x4':{n:'Stein 2×4',w:4,d:2,h:1,q:12,c:'#8a4fd0',top:[0,0,4,2]},
 'brick-2x3':{n:'Stein 2×3',w:3,d:2,h:1,q:12,c:'#5da83a',top:[0,0,3,2]},
 'brick-1x2':{n:'Stein 1×2',w:2,d:1,h:1,q:144,c:'#2f7fe0',top:[0,0,2,1]},
 'brick-1x3':{n:'Stein 1×3',w:3,d:1,h:1,q:18,c:'#d9a321',top:[0,0,3,1]},
 'plate-2x2':{n:'Platte 2×2',w:2,d:2,h:1/3,q:96,c:'#3f8f4a',top:[0,0,2,2]},
 'plate-2x4':{n:'Platte 2×4',w:4,d:2,h:1/3,q:18,c:'#2f9c8c',top:[0,0,4,2]},
 'track-ramp':{n:'Rampe',w:4,d:2,h:2,q:18,c:'#f58a1f'},
 'track-curve':{n:'Kurve',w:2,d:2,h:1,q:24,c:'#1fae9a'},
 'track-straight':{n:'Gerade',w:2,d:2,h:1,q:36,c:'#3cc3e6'},
 'track-end':{n:'Endstück',w:2,d:2,h:1,q:6,c:'#f062a8'},
 'track-cross':{n:'Kreuzung',w:2,d:2,h:1,q:6,c:'#e5342a'},
 // Steckt nur an den beiden Öffnungen, dazwischen frei
 'track-arc':{n:'Großer Bogen',w:4,d:4,h:1,q:12,c:'#ffc21f',sock:[0,0,1,2],sock2:[2,3,2,1]},
 'turn-a':{n:'Gelbe Wendekurve',w:5,d:6,h:1,q:6,c:'#ffc21f',top:[0,2,2,2],sock:[0,0,2,6]},
 // Blick auf die Öffnungen: links (y=1) hoch, rechts (y=5) tief. Unter der hohen Seite keine Steckpunkte
 'turn-b':{n:'Blaue Wendekurve',w:5,d:6,h:2,q:6,c:'#1f5fe0',top:[0,2,2,2],sock:[0,2,2,4]},
 // Spiegelbild von turn-b: links (y=1) tief, rechts (y=5) hoch
 'turn-c':{n:'Rote Wendekurve',w:5,d:6,h:2,q:6,c:'#e0241b',top:[0,2,2,2],sock:[0,0,2,4],mirror:true},
 // Einlauf hinten rechts (Mitte x=5, y=0), Loch bei (3,3), zwei Füße je 2x1. Durchgang darunter längs in x
 'funnel':{n:'Trichter',w:6,d:6,h:2,q:6,c:'#f0452e',sock:[2,1,2,1],sock2:[2,4,2,1]}};
const cut=d=>d<R?.74*Math.pow(1-(d/R)**2,.7):0;
const sm=t=>{t=Math.min(1,Math.max(0,(t-.1)/.8));return t*t*(3-2*t)};
const rampRim=x=>H*(2-sm(x/4));
const HF={ // Oberfläche über der Grundfläche

 'track-straight':(x,y)=>H-cut(Math.abs(y-1)),
 'track-ramp':(x,y)=>rampRim(x)-cut(Math.abs(y-1)),
 'track-curve':(x,y)=>H-cut(Math.abs(Math.hypot(x,y-2)-1)),
 'track-cross':(x,y)=>H-Math.max(cut(Math.abs(x-1)),cut(Math.abs(y-1))),
 'track-end':(x,y)=>H-cut(x>1?Math.abs(y-1):Math.hypot(x-1,y-1)),
 'turn-a':(x,y)=>H-cut(Math.abs(y-1))-cut(Math.abs(y-5))}; // nur der Sockel, der Bogen kommt extra

// Teil auf der Bahn: pos = Ecke [x,y,Höheneinheiten], rot im Uhrzeigersinn von oben
const foot=a=>{const t=T[a.part],o=a.rot/90%2;return o?[t.d,t.w]:[t.w,t.d]};
const turnXY=(a,x,y)=>{const t=T[a.part],[w,d]=foot(a);let u=x-t.w/2,v=y-t.d/2;for(let k=0;k<a.rot/90;k++)[u,v]=[-v,u];return[a.pos[0]+w/2+u,a.pos[1]+d/2+v]};
// Mittellinie je Bahnteil: [x,y,Randhöhe]
const line=(n,f)=>Array.from({length:n+1},(_,i)=>f(i/n));
// Randhöhe im Bogen von turn-b, t = 0 (hoch) bis 1 (tief)
const bowRim=t=>H*(2-sm(t));
const LINE={
 'track-straight':()=>line(100,t=>[2*t,1,H]),
 'track-ramp':()=>line(200,t=>[4*t,1,rampRim(4*t)]),
 'track-curve':()=>line(80,t=>[Math.sin(t*Math.PI/2),2-Math.cos(t*Math.PI/2),H]),
 'track-arc':()=>line(240,t=>[3*Math.sin(t*Math.PI/2),4-3*Math.cos(t*Math.PI/2),H]),
 'track-cross':()=>line(100,t=>[2*t,1,H]), // geradeaus, der zweite Weg quer dazu kommt in route dazu
 'track-end':()=>line(50,t=>[1+t,1,H]),
 'turn-a':()=>[...line(100,t=>[2*t,1,H]),...line(314,t=>[2+2*Math.sin(t*Math.PI),3-2*Math.cos(t*Math.PI),H]),...line(100,t=>[2-2*t,5,H])],
 'turn-b':()=>[...line(100,t=>[2*t,1,2*H]),...line(314,t=>[2+2*Math.sin(t*Math.PI),3-2*Math.cos(t*Math.PI),bowRim(t)]),...line(100,t=>[2-2*t,5,H])]};
LINE['turn-c']=()=>LINE['turn-b']().map(([x,y,z])=>[x,6-y,z]);
// Trichterschale: Höhe über dem Fuß bei Abstand r vom Loch. Aus Fotos geschätzt, nur für Bild und Animation
const FR=.85, bowl=r=>1+1.35*Math.pow(Math.max(0,(r-FR)/(3-FR)),2.2);
// Kugelmitte auf der Schale, als Randhöhe ausgedrückt wie bei den Rinnen
const bowlRim=r=>{const m=(bowl(r+.01)-bowl(r-.01))/.02;return bowl(r)+BR*Math.hypot(1,m)+GAP};
// 4. Wert je Punkt: Anteil der Rollreibung, in der glatten Schale kleiner
LINE.funnel=()=>{const h0=bowlRim(2),N=2.25;
 return[...line(150,t=>[5,3*t,2*H+(h0-2*H)*t,.6]),...line(700,t=>{const r=2-(2-FR)*Math.pow(t,1.3),w=t*N*2*Math.PI;return[3+r*Math.cos(w),3+r*Math.sin(w),Math.min(h0,bowlRim(r)),.25]}),
  ...line(30,t=>{const r=FR*(1-t),w=N*2*Math.PI;return[3+r*Math.cos(w),3+r*Math.sin(w),bowlRim(FR)-.5*t*t,.25]})]};
// Kette vom Start zum Ziel, über passende Öffnungen auf gleicher Höhe
// dir: Richtung [x,y], in die die Murmel aus einer Kreuzung als Start gestupst wird
function route(parts,start,goal,dir){
 const lay=(a,l)=>({a,l:l.map(([x,y,z,k=1])=>[...turnXY(a,x,y),z+a.pos[2]/3*H,k])}),
  L=parts.filter(a=>LINE[a.part]&&!(dir&&a.uid===start)).flatMap(a=>{const l=LINE[a.part]();return a.part==='track-cross'?[lay(a,l),lay(a,l.map(([x,y,z])=>[y,x,z]))]:[lay(a,l)]});
 if(dir){const a=parts.find(p=>p.uid===start);L.push({a,l:line(50,t=>[a.pos[0]+1+t*dir[0],a.pos[1]+1+t*dir[1],a.pos[2]/3*H+H,1])})}
 const same=(p,q)=>[0,1,2].every(i=>Math.abs(p[i]-q[i])<1e-6),used=[],pts=[];
 let c=L.find(e=>e.a.uid===start),l=c&&c.l;
 while(c){used.push(c.a);pts.push(...l);if(c.a.uid===goal)return{used,pts,ok:true};
  const e=l[l.length-1];L.splice(L.indexOf(c),1);const from=c.a;c=null;
  if(from.part==='funnel'){ // Fall durch das Loch: unter den Füßen muss eine Rinne mit Gefälle liegen, 1 bis 2 Steine tiefer, beim freien Fall bis 9 (R18)
   for(const n of L){const i=n.l.findIndex(p=>Math.hypot(p[0]-e[0],p[1]-e[1])<.011),f=from.pos[2]/3*H;if(i<0)continue;const z=n.l[i][2],a=n.l[0][2],b=n.l[n.l.length-1][2];
    if(z<=f-H+1e-6&&z>=f-9*H-1e-6&&Math.abs(a-b)>1e-6){c=n;l=a>b?n.l.slice(i):n.l.slice(0,i+1).reverse();
     for(let k=1;k<40;k++)pts.push([e[0],e[1],e[2]+(z-e[2])*k/40,1]);l[0]=[...l[0].slice(0,4),true];break}}
   continue}
  for(const n of L){if(same(n.l[0],e)){c=n;l=n.l}else if(same(n.l[n.l.length-1],e)){c=n;l=[...n.l].reverse()}if(c)break}
  // Treppe: Die nächste Rinne liegt eine Platte tiefer. Auf 0,4 Noppen sinkt die Murmel ab, der größte Teil des Schwungs geht beim Aufsetzen verloren (30 % bleiben, geschätzt)
  if(!c)for(const n of L){const u=[e[0],e[1],e[2]-H/3];if(same(n.l[0],u)){c=n;l=n.l}else if(same(n.l[n.l.length-1],u)){c=n;l=[...n.l].reverse()}
   if(c){let w=0;l=l.map((p,i)=>{if(i)w+=Math.hypot(p[0]-l[i-1][0],p[1]-l[i-1][1]);return w<.4?[p[0],p[1],p[2]+H/3*(1-w/.4),.7/MU]:p});break}}}
 return{used,pts,ok:false}}

// Alle Wege einer Bahn. Ohne `routes` gibt es genau einen
const ways=b=>b.routes||[{start:b.start,goal:b.goal}];

// Rollende Kugel auf einer Bahnlinie. Längen in Noppen, G ist für die Zeitlupe verkleinert.
const G=30, MU=.03, E=.5, BR=.73, GAP=.12;
function track(p){ // p: [x,y,höhe] -> Weglänge, Gefälle und Krümmung je Punkt
 p=p.filter((a,i)=>!i||Math.hypot(a[0]-p[i-1][0],a[1]-p[i-1][1],a[2]-p[i-1][2])>1e-6||a[4]);
 const s=[0];for(let i=1;i<p.length;i++)s.push(s[i-1]+Math.hypot(p[i][0]-p[i-1][0],p[i][1]-p[i-1][1],p[i][2]-p[i-1][2]));
 const n=p.length,at=i=>Math.min(n-1,Math.max(0,i)),m=8,an=[];
 for(let i=0;i<n;i++){if(i&&Math.hypot(p[at(i+m)][1]-p[at(i-m)][1],p[at(i+m)][0]-p[at(i-m)][0])<1e-3){an.push(an[i-1]);continue}
  let w=Math.atan2(p[at(i+m)][1]-p[at(i-m)][1],p[at(i+m)][0]-p[at(i-m)][0]);if(i)w+=2*Math.PI*Math.round((an[i-1]-w)/(2*Math.PI));an.push(w)}
 return{p,s,len:s[n-1],an,land:s.filter((_,i)=>p[i][4]),sl:p.map((_,i)=>(p[at(i+3)][2]-p[at(i-3)][2])/(s[at(i+3)]-s[at(i-3)])),
  cu:p.map((_,i)=>(an[at(i+m)]-an[at(i-m)])/(s[at(i+m)]-s[at(i-m)]))}}
// Zusammenstoß in der Mitte: Jede Murmel hält einen Radius davor an und prallt stärker ab als am Endstück
const crash=k=>{k.len-=BR;k.e=.8;return k};
const spot=(k,s)=>{let a=0,b=k.s.length-1;while(b-a>1){const c=a+b>>1;k.s[c]<=s?a=c:b=c}return[a,(s-k.s[a])/(k.s[b]-k.s[a])]};
const launch=()=>({s:0,v:Math.sqrt(10/7*G*.12),lean:0,done:false}); // sanfter Stups
function step(k,q,dt){
 const[i]=spot(k,q.s),sl=k.sl[i],side=q.v*q.v*k.cu[i]/G, // Fliehkraft im Verhältnis zur Schwerkraft
  pull=-5/7*G*sl,rub=5/7*G*MU*(k.p[i][3]||1)*Math.hypot(Math.sqrt(Math.max(0,1-sl*sl)),side); // rollende Vollkugel: 5/7
 if(Math.abs(q.v)<rub*dt&&Math.abs(pull)<=rub){q.v=0;q.done=true;return}
 const s0=q.s;const v=q.v+pull*dt,f=rub*dt;q.v=Math.abs(v)<f?0:v-Math.sign(v)*f;q.s+=q.v*dt;
 if(k.land.some(l=>s0<l&&q.s>=l))q.v=1.2; // Landung nach dem Fall: der Schwung nach unten ist weg
 q.lean+=(Math.atan(side)-q.lean)*Math.min(1,dt*18);
 if(q.s>k.len){q.s=k.len;q.v*=(2-5*(k.e||E))/7} // Aufprall: der Drall bremst den Rückstoß
 if(q.s<0){q.s=0;q.v*=(2-5*E)/7}}
