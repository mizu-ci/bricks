import{plan,E}from'../bahnen/strecke.mjs';import{readFileSync,writeFileSync}from'node:fs';
export const K=new Function(readFileSync('../bahnen/kern.js','utf8')+';return{T,LINE,foot,turnXY,route,track,launch,step,GAP,G,H}')();
const drops=w=>w.reduce((n,t)=>n+(t[0]==='R'||t[0]==='t'?1:t[0]==='F'?4:t==='p'?1/3:0),0);
const cells=(a,f)=>{const o=[];for(let i=f[0];i<f[0]+f[2];i++)for(let j=f[1];j<f[1]+f[3];j++)o.push(K.turnXY(a,i+.5,j+.5).map(Math.floor));return o};
const WC=new Map(),welt=a=>{const k=a.part+a.rot;let l=WC.get(k);if(!l){const b={...a,pos:[0,0,0]},r=K.LINE[a.part]();l=r.filter((_,i)=>i%25===0||i===r.length-1).map(([x,y,z])=>[...K.turnXY(b,x,y),z/K.H]);WC.set(k,l)}return l.map(([x,y,z])=>[x+a.pos[0],y+a.pos[1],z+a.pos[2]/3])};const PC=new Map();const pfad=a=>{const k=a.part+a.rot;let l=PC.get(k);if(!l){const b={...a,pos:[0,0,0]},s=new Set();for(const[x,y]of K.LINE[a.part]()){const[u,v]=K.turnXY(b,x,y);for(const dx of[-.6,.6])for(const dy of[-.6,.6])s.add(Math.floor(u+dx)+','+Math.floor(v+dy))}l=[...s].map(c=>c.split(',').map(Number));PC.set(k,l)}return l.map(([x,y])=>[x+a.pos[0],y+a.pos[1]])};
// Strecke -> Bahnteile ohne Stützen, null bei Kollision
const TR=new Map(),key4=d=>d.join();const mund=a=>K.turnXY(a,2,1);
const tr=(t,d)=>{const k=t+key4(d);if(TR.has(k))return TR.get(k);let r=null;try{const b=plan({id:'x',name:'x',tags:[],dir:d,rim:9,weg:t+' G',lang:0},true),P=b.steps.flatMap(s=>s.parts).filter(a=>!/^brick/.test(a.part)),A=P.find(a=>a.uid===b.start.uid),Z=P.find(a=>a.uid===b.goal.uid),o=mund(A),e=mund(Z);
 r={parts:P.filter(a=>a!==A&&a!==Z).map(a=>({part:a.part,rot:a.rot,pos:[a.pos[0]-o[0],a.pos[1]-o[1],a.pos[2]-27]})),d:[e[0]-o[0],e[1]-o[1]],dz:Z.pos[2]/3-8,dir:({180:[1,0],270:[0,1],0:[-1,0],90:[0,-1]})[Z.rot]}}catch(e){}TR.set(k,r);return r};
export function strecke(w,dir=E){const H=drops(w)+1;let at=[0,0],rim=H,n=0;const P=[],ende=(d,start)=>{const rot=start?{'1,0':0,'0,1':90,'-1,0':180,'0,-1':270}[key4(d)]:{'1,0':180,'0,1':270,'-1,0':0,'0,-1':90}[key4(d)],a={part:'track-end',rot,pos:[0,0,Math.round((rim-1)*3)],uid:'p'+n++},e=mund(a);a.pos[0]=at[0]-e[0];a.pos[1]=at[1]-e[1];P.push(a);return a};
 const A=ende(dir,1);for(const t of w){if(t==='p'){rim=Math.round(rim*3-1)/3;continue}const r=tr(t,dir);if(!r)return null;for(const a of r.parts)P.push({part:a.part,rot:a.rot,uid:'p'+n++,pos:[a.pos[0]+at[0],a.pos[1]+at[1],Math.round(a.pos[2]+rim*3)]});at=[at[0]+r.d[0],at[1]+r.d[1]];rim+=r.dz;dir=r.dir}const Z=ende(dir,0),b={start:{uid:A.uid},goal:{uid:Z.uid}};
 const occ=new Map(),luft=new Map();for(const a of P){const z=a.pos[2],t=K.T[a.part];if(z<0)return null;for(const[x,y]of cells(a,[0,0,t.w,t.d]))for(let h=0;h<t.h*3;h++){const k=x+','+y+','+(z+h);if(occ.has(k))return null;occ.set(k,a)}}
 // Weg jedes Teils grob abgetastet; Reihenfolge von P folgt nicht dem Weg, Nachbarn erkennt man an gemeinsamen Enden
 const bahn=P.map(a=>welt(a)),nach=(p,q)=>{const e=[p[0],p.at(-1)],f=[q[0],q.at(-1)];return e.some(u=>f.some(v=>Math.hypot(u[0]-v[0],u[1]-v[1])<.1&&(q=>q<.05||Math.abs(q-1/3)<.02)(Math.abs(u[2]-v[2]))))};
 for(let i=0;i<P.length;i++){const a=P[i];for(const[x,y,z]of bahn[i])for(const dx of[-.5,.5])for(const dy of[-.5,.5]){const cx=Math.floor(x+dx),cy=Math.floor(y+dy);for(let L=Math.floor(z*3+1e-4);L<z*3+3-1e-4;L++){const k=cx+','+cy+','+L,o=occ.get(k);if(!o){luft.set(k,a);continue}if(o===a||o.part==='funnel'||/^turn/.test(o.part))continue;const j=P.indexOf(o);if(a.part==='funnel'||nach(bahn[i],bahn[j]))continue;return null}}
  for(let j=0;j<P.length;j++){const o=P[j];if(j===i||!/^turn/.test(o.part))continue;if(Math.abs(o.pos[0]-a.pos[0])>8||Math.abs(o.pos[1]-a.pos[1])>8||nach(bahn[i],bahn[j]))continue;const gleich=o.part===a.part;
   for(const[x,y,z]of bahn[i])for(const q of bahn[j])if(q[2]>z+.3&&q[2]<z+1.65&&Math.hypot(q[0]-x,q[1]-y)<(gleich?.8:1.2))return null}}
 return{b,P,H,occ,luft,at,dir}}
