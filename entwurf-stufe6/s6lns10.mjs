import{teil,raster,feld,frei,zaehl,SONDER,K}from'./s6.mjs';import{schloss}from'../bahnen/strecke.mjs';import{check}from'../bahnen/bauen.mjs';import{readFileSync,writeFileSync}from'node:fs';
const h=+process.argv[2],me=process.argv[3],F=raster(feld(h)),t0=Date.now();
const lade=a=>[...new Set([0,1,2,3,4,5,6,7,8].flatMap(i=>JSON.parse(readFileSync(`s6-${a}-${h}-${i}.json`))))];
const dreh=(t,k)=>({...t,k,steps:t.steps.map(s=>({parts:s.parts.map(a=>{let p={...a,pos:[...a.pos]};for(let i=0;i<k;i++){const[w,d]=K.foot(p);p={part:p.part,rot:(p.rot+90)%360,pos:[32-(p.pos[1]+d),p.pos[0],p.pos[2]]}}return p})}))});
const wert=w=>{const l=w.split(' ');let v=0;for(const t of l)v+=t[0]==='F'?2:t[0]==='t'?4:t[0]==='y'?4:t[0]==='a'?2:t==='R'?1:.4;return v};
const NWW=32*17;const ziele=sel=>{const U=new Uint32Array(NWW),Lf=new Uint32Array(NWW);for(const a of sel)for(let i=0;i<NWW;i++){U[i]|=a.r.occ[i];Lf[i]|=a.r.luft[i]}for(let i=0;i<NWW;i++)U[i]|=F.occ[i];
 const hoch=new Uint32Array(32);for(let i=64;i<NWW;i++)hoch[i%32]|=U[i];const an=(x,y)=>x>=0&&y>=0&&x<32&&y<32&&hoch[y]>>>x&1;let gut=0;const st=[];
 for(const a of sel)if(a.art==='aus'){const[gx,gy]=a.ziel.pos,ob=[0,1].some(i=>[0,1].some(j=>an(gx+i,gy+j)));if(!ob&&[[1,0],[-1,0],[0,1],[0,-1]].some(([x,y])=>[-1,0,1,2].every(k=>[1,2,3,4].every(n=>!an(gx+(x>0?1+n:x<0?-n:k),gy+(y>0?1+n:y<0?-n:k))))))gut++;
  const d={0:[-1,0],90:[0,-1],180:[1,0],270:[0,1]}[a.ziel.rot],sx=gx+2*d[0],sy=gy+2*d[1];if(sx>=0&&sy>=0&&sx<31&&sy<31&&[0,1].every(i=>[0,1].every(j=>[0,1].every(l=>!((U[l*32+sy+j]|Lf[l*32+sy+j])>>>(sx+i)&1)))))st.push(a.k)}return{gut,st}};
