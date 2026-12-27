import{plan,E,W,N,V}from'../bahnen/strecke.mjs';import{check}from'../bahnen/bauen.mjs';import{readFileSync}from'node:fs';
export const K=new Function(readFileSync('../bahnen/kern.js','utf8')+';return{T,LINE,foot,turnXY,route,track,launch,step,GAP,G,H}')();
export const D=[E,V,W,N],EIN=[[13,14],[18,13],[19,18],[14,19]],AUS=[[19,14],[18,19],[13,18],[14,13]]; // Bahn k: hinein bei EIN[k], hinaus bei AUS[k], Richtung D[k]
export const fall=w=>w.split(' ').reduce((n,t)=>n+('Rt'.includes(t[0])?1:t[0]==='F'?4:0),0);
// Abschnitt einer Bahn mit Säulen in Plattenkoordinaten. art 'ein': Start bis Kreuzungsfeld auf Höhe h, 'aus': Feld bis Ziel am Boden
export function teil(art,weg,k,h,pruef){
 const rim=art==='ein'?h+1+fall(weg):h+1;if(art==='aus'&&fall(weg)!==h)return null;
 let b;try{b=plan({id:'x',name:'x',tags:[],dir:D[k],rim,weg:weg+' G',lang:999,yEnde:true,hoch:12},true)}catch(e){return null}
 const all=b.steps.flatMap(s=>s.parts);if(all.some(a=>a.pos[2]<0))return null;
 if(pruef){const c=check({...b,level:5}).err.filter(e=>!/R3|R8|R12|R9|R1:/.test(e));if(c.length)return null}
 const m=all.find(a=>a.uid===(art==='ein'?b.goal:b.start).uid),o=K.turnXY(m,2,1),z=(art==='ein'?EIN:AUS)[k],d=[z[0]-o[0],z[1]-o[1]];
 let steps=b.steps.map(s=>({...s,parts:s.parts.map(a=>({part:a.part,rot:a.rot,pos:[a.pos[0]+d[0],a.pos[1]+d[1],a.pos[2]]}))}));
 if(art==='ein')steps=steps.slice(1);else{const s=steps.pop().parts[0];while(steps.at(-1).parts[0].pos[0]===s.pos[0]&&steps.at(-1).parts[0].pos[1]===s.pos[1]&&/^brick/.test(steps.at(-1).parts[0].part))steps.pop()}
 return{art,weg,k,steps}}
const LZ=17,NW=32*LZ;
export function raster(t){ // Belegung und Freiraum über der Rinne als Bitfelder
 const occ=new Uint32Array(NW),luft=new Uint32Array(NW);
 for(const s of t.steps)for(const a of s.parts){const[w,d]=K.foot(a),z=a.pos[2]/3,q=K.T[a.part];
  if(a.pos[0]<0||a.pos[1]<0||a.pos[0]+w>32||a.pos[1]+d>32||z+q.h>LZ)return null;
  for(let l=z;l<z+q.h;l++)for(let y=0;y<d;y++)for(let x=0;x<w;x++)occ[l*32+a.pos[1]+y]|=1<<(a.pos[0]+x);
  if(K.LINE[a.part])for(const[u,v,r]of welt(a))for(const dx of[-.49,.49])for(const dy of[-.49,.49]){const x=Math.floor(u+dx),y=Math.floor(v+dy);if(x<0||y<0||x>31||y>31)continue;for(let l=Math.floor(r+1e-6);l<r+1.3&&l<LZ;l++)luft[l*32+y]|=1<<x}}
 return{occ,luft}}
const WC=new Map();function welt(a){const k=a.part+a.rot;let l=WC.get(k);if(!l){const b={...a,pos:[0,0,0]},r=K.LINE[a.part]();l=r.filter((_,i)=>i%8===0||i===r.length-1).map(([x,y,z])=>[...K.turnXY(b,x,y),z/K.H]);WC.set(k,l)}return l.map(([x,y,z])=>[x+a.pos[0],y+a.pos[1],z+a.pos[2]/3])}
export const frei=(p,q)=>{for(let i=0;i<NW;i++)if(p.occ[i]&(q.occ[i]|q.luft[i])||p.luft[i]&q.occ[i])return false;return true};
export const SONDER={'track-straight':32,'track-arc':12,'track-ramp':18,funnel:6,'turn-a':6,'turn-b':6,'turn-c':6};
export const zaehl=t=>{const c={};for(const s of t.steps)for(const a of s.parts)c[a.part]=(c[a.part]||0)+1;return c};
export function feld(h){const steps=[];for(let z=0;z<h;z++){const q=z%2?[[13,13,90],[13,17,0],[17,15,90],[15,13,0]]:[[13,13,0],[17,13,90],[15,17,0],[13,15,90]];for(const i of[0,2])steps.push({parts:[q[i],q[i+1]].map(([x,y,r])=>({part:'brick-2x4',pos:[x,y,z*3],rot:r}))})}
 const p=(t,l)=>steps.push({parts:l.map(([x,y,r])=>({part:t,pos:[x,y,h*3],rot:r||0}))});p('track-cross',[[13,13],[17,13]]);p('track-cross',[[17,17],[13,17]]);p('track-straight',[[15,13,0],[15,17,0]]);p('track-straight',[[13,15,90],[17,15,90]]);return{steps}}
