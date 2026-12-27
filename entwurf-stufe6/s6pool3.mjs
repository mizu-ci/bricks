import{teil,raster,feld,frei,fall,zaehl,K,EIN,AUS}from'./s6.mjs';import{strecke}from'./basis.mjs';import{writeFileSync}from'node:fs';
const art=process.argv[2],h=+process.argv[3],me=process.argv[4],F=raster(feld(h)),pick=a=>a[Math.random()*a.length|0],end=Date.now()+48000;
const TOK=['tl','tr','tl tl','tr tr','yl tr','yr tl','yl tr tr','yr tl tl','R','S','S','al','ar','al','ar','tl','tr','tl tl','tr tr','yl','yr','F+','F-'];let n=0,m=0,g=0;const ok=new Map(),seen=new Set();
while(Date.now()<end){n++;const L=2+(Math.random()*8|0),w=[];if(art==='ein')w.push('R');let dr=art==='ein'?1:0;const MAX=art==='ein'?11-h:h;
 while(w.length<L||(art==='aus'&&dr<h)){const t=pick(TOK),f=fall(t);if(dr+f>MAX){if(Math.random()<.2)break;continue}dr+=f;w.push(...t.split(' '));if(w.length>13)break}
 if(art==='aus'&&dr!==h)continue;if(w.filter(t=>t[0]==='a').length>4||w.filter(t=>t[0]==='S').length>6)continue;const s=w.join(' ');if(seen.has(s))continue;seen.add(s);
 const q=strecke(w);if(!q)continue;m++;
 // Grenzen: Ende (ein) oder Anfang (aus) liegt am Kreuzungsfeld
 const[ox,oy]=art==='ein'?[EIN[0][0]-q.at[0],EIN[0][1]-q.at[1]]:[0,0];if(art==='ein'){if(q.dir.join()!=='1,0')continue}
 let x0=99,x1=-99,y0=99,y1=-99;for(const a of q.P){const[u,v]=K.foot(a);x0=Math.min(x0,a.pos[0]+ox);x1=Math.max(x1,a.pos[0]+u+ox);y0=Math.min(y0,a.pos[1]+oy);y1=Math.max(y1,a.pos[1]+v+oy)}
 if(art==='ein'){if(x0<0||y0<0||x1>32+2||y1>32)continue}else if(x0<-3||x1>13||y0<-14||y1>18)continue; // aus: Kanon Richtung rechts ab (19,14)
 g++;if(art==='aus'){const a0=teil(art,s,0,h,false);if(!a0)continue;const r0=raster(a0);if(!r0||!frei(r0,F))continue;// Ziel mit der Hand erreichbar?
  const H2=new Uint32Array(32);for(let i=64;i<r0.occ.length;i++)H2[i%32]|=r0.occ[i]|F.occ[i];const an=(x,y)=>x>=0&&y>=0&&x<32&&y<32&&H2[y]>>>x&1,[gx,gy]=a0.steps[0].parts[0].pos;if([0,1].some(i=>[0,1].some(j=>an(gx+i,gy+j)))||![[1,0],[-1,0],[0,1],[0,-1]].some(([x,y])=>[-1,0,1,2].every(k=>[1,2,3,4].every(n=>!an(gx+(x>0?1+n:x<0?-n:k),gy+(y>0?1+n:y<0?-n:k))))))continue}
 const t=teil(art,s,0,h,true);if(!t)continue;const r=raster(t);if(!r||!frei(r,F))continue;const c=zaehl(t);ok.set(s,c)}
console.log(art,h,n,m,g,ok.size);writeFileSync(`s6-${art}-${h}-${me}.json`,JSON.stringify([...ok.keys()]));
