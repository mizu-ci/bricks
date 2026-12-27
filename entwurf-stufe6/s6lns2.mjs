import{teil,raster,feld,frei,zaehl,SONDER,K}from'./s6.mjs';import{readFileSync,writeFileSync}from'node:fs';
const h=+process.argv[2],me=process.argv[3],F=raster(feld(h)),t0=Date.now();
const lade=a=>[...new Set([0,1,2,3,4].flatMap(i=>JSON.parse(readFileSync(`s6-${a}-${h}-${i}.json`))))];
const dreh=(t,k)=>({...t,k,steps:t.steps.map(s=>({parts:s.parts.map(a=>{let p={...a,pos:[...a.pos]};for(let i=0;i<k;i++){const[w,d]=K.foot(p);p={part:p.part,rot:(p.rot+90)%360,pos:[32-(p.pos[1]+d),p.pos[0],p.pos[2]]}}return p})}))});
const wert=w=>{const l=w.split(' ');let v=0;for(const t of l)v+=t[0]==='F'?2:t[0]==='t'?4:t[0]==='y'?4:t[0]==='a'?2:t==='R'?1:.4;return v};
const slot=[];// 0-3 ein, 4-7 aus (nach Bahn k)
for(const[a,o]of[['ein',0],['aus',4]]){const B=lade(a).filter(w=>wert(w)>=+(process.argv[4]||6)).map(w=>teil(a,w,0,h)).filter(Boolean).sort((p,q)=>wert(q.weg)-wert(p.weg)).filter(()=>Math.random()<.8).slice(0,+(process.argv[5]||190));for(let k=0;k<4;k++){slot[o+k]=B.map(t=>{const d=dreh(t,k),r=raster(d);return r&&frei(r,F)?{weg:t.weg,k,v:wert(t.weg),r,c:zaehl(d),art:a}:null}).filter(Boolean)}}
const A=slot.flat();A.forEach((a,i)=>{a.i=i;a.n=Object.values(a.c).reduce((x,y)=>x+y,0)});const n=A.length,W=(n>>5)+1,adj=A.map(()=>new Uint32Array(W));const S=slot.flatMap((l,s)=>l.map(()=>s));
// dichte Form: nur belegte Wörter
for(const a of A){a.o=[];a.l=[];for(let i=0;i<a.r.occ.length;i++){if(a.r.occ[i])a.o.push(i);}}
const ok=(p,q)=>{for(const i of p.o)if(p.r.occ[i]&(q.r.occ[i]|q.r.luft[i]))return false;for(const i of q.o)if(q.r.occ[i]&p.r.luft[i])return false;return true};
let e=0;for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)if(S[i]!==S[j]&&ok(A[i],A[j])){adj[i][j>>5]|=1<<(j&31);adj[j][i>>5]|=1<<(i&31);e++}
console.log(h,me,'Kandidaten',slot.map(l=>l.length).join(),'Paare',e,(Date.now()-t0)/1e3);
const has=(m,i)=>m[i>>5]>>>(i&31)&1;let best=[];const end=t0+55000;let voll=0;
const lim=Object.entries(SONDER);
const G0=slot.map(l=>{const b=new Uint32Array(W);for(const a of l)b[a.i>>5]|=1<<(a.i&31);return b});const pop=x=>{x-=x>>>1&0x55555555;x=(x&0x33333333)+(x>>>2&0x33333333);return((x+(x>>>4)&0xf0f0f0f)*0x1010101)>>>24};
let stand=0,tief=0;const kz=[...lim];
// Nachbarschaftssuche: bis zu 4 Abschnitte herausnehmen und besser füllen
const sig=w=>w.split(' ').filter(t=>'Fty'.includes(t[0])).map(t=>t[0]==='F'?'F':t).join('');
const note=sel=>{const s=new Set(sel.map(a=>sig(a.weg)));const bahn=[0,1,2,3].map(k=>sel.filter(a=>a.k===k).reduce((x,a)=>x+a.v,0));return sel.reduce((x,a)=>x+a.v,0)+s.size*2+Math.min(...bahn)-sel.reduce((x,a)=>x+a.n,0)*.04};
const merk=(sel,c)=>{const key=sel.map(a=>a.i).sort((a,b)=>a-b).join();if(best.some(b=>b.key===key))return;best.push({key,v:note(sel),c,wege:[0,1,2,3].map(k=>[sel.find(a=>a.art==='ein'&&a.k===k).weg,sel.find(a=>a.art==='aus'&&a.k===k).weg])});if(best.length>200)best=best.sort((a,b)=>b.v-a.v).slice(0,80)};
const summe=sel=>{const c={};for(const a of sel)for(const[k,v]of Object.entries(a.c))c[k]=(c[k]||0)+v;return c};
const fuell=(fest,off,max,gier)=>{let kn=0,erg=null;const rec=(m,off,sel,c)=>{if(erg||++kn>max||Date.now()>end)return;if(!off.length){erg=sel;return}
  let bs=-1,bn=1e9;for(const s of off){let n=0;for(let i=0;i<W;i++)n+=pop(m[i]&G0[s][i]);if(!n)return;if(n<bn){bn=n;bs=s}}
  const l=[];for(const a of slot[bs])if(has(m,a.i)&&kz.every(([p,q])=>(c[p]||0)+(a.c[p]||0)<=q)&&!sel.some(b=>b.weg===a.weg))l.push([a.v*gier+Math.random()*3,a]);l.sort((p,q)=>q[0]-p[0]);
  for(const[,p]of l.slice(0,8)){const m2=new Uint32Array(W);for(let i=0;i<W;i++)m2[i]=m[i]&adj[p.i][i];const d={...c};for(const[k,v]of Object.entries(p.c))d[k]=(d[k]||0)+v;rec(m2,off.filter(s=>s!==bs),[...sel,p],d);if(erg)return}};
 let m=new Uint32Array(W).fill(~0);for(const a of fest)m=m.map((x,i)=>x&adj[a.i][i]);rec(m,off,fest,summe(fest));return erg};