const slot=[];// 0-3 ein, 4-7 aus (nach Bahn k)
for(const[a,o]of[['ein',0],['aus',4]]){const B=lade(a).filter(w=>wert(w)>=+(process.argv[4]||6)).map(w=>teil(a,w,0,h)).filter(Boolean).sort((p,q)=>wert(q.weg)-wert(p.weg)).slice(0,+(process.argv[5]||190));for(let k=0;k<4;k++){slot[o+k]=B.map(t=>{const d=dreh(t,k),r=raster(d);const z=d.steps[0].parts[0];return r&&frei(r,F)?{ziel:z,weg:t.weg,k,v:wert(t.weg),r,c:zaehl(d),art:a}:null}).filter(Boolean)}}
for(let k=4;k<8;k++)slot[k]=slot[k].filter(a=>ziele([a]).gut===1);
const A=slot.flat();A.forEach((a,i)=>{a.i=i;a.n=Object.values(a.c).reduce((x,y)=>x+y,0)});const n=A.length,W=(n>>5)+1,adj=A.map(()=>new Uint32Array(W));const S=slot.flatMap((l,s)=>l.map(()=>s));
// dichte Form: nur belegte Wörter
for(const a of A){a.o=[];a.l=[];for(let i=0;i<a.r.occ.length;i++){if(a.r.occ[i])a.o.push(i);}}
const ok=(p,q)=>{for(const i of p.o)if(p.r.occ[i]&(q.r.occ[i]|q.r.luft[i]))return false;for(const i of q.o)if(q.r.occ[i]&p.r.luft[i])return false;return true};
// Greifraum am Ziel: je Richtung ein Bitfeld, das frei von hohen Teilen bleiben muss
const FH=new Uint32Array(32);for(let i=64;i<NWW;i++)FH[i%32]|=F.occ[i];
for(const a of A){a.hoch=new Uint32Array(32);for(let i=64;i<NWW;i++)a.hoch[i%32]|=a.r.occ[i];if(a.art!=='aus')continue;const[gx,gy]=a.ziel.pos;a.griff=[];
 for(const[x,y]of[[1,0],[-1,0],[0,1],[0,-1]]){const g=new Uint32Array(32),set=(u,v)=>{if(u>=0&&v>=0&&u<32&&v<32)g[v]|=1<<u};for(const i of[0,1])for(const j of[0,1])set(gx+i,gy+j);for(const k of[-1,0,1,2])for(const q of[1,2,3,4])set(gx+(x>0?1+q:x<0?-q:k),gy+(y>0?1+q:y<0?-q:k));if(!g.some((v,i)=>v&(FH[i]|a.hoch[i])))a.griff.push([...g.entries()].filter(e=>e[1]))}}
const greif=(a,b)=>a.art!=='aus'||a.griff.some(g=>!g.some(([y,v])=>v&b.hoch[y]));
let e=0;for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)if(S[i]!==S[j]&&greif(A[i],A[j])&&greif(A[j],A[i])&&ok(A[i],A[j])){adj[i][j>>5]|=1<<(j&31);adj[j][i>>5]|=1<<(i&31);e++}
console.log(h,me,'Kandidaten',slot.map(l=>l.length).join(),'Paare',e,(Date.now()-t0)/1e3);
const has=(m,i)=>m[i>>5]>>>(i&31)&1;let best=[];const end=t0+55000;let voll=0;
const lim=Object.entries(SONDER);
const G0=slot.map(l=>{const b=new Uint32Array(W);for(const a of l)b[a.i>>5]|=1<<(a.i&31);return b});const pop=x=>{x-=x>>>1&0x55555555;x=(x&0x33333333)+(x>>>2&0x33333333);return((x+(x>>>4)&0xf0f0f0f)*0x1010101)>>>24};
let stand=0,tief=0;const kz=[...lim];
// Nachbarschaftssuche: bis zu 4 Abschnitte herausnehmen und besser füllen
const sig=w=>w.split(' ').filter(t=>'Fty'.includes(t[0])).map(t=>t[0]==='F'?'F':t).join('');
const note=sel=>{const s=new Set(sel.map(a=>sig(a.weg)));const bahn=[0,1,2,3].map(k=>sel.filter(a=>a.k===k).reduce((x,a)=>x+a.v,0));return sel.reduce((x,a)=>x+a.v,0)+s.size*3+sel.reduce((x,a)=>x+(/(t[lr] ?){3}/.test(a.weg)?9:/(t[lr] ?){2}/.test(a.weg)?4:0),0)+Math.min(...bahn)-sel.reduce((x,a)=>x+a.n,0)*.04};
// Bleibt am Boden ein 2 Noppen breiter Weg von einer Ecke zum Turm frei?
const zugang=sel=>{const z=new Uint32Array(32);for(let y=0;y<32;y++){for(const a of sel)z[y]|=a.r.occ[y];z[y]|=F.occ[y]}const fr=(x,y)=>x>=0&&y>=0&&x<31&&y<31&&!((z[y]|z[y+1])>>>x&3),s=[[0,0],[30,0],[0,30],[30,30]].filter(p=>fr(...p)),g=new Set(s.map(p=>p[0]*32+p[1]));while(s.length){const[x,y]=s.pop();const X=x>=11&&x<=19&&y>=12&&y<=18&&(x===11||x===19),Y=y>=11&&y<=19&&x>=12&&x<=18&&(y===11||y===19);if(X||Y)return true;for(const[a,b]of[[1,0],[-1,0],[0,1],[0,-1]]){const k=(x+a)*32+y+b;if(!g.has(k)&&fr(x+a,y+b)){g.add(k);s.push([x+a,y+b])}}}return false};
const gueltig=[],grund={},probiert=new Map();let nt=0;
const probe=sel=>{const key=sel.map(a=>a.i).sort((a,b)=>a-b).join();if(probiert.has(key))return probiert.get(key);if(!zugang(sel)){grund.Zugang=(grund.Zugang||0)+1;const z=ziele(sel);return z.gut*.04}
 const z=ziele(sel);if(z.gut<4||z.st.length<2){grund['Ziel'+z.gut+'/'+z.st.length]=(grund['Ziel'+z.gut+'/'+z.st.length]||0)+1;return .2+z.gut*.08+Math.min(2,z.st.length)*.08}
 const wege=[0,1,2,3].map(k=>[sel.find(a=>a.art==='ein'&&a.k===k).weg,sel.find(a=>a.art==='aus'&&a.k===k).weg]);let gut=.75,er='';const t1=Date.now();const paare=[];for(let i=0;i<z.st.length;i++)for(let j=i+1;j<z.st.length;j++)paare.push(1<<z.st[i]|1<<z.st[j]);
 for(const m of paare){let q;try{q=schloss({id:'x',name:'x',tags:[],h,folge:[0,1,2,3],bahnen:wege.map(([ein,aus],k)=>({name:'B'+k,ein,aus,stopp:!!(m>>k&1)}))},true)}catch(e){er=e.message.slice(0,30);if(er==='Kein Schlossweg')break;continue}const c=check(q);if(c.err.length){er=c.err[0].replace(/.*(R\d+): /,'$1 ').replace(/p\d+/g,'p');gut=.85;continue}gut=1;gueltig.push({v:note(sel),m,s:q.steps.length,n:c.parts.length,wege});break}
 nt+=Date.now()-t1;if(gut<1)grund[er]=(grund[er]||0)+1;probiert.set(key,gut);return gut};
