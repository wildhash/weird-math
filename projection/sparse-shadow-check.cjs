// node sparse-shadow-check.cjs
"use strict";
const V=Array.from({length:8},(_,i)=>[i&1,(i>>1)&1,(i>>2)&1]);
const W=[];
for(const a of [-1,0,1])for(const b of [-1,0,1])for(const c of [-1,0,1])
  if ([a,b,c].find(Boolean)===1)W.push([a,b,c]);
const dot=(a,b)=>a.reduce((s,x,i)=>s+x*b[i],0);
function hull(points) {
  points=[...new Map(points.map(p=>[p.join(','),p])).values()];
  points.sort((a,b)=>a[0]-b[0] || a[1]-b[1]);
  if(points.length<2)return JSON.stringify(points);
  const mk=xs=>{
    const h=[];
    for(const p of xs) {
      while(h.length>1){
        const [a,b]=h.slice(-2);
        if((b[0]-a[0])*(p[1]-a[1])>(b[1]-a[1])*(p[0]-a[0]))break;
        h.pop();
      }
      h.push(p);
    }
    return h.slice(0,-1);
  };
  return JSON.stringify([...mk(points),...mk(points.slice().reverse())]);
}
function check(ok,label){if(!ok)throw Error(label);}
const axis=new Set();
const tests=W.map((u,l)=>{
  const a=u.findIndex(Boolean);
  if(u.filter(Boolean).length===1)axis.add(l);
  const P=V.map(v=>v.flatMap((x,i)=>i===a?[]:[u[a]*x-u[i]*v[a]]));
  const full=hull(P);
  const masks=Array.from({length:256},(_,m)=>hull(P.filter((_,i)=>m&(1<<i)))===full);
  const forced=V.reduce((mask,v,i)=>{
    const s=u.map((x,j)=>x*(1-2*v[j]));
    return s.includes(1)&&s.includes(-1)?mask|(1<<i):mask;
  },0);
  return {masks,forced,axis:a};
});
const axisBits=[...axis].reduce((m,i)=>m|(1<<i),0);
const support=[...W,...W.map(v=>v.map(x=>-x))].map(w=>{
  const vals=V.map(v=>dot(w,v));
  return {w,vals,mins:Array.from({length:256},(_,m)=>Math.min(...vals.filter((_,i)=>m&(1<<i))))};
});
let collections=0,unique=0,fullAxisChecks=0,allSupportChecks=0;
for(let mask=0;mask<(1<<W.length);mask++){
  const views=tests.filter((_,i)=>mask&(1<<i));
  const axes=tests.flatMap((t,i)=>axis.has(i)&&(mask&(1<<i))?[t.axis]:[]);
  const forced=views.reduce((m,t)=>m|t.forced,0);
  const compatible=[];
  for(let m=1;m<256;m++)if(views.every(t=>t.masks[m]))compatible.push(m);
  check(compatible.reduce((m,n)=>m&n,255)===forced,"mandatory corners");
  if(forced===255)unique++;
  collections++;
  for(const {w,vals,mins} of support){
    const seen=Math.max(...compatible.map(m=>mins[m]));
    const ax=axes.length?Math.min(...vals)+Math.min(...axes.map(i=>Math.abs(w[i]))):Infinity;
    const predicted=views.length?Math.min(mins[forced],ax):Math.max(...vals);
    check(seen===predicted,"support threshold");
    allSupportChecks++;
    if((mask&axisBits)===axisBits){
      const cuts=[255,...V.flatMap((_,i)=>(forced&(1<<i))?[]:[255^(1<<i)])];
      check(seen===Math.max(...cuts.map(m=>mins[m])),"axial corner-cut witness");
      fullAxisChecks++;
    }
  }
}
console.log({collections,unique,allSupportChecks,fullAxisChecks});
