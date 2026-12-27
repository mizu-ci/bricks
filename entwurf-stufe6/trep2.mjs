import{plan,E}from'../bahnen/strecke.mjs';import{check}from'../bahnen/bauen.mjs';import{strecke,lauf,K}from'./basis3.mjs';import{writeFileSync,readFileSync}from'node:fs';
const fall=w=>Math.round(w.split(' ').reduce((n,t)=>n+('Rt'.includes(t[0])?3:t[0]==='F'?12:t==='p'?1:0),0))/3;
const K5=new Function(readFileSync('../bahnen/kern.js','utf8').replace('MU=.03','MU=.05')+';return{route,track,launch,step,GAP}')();const zaeh=s=>{const r=K5.route(s.P,s.b.start.uid,s.b.goal.uid);if(!r.ok)return false;const k=K5.track(r.pts.map(([x,y,z,q,l])=>[x,y,z-K5.GAP,q,l])),q=K5.launch();let t=0;while(!q.done&&t<70){K5.step(k,q,1/240);t+=1/240}return k.len-q.s<1.5};
const me=+process.argv[2],end=Date.now()+(+process.argv[5]||50000),pick=a=>a[Math.random()*a.length|0],DR=+process.argv[3]||14,LEN=+process.argv[4]||27;
const LIM={p:15,S:32,a:12,R:14,F:3,l:6,r:6,y:6};
const zz=w=>{const c={S:0,a:0,R:0,F:0,l:0,r:0,y:0,p:0};for(const t of w){if(t[0]==='t')c[t[1]]++;else c[t[0]]++;if(t[0]==='F')c.R++}return c};
const planen=w=>{try{return plan({id:'x',name:'x',tags:[],dir:E,rim:fall(w.join(' '))+1,weg:w.join(' ')+' G',lang:999,yEnde:true,hoch:12},true)}catch(e){return null}};
const zelle=(a,f)=>{const o=[];const[w,d]=K.foot(a);for(let x=0;x<w;x++)for(let y=0;y<d;y++)f(a.pos[0]+x,a.pos[1]+y)};
// Steine und Platten (in Plattenhöhen) gegen Bahnteile, Freiraum der Murmel und Rand
const eng=(b,q)=>{const alle=b.steps.flatMap(s=>s.parts),st=alle.find(a=>a.uid===b.start.uid),o=[0,1].map(i=>q.P[0].pos[i]-st.pos[i]),da=new Set(),frei=new Set();
 b.steps.forEach((s,i)=>{if(s.parts[0].part==='track-ramp'&&/An die hohe Seite der Rampe. So kann/.test((b.steps[i+1]?.hint||'')+(b.steps[i+2]?.hint||'')))frei.add(s.parts[0].pos.join())});
 for(const a of alle){const[w,d]=K.foot(a);if(a.pos[0]<0||a.pos[1]<0||a.pos[0]+w>32||a.pos[1]+d>32)return true;if(!/^(brick|plate)/.test(a.part))continue;let e=false;zelle(a,(x,y)=>{for(let l=a.pos[2];l<a.pos[2]+Math.round(K.T[a.part].h*3);l++){const k=(x+o[0])+','+(y+o[1])+','+l;if(da.has(k)||q.occ.has(k)&&q.occ.get(k).part!=='funnel')e=true;da.add(k);const u=q.luft.get(k);if(u&&u.part!=='funnel'&&!frei.has([u.pos[0]-o[0],u.pos[1]-o[1],u.pos[2]].join()))e=true}});if(e)return true}return false};
let n={s:0,p:0,c:0},t={p:0,c:0},gut=[],versucht=0;const TOK=['S p S p S p','S p S p S p','S p S p S p','S p al p S p','S p ar p S p','S','S','al','ar','al','ar','R','R','tl','tr','tl','tr','tl tl','tr tr','tl tl','tr tr','tl tl tl','tr tr tr','tl tl tl','tr tr tr','yl tr tr','yr tl tl','yl','yr','F+','F-','F+','F-','F+','F-'];
let max=0;const lg=w=>w.filter(t=>t!=='p').length;
while(Date.now()<end){let w=[pick(['S','S','al','ar'])],fehl=0,zur=0;
 while(Date.now()<end){const d=fall(w.join(' '));if(d>DR-2.5&&w[0]==='R'&&lg(w)>=LEN)break;
  if(fehl>=40){if(++zur>60)break;w=w.slice(Math.min(w.length-1,1+Math.random()*7|0));fehl=0;continue}
  const tk=pick(TOK).split(' '),v=[...tk,...w],f=fall(v.join(' '));fehl++;
  if(f>DR||f>lg(v)*DR/LEN+3||(f===DR&&(v[0]!=='R'||lg(v)<LEN)))continue;
  const c=zz(v);if(Object.entries(c).some(([k,q])=>q>LIM[k])||/S S S S/.test(v.join(' ')))continue;
  n.s++;const q=strecke(v);if(!q)continue;const b=planen(v);n.p++;if(!b){n.plan=(n.plan||0)+1;continue}if(eng(b,q)){n.eng=(n.eng||0)+1;continue}
  if(v.length%4===0||tk.length>1){const er=check({...b,level:6}).err.filter(x=>!/R8/.test(x));n.c++;if(er.length){const k=er[0].replace(/.*Schritt \d+, /,'').replace(/p\d+/g,'p').slice(0,40);n[k]=(n[k]||0)+1;continue}}
  const l=lauf(q);if(!l){n.route=(n.route||0)+1;continue}if(l.side>2.7){n.seite=(n.seite||0)+1;continue}if(v[0]==='R'&&!zaeh(q)){n.zaeh=(n.zaeh||0)+1;continue}w=v;fehl=0;if(lg(w)>max){max=lg(w);n.best=fall(w.join(' ')).toFixed(1)+' '+w.join(' ')}}
 if(fall(w.join(' '))<=DR-2.5||w[0]!=='R'||lg(w)<LEN)continue;versucht++;const b=planen(w),c=check({...b,level:6}).err.filter(x=>!/R8/.test(x));if(c.length){const k=c[0].replace(/.*Schritt \d+, /,'').replace(/p\d+/g,'p');n[k]=(n[k]||0)+1;continue}
 const l=lauf(strecke(w));if(!l||l.rest>1.5||l.side>2.9||!zaeh(strecke(w))){const k=!l?'null':l.rest>1.5?'steht '+l.rest:'seite '+l.side;n[k]=(n[k]||0)+1;continue}gut.push({w:w.join(' '),n:b.steps.flatMap(s=>s.parts).length,...l,...zz(w),len:lg(w)})}
writeFileSync(`trep-${me}.json`,JSON.stringify(gut));console.log(me,'fertig',versucht,JSON.stringify(n),'max',max,gut.length);for(const g of gut.sort((a,b)=>b.t-a.t).slice(0,2))console.log(JSON.stringify(g));
