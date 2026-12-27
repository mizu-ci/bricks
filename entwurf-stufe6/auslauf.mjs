// Wie weit rollt die Murmel der Bergbahn aus? Zusätzliche Geraden am Ende, bei verschiedener Reibung
import{strecke}from'./basis3.mjs';import{readFileSync}from'node:fs';
const src=readFileSync('../bahnen/kern.js','utf8'),W='R al ar S p S p S p S ar S R S yr R tl ar yl ar S S ar F- yl tr tr S p S p S p S al S';
for(const mu of[.015,.02,.025,.03,.04,.05]){const K=new Function(src.replace('MU=.03','MU='+mu)+';return{route,track,launch,step,GAP}')(),o=[];
 for(const n of[0,4,6,8,10]){const s=strecke((W+' S'.repeat(n)).split(' '));if(!s){o.push(n+': passt nicht');continue}const r=K.route(s.P,s.b.start.uid,s.b.goal.uid),k=K.track(r.pts.map(([x,y,z,q,l])=>[x,y,z-K.GAP,q,l])),q=K.launch();let t=0,v=null;while(!q.done&&t<70){K.step(k,q,1/240);t+=1/240;if(v===null&&q.s>k.len-1)v=q.v}o.push(`${n}: ${k.len-q.s<1.5?'da, Tempo '+(v??0).toFixed(1):'fehlen '+(k.len-q.s).toFixed(1)}`)}
 console.log(mu,o.join(' | '))}