// Stützen: senkrechte Säulen bis zum Boden oder auf Noppen
export function stuetzen(s){const{P,occ,luft}=s,bau=new Map(),noppe=new Set(),fuss=[];let vol=0;
 for(const a of P){const t=K.T[a.part];if(t.top)for(const[x,y]of cells(a,t.top))noppe.add(x+','+y+','+(a.pos[2]/3+t.h))}
 const turmkosten=(cs,z)=>{let n=0;const neu=[];for(let h=z-1;h>=0;h--){const st=cs.map(([x,y])=>x+','+y+','+h);if(st.every(k=>bau.has(k)))return{n,neu};if(st.some(k=>occ.has(k)||luft.has(k))){return cs.some(([x,y])=>noppe.has(x+','+y+','+(h+1)))?{n,neu}:null}for(const k of st)if(!bau.has(k)){n++;neu.push(k)}}return{n,neu}};
 const reihe=[...P].sort((a,b)=>a.pos[2]-b.pos[2]);
 for(const a of reihe){const t=K.T[a.part],z=a.pos[2]/3;if(!z)continue;const feet=[];
  if(a.part==='funnel'){for(const f of[t.sock,t.sock2]){const c=cells(a,f);feet.push([c])}}
  else{const so=[t.sock||[0,0,t.w,t.d],...(t.sock2?[t.sock2]:[])].flatMap(f=>cells(a,f)),set=new Set(so.map(c=>c.join())),o=[];
   const lo=[Math.min(...so.map(c=>c[0])),Math.min(...so.map(c=>c[1]))],hi=[Math.max(...so.map(c=>c[0])),Math.max(...so.map(c=>c[1]))];
   if(so.some(([x,y])=>noppe.has(x+','+y+','+z))&&/^turn/.test(a.part))continue;
   for(let x=lo[0];x<hi[0];x++)for(let y=lo[1];y<hi[1];y++){const c=[[x,y],[x+1,y],[x,y+1],[x+1,y+1]];const n=c.filter(q=>set.has(q.join())).length;if(n>=2)o.push(c)}feet.push(o)}
  for(const o of feet){let best=null;for(const c of o){const k=turmkosten(c,z);if(k&&(!best||k.n<best.n))best={...k,c}
   if(c.length===4&&z>1)for(const[dx,dy]of[[2,0],[-2,0],[0,2],[0,-2]]){const c2=c.map(([x,y])=>[x+dx,y+dy]),q=[...c,...c2].map(([x,y])=>x+','+y+','+(z-1));if(q.some(k=>occ.has(k)||luft.has(k)||bau.has(k)))continue;const u=turmkosten(c2,z-1);if(u&&(!best||u.n+20<best.n))best={n:u.n+20,neu:[...u.neu,...q],c,krag:[dx,dy]}}}if(!best)return null;for(const k of best.neu)bau.set(k,1);vol+=best.n;fuss.push({teil:a.part,z,c:best.c,n:best.n,krag:best.krag})}}
 return{vol:vol/4,bau,fuss}}
export function lauf(s){const r=K.route(s.P,s.b.start.uid,s.b.goal.uid);if(!r.ok)return null;const k=K.track(r.pts.map(([x,y,z,q,l])=>[x,y,z-K.GAP,q,l])),q=K.launch();let side=0,t=0,i=0;while(!q.done&&t<60){K.step(k,q,1/240);t+=1/240;while(i<k.s.length-1&&k.s[i]<q.s)i++;if((k.p[i][3]||1)===1&&k.sl[i]>-.6)side=Math.max(side,q.v*q.v*Math.abs(k.cu[i]||0)/K.G)}return{t:+t.toFixed(1),side:+side.toFixed(2),rest:+(k.len-q.s).toFixed(1)}}
