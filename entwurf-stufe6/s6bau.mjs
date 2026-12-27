import{schloss}from'../bahnen/strecke.mjs';import{check,simulate}from'../bahnen/bauen.mjs';import{readFileSync,readdirSync}from'node:fs';import{K}from'./s6.mjs';
const all=new Map();for(const f of readdirSync('.').filter(f=>/^s6mix-6-[LM]/.test(f)))for(const b of JSON.parse(readFileSync(f)).slice(0,25))all.set(JSON.stringify(b.wege.map(w=>w.join('|')).sort()),b);
const gruende={},gut=[];const T0=Date.now();const [ai,an]=process.argv.slice(2).map(Number);
[...all.values()].forEach((b,i)=>{if(i%an!==ai||Date.now()-T0>50000)return;for(let m=1;m<16;m++){if([1,2,4,8].filter(x=>m&x).length!==2)continue;const bahnen=b.wege.map(([ein,aus],k)=>({name:'B'+k,ein,aus,stopp:!!(m>>k&1)}));
 let r;try{r=schloss({id:'x',name:'x',tags:[],h:6,folge:[0,1,2,3],bahnen},true)}catch(e){gruende[e.message.slice(0,40)]=(gruende[e.message.slice(0,40)]||0)+1;continue}
 const c=check(r);if(c.err.length){const g=c.err[0].replace(/.*(R\d+): /,'$1 ').replace(/p\d+/g,'p');gruende[g]=(gruende[g]||0)+1;continue}
 const L=c.rs.map(r=>{const k=K.track(r.pts.map(([x,y,z,q,l])=>[x,y,z-K.GAP,q,l])),q=K.launch();let side=0,t=0,i=0;while(!q.done&&t<40){K.step(k,q,1/240);t+=1/240;while(i<k.s.length-1&&k.s[i]<q.s)i++;if((k.p[i][3]||1)===1&&k.sl[i]>-.6)side=Math.max(side,q.v*q.v*Math.abs(k.cu[i]||0)/K.G)}return[+t.toFixed(1),+side.toFixed(2),+(k.len-q.s).toFixed(1)]});
 gut.push({v:b.v,n:c.parts.length,s:r.steps.length,m,side:Math.max(...L.map(l=>l[1])),L,wege:b.wege})}});
console.log(all.size,JSON.stringify(gruende));gut.sort((a,b)=>a.side-b.side);for(const g of gut.slice(0,5))console.log(JSON.stringify(g));