const merk=(sel,c)=>{const key=sel.map(a=>a.i).sort((a,b)=>a-b).join();if(best.some(b=>b.key===key))return;best.push({key,v:note(sel),c,wege:[0,1,2,3].map(k=>[sel.find(a=>a.art==='ein'&&a.k===k).weg,sel.find(a=>a.art==='aus'&&a.k===k).weg])});if(best.length>200)best=best.sort((a,b)=>b.v-a.v).slice(0,80)};
const summe=sel=>{const c={};for(const a of sel)for(const[k,v]of Object.entries(a.c))c[k]=(c[k]||0)+v;return c};
const VON=slot.map(l=>l[0].i>>5),BIS=slot.map(l=>l.at(-1).i>>5);let versuche=0;
const fuell=(fest,off,max,gier)=>{let kn=0,erg=null;const rec=(m,off,sel,c)=>{if(erg||++kn>max||Date.now()>end)return;if(!off.length){erg=sel;return}
  let bs=-1,bn=1e9;for(const s of off){let n=0;for(let i=VON[s];i<=BIS[s];i++)n+=pop(m[i]&G0[s][i]);if(!n)return;if(n<bn){bn=n;bs=s}}
  const l=[];for(const a of slot[bs])if(has(m,a.i)&&kz.every(([p,q])=>(c[p]||0)+(a.c[p]||0)<=q)&&!sel.some(b=>b.weg===a.weg))l.push([a.v*gier+Math.random()*3,a]);l.sort((p,q)=>q[0]-p[0]);
  const rest=off.filter(s=>s!==bs);const o=[];for(const[,p]of l.slice(0,rest.length>1?40:6)){const m2=new Uint32Array(W);for(let i=0;i<W;i++)m2[i]=m[i]&adj[p.i][i];let q=p.v*gier*.15+Math.random();for(const s of rest){let n=0;for(let i=VON[s];i<=BIS[s];i++)n+=pop(m2[i]&G0[s][i]);if(!n){q=-1e9;break}q+=Math.log(n)}if(q>-1e8)o.push([q,p,m2])}o.sort((a,b)=>b[0]-a[0]);
  for(const[,p,m2]of o.slice(0,5)){const d={...c};for(const[k,v]of Object.entries(p.c))d[k]=(d[k]||0)+v;rec(m2,off.filter(s=>s!==bs),[...sel,p],d);if(erg)return}};
 let m=new Uint32Array(W).fill(~0);for(const a of fest)m=m.map((x,i)=>x&adj[a.i][i]);rec(m,off,fest,summe(fest));return erg};
