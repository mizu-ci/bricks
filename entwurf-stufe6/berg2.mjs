import{plan,E}from'../bahnen/strecke.mjs';import{check}from'../bahnen/bauen.mjs';import{strecke,lauf}from'./basis.mjs';import{K,fall,raster}from'./s6.mjs';import{writeFileSync}from'node:fs';
const me=+process.argv[2],end=Date.now()+50000,pick=a=>a[Math.random()*a.length|0],DR=12;
const LIM={S:14,a:6,R:7,F:2,l:4,r:4,y:3};
const zz=w=>{const c={S:0,a:0,R:0,F:0,l:0,r:0,y:0};for(const t of w){if(t[0]==='t')c[t[1]]++;else c[t[0]]++;if(t[0]==='F')c.R++}return c};
const planen=w=>{try{return plan({id:'x',name:'x',tags:[],dir:E,rim:fall(w.join(' '))+1,weg:w.join(' ')+' G',lang:999,yEnde:true,hoch:12},true)}catch(e){return null}};
const eng=b=>{const o=new Set();for(const s of b.steps)for(const a of s.parts){const[w,d]=K.foot(a),z=a.pos[2]/3;if(a.pos[0]<0||a.pos[1]<0||a.pos[0]+w>32||a.pos[1]+d>32)return true;for(let l=z;l<z+K.T[a.part].h;l++)for(let x=0;x<w;x++)for(let y=0;y<d;y++){const k=(l*32+a.pos[1]+y)*32+a.pos[0]+x;if(o.has(k))return true;o.add(k)}}return false};
// schnell: kein Stützstein im Freiraum über einer Rinne (Rampe unter dem Trichter und ihr Stopper ausgenommen)
const stein=b=>{const br={steps:[]},ba={steps:[]};let tr=null;b.steps.forEach((s,i)=>{if(/^brick/.test(s.parts[0].part))br.steps.push(s);else if(s.parts[0].part!=='funnel'&&!(s.parts[0].part==='track-ramp'&&/An die hohe Seite der Rampe. So kann/.test(b.steps[i+1]?.hint||'')))ba.steps.push(s)});const x=raster(br),y=raster(ba);if(!x||!y)return true;for(let i=0;i<x.occ.length;i++)if(x.occ[i]&y.luft[i])return true;return false};
let n={s:0,p:0,c:0},t={p:0,c:0},gut=[],versucht=0;const TOK=['S','S','al','ar','al','ar','R','R','tl','tr','tl','tr','tl tl','tr tr','tl tl','tr tr','tl tl tl','tr tr tr','tl tl tl','tr tr tr','yl tr tr','yr tl tl','yl','yr','F+','F-'];
while(Date.now()<end){let w=[pick(['S','S','al','ar'])],fehl=0;
 while(fehl<45&&Date.now()<end){const d=fall(w.join(' '));if(d===DR&&w[0]==='R'&&w.length>=17)break;const tk=pick(TOK).split(' '),v=[...tk,...w];const f=fall(v.join(' '));if(f>DR||(f===DR&&v[0]!=='R'&&v[0]!=='S'&&false)){fehl++;continue}
  if(f>=DR-1&&v.length<15&&fall(tk.join(' '))>0){fehl++;continue} // erst Länge, dann Höhe
  const c=zz(v);if(Object.entries(c).some(([k,q])=>q>LIM[k])||/S S S S/.test(v.join(' '))){fehl++;continue}
  n.s++;const q=strecke(v);if(!q){fehl++;continue}let T=Date.now();const b=planen(v);n.p++;const e=!b||eng(b)||stein(b);t.p+=Date.now()-T;if(e){fehl++;continue}
  if(v.length%6===0){T=Date.now();const er=check({...b,level:6}).err.filter(x=>!/R8|R12/.test(x));n.c++;t.c+=Date.now()-T;if(er.length){fehl++;continue}}w=v}
 if(fall(w.join(' '))!==DR||w[0]!=='R'||w.length<17)continue;versucht++;const b=planen(w),c=check({...b,level:6}).err.filter(x=>!/R8/.test(x));if(c.length)continue;
 const s=strecke(w),l=lauf(s);if(!l||l.rest>1.5||l.side>2.9)continue;gut.push({w:w.join(' '),n:b.steps.flatMap(s=>s.parts).length,...l,...zz(w)})}
writeFileSync(`berg-${me}.json`,JSON.stringify(gut));console.log(me,'fertig',versucht,JSON.stringify(n),'plan',(t.p/n.p).toFixed(1),'check',(t.c/n.c).toFixed(1),gut.length);for(const g of gut.sort((a,b)=>b.t-a.t).slice(0,2))console.log(JSON.stringify(g));