const saat=[];for(const f of ['s6mix-6-L0.json','s6mix-6-L1.json','s6mix-6-L2.json','s6mix-6-L3.json','s6mix-6-0.json','s6mix-6-1.json'])for(const b of JSON.parse(readFileSync(f))){const s=b.wege.flatMap(([e,a],k)=>[slot[k].find(x=>x.weg===e),slot[4+k].find(x=>x.weg===a)]);if(s.every(Boolean))saat.push(s)}
saat.sort((a,b)=>note(b)-note(a));console.log('Saat',saat.length,saat[0]&&note(saat[0]));
while(Date.now()<end){let cur=saat.length?saat[(Math.random()**2*Math.min(60,saat.length))|0]:null;while(!cur&&Date.now()<end){const s0=Math.random()*8|0,p=slot[s0][Math.random()*slot[s0].length|0];cur=fuell([p],[0,1,2,3,4,5,6,7].filter(s=>s!==s0),300,.05)}
 if(!cur)break;stand++;let v=note(cur),ruhe=0;merk(cur,summe(cur));while(ruhe<900&&Date.now()<end){const n=1+(Math.random()*4|0),raus=[0,1,2,3,4,5,6,7].sort(()=>Math.random()-.5).slice(0,n+(Math.random()<.3?1:0)),q=fuell(cur.filter(a=>!raus.includes(S[a.i])),raus,60,.6+Math.random()*2);ruhe++;if(!q)continue;const w=note(q);if(w>=v-(Math.random()<.03?3:0)){if(w>v+1e-6){ruhe=0}cur=q;v=w;merk(q,summe(q))}}}
console.log('Starts',stand);
best.sort((a,b)=>b.v-a.v);writeFileSync(`s6mix-${h}-${me}.json`,JSON.stringify(best.slice(0,80)));console.log(h,me,'voll',voll);for(const b of best.slice(0,2))console.log(b.v.toFixed(1),Object.values(b.c).reduce((a,b)=>a+b),JSON.stringify(b.c),JSON.stringify(b.wege));