const saat=[];for(const f of [0,1,2,3].map(i=>`s6saat-${i}.json`))for(const b of JSON.parse(readFileSync(f)).slice(0,60)){const s=b.wege.flatMap(([e,a],k)=>[slot[k].find(x=>x.weg===e),slot[4+k].find(x=>x.weg===a)]);if(s.every(Boolean))saat.push(s)}
saat.sort((a,b)=>note(b)-note(a));console.log('Saat',saat.length,saat[0]&&note(saat[0]));
const reich=A.filter(a=>/(t[lr] ?){2}/.test(a.weg));console.log('reich',reich.length,'davon 3+',reich.filter(a=>/(t[lr] ?){3}/.test(a.weg)).length);const stat={},wo={};
while(Date.now()<end){const r3=Math.random()<.7?reich.filter(a=>/(t[lr] ?){3}/.test(a.weg)):reich,p=r3[Math.random()*r3.length|0],lock=[p];
 if(Math.random()<.5){const l=reich.filter(a=>S[a.i]!==S[p.i]&&has(adj[p.i],a.i));if(l.length)lock.push(l[Math.random()*l.length|0])}
 const frei0=[0,1,2,3,4,5,6,7].filter(s=>!lock.some(a=>S[a.i]===s));let cur=fuell(lock,frei0,200,.05);versuche++;if(!cur)continue;stand++;
 let v=note(cur)*.3+probe(cur)*90,ruhe=0;let schritt=0;while(ruhe<400&&schritt++<(v>89?4000:1800)&&Date.now()<end){ruhe++;const n=1+(Math.random()*4|0),raus=[...frei0].sort(()=>Math.random()-.5).slice(0,n),q=fuell(cur.filter(a=>!raus.includes(S[a.i])),raus,60,Math.random());if(!q)continue;let w=note(q)*.3;if(w+90<v)continue;w+=probe(q)*90;if(w>=v-(Math.random()<.05?4:0)){if(w>v+1e-6)ruhe=0;cur=q;v=w}}
 const e=probe(cur).toFixed(2);stat[e]=(stat[e]||0)+1;if(+e>=.75)for(const a of lock)wo[a.weg]=(wo[a.weg]||0)+1}
console.log('Versuche',versuche,JSON.stringify(stat),JSON.stringify(wo));
gueltig.sort((a,b)=>b.v-a.v);writeFileSync(`s6gut-${me}.json`,JSON.stringify(gueltig));console.log('Starts',stand,'geprüft',probiert.size,'ms',nt,JSON.stringify(grund),'GÜLTIG',gueltig.length);for(const g of gueltig.slice(0,2))console.log(JSON.stringify(g));
best.sort((a,b)=>b.v-a.v);writeFileSync(`s6mix-${h}-${me}.json`,JSON.stringify(best.slice(0,80)));console.log(h,me,'voll',voll);for(const b of best.slice(0,2))console.log(b.v.toFixed(1),Object.values(b.c).reduce((a,b)=>a+b),JSON.stringify(b.c),JSON.stringify(b.wege));
