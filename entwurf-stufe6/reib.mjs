import{strecke}from'./basis.mjs';import{readFileSync,readdirSync}from'node:fs';
const src=readFileSync('../bahnen/kern.js','utf8');const mk=mu=>new Function(src.replace('MU=.03','MU='+mu)+';return{route,track,launch,step,GAP}')();
const MUS=[.03,.033,.036,.039,.042,.045,.05,.055,.06,.07,.08],KS=MUS.map(mk);
const halt=(P,s,g)=>{let ok=0;for(const[i,K]of KS.entries()){const r=K.route(P,s,g);if(!r.ok)return'?';const k=K.track(r.pts.map(([x,y,z,q,l])=>[x,y,z-K.GAP,q,l])),q=K.launch();let t=0;while(!q.done&&t<60){K.step(k,q,1/240);t+=1/240}if(k.len-q.s>1.5)break;ok=MUS[i]}return ok};
const D='../bahnen/';for(const f of readdirSync(D).filter(f=>/^bahn-\d+\.json$/.test(f)).sort()){const b=JSON.parse(readFileSync(D+f));if(b.start)console.log(f,b.status,halt(b.steps.flatMap(s=>s.parts),b.start.uid,b.goal.uid));else console.log(f,Object.keys(b).join())}
for(const f of readdirSync('.').filter(f=>/^lang-\d+\.json$/.test(f)))for(const g of JSON.parse(readFileSync(f))){const s=strecke(g.w.split(' '));console.log(halt(s.P,s.b.start.uid,s.b.goal.uid),'t',g.t,'n',g.n,'len',g.len,'side',g.side,g.w)}
