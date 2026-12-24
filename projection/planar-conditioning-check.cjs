// node planar-conditioning-check.cjs
"use strict";
const dot=(x,y)=>x.reduce((s,a,i)=>s+a*y[i],0);
const norm=x=>Math.sqrt(dot(x,x));
const scale=(x,a)=>x.map(z=>z*a);
const sub=(x,y)=>x.map((z,i)=>z-y[i]);
const unit=x=>scale(x,1/norm(x));
const assert=(x,m)=>{if(!x)throw Error(m);};
const V=Array.from({length:16},(_,j)=>Array.from({length:4},(_,i)=>(j>>i)&1));
const C=V.flatMap((v,j)=>v.flatMap((b,i)=>b?[]:[[v,V[j|(1<<i)]]]));
const alt=A=>A.map(r=>r.map((x,i)=>i%2===0?-x:x));
const act=(A,v)=>A.map(row=>dot(row,v));
const minus=(a,b,c)=>(b[0]-a[0])*(c[1]-a[1])-(b[1]-a[1])*(c[0]-a[0]);
function hull(ps){
  ps=[...new Map(ps.map(p=>[p.join(','),p])).values()].sort((a,b)=>a[0]-b[0]||a[1]-b[1]);
  const b=pts=>{const q=[];for(const p of pts){while(q.length>1&&minus(q.at(-2),q.at(-1),p)<=1e-14)q.pop();q.push(p);}return q.slice(0,-1);};
  return [...b(ps),...b(ps.slice().reverse())];
}
function dist(p,H){
  if(H.every((a,i)=>minus(a,H[(i+1)%H.length],p)>=-1e-14))return 0;
  return Math.min(...H.map((a,i)=>{const v=sub(H[(i+1)%H.length],a),w=sub(p,a);
    const t=Math.max(0,Math.min(1,dot(v,w)/dot(v,v)));return norm(sub(w,scale(v,t)));
  }));
}
const equal=d=>[0,1].map(j=>Array.from({length:d},(_,i)=>Math.sqrt(2/d)*(j?Math.sin(i*Math.PI/d):Math.cos(i*Math.PI/d))));
const first=unit([1,1,1,1]),order=[1,2,3,4];
const old=[first,unit(sub(order,scale(first,dot(order,first))))];
function least(A){
  let opt={lam:Infinity};
  for(let i=0;i<A[0].length;i++)for(let j=i+1;j<A[0].length;j++){
    const a=dot(A.map(r=>r[i]),A.map(r=>r[i])),b=dot(A.map(r=>r[j]),A.map(r=>r[j])),c=dot(A.map(r=>r[i]),A.map(r=>r[j]));
    const lam=(a+b-Math.hypot(a-b,2*c))/2;
    if(lam<opt.lam)opt={lam,i,j,q:norm([c,lam-a])>1e-12?unit([c,lam-a]):[1,0]};
  }
  return opt;
}
function measure(A,w,D,v){
  const level=x=>dot(w,x.map((z,i)=>Math.abs(z-v[i])))-D;
  const pts=V.filter(x=>level(x)>=0);
  for(const [a,b] of C){
    const x=level(a),y=level(b);
    if(x*y<0)pts.push(sub(a,scale(sub(b,a),x/(y-x))));
  }
  return [A,alt(A)].map(P=>{
    const H=hull(pts.map(x=>act(P,x)));
    return Math.max(...V.map(x=>dist(act(P,x),H)));
  });
}
let seed=841,samples=0;
const rand=()=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)/2**32);
const summary=[];
for(const A of [old,equal(4)]){
  const {lam,i,j,q}=least(A),coef=1/Math.sqrt(lam);
  for(let n=0;n<256;n++){
    const w=unit(V[0].map(()=>.03+rand()));
    const D=(.03+.91*rand())*Math.min(...w);
    const errors=measure(A,w,D,V[n%16]);
    assert(D<=coef*Math.max(...errors)+1e-11&&Math.min(...errors)<1e-11,"random cut");
    samples++;
  }
  const base=V.filter(v=>{
    const t=v.findIndex(x=>!x);
    return (t<0||v.slice(t).every(x=>x===0))||
           v.slice(v.findIndex(Boolean)<0?4:v.findIndex(Boolean)).every(Boolean);
  });
  const v=base.find(v=>(1-2*v[i])*q[0]>=0&&(1-2*v[j])*q[1]>=0);
  assert(!!v,"certificate");
  const u=V[0].map((_,k)=>k===i?Math.abs(q[0]):k===j?Math.abs(q[1]):0);
  const ratios=[];
  for(const delta of [.1,.03,.01,.003,.001,.0001]){
    const w=unit(u.map(x=>x+delta)),D=.5*Math.min(...w);
    const [a,b]=measure(A,w,D,v);
    assert(b<1e-11&&D/a<=coef+1e-8,"approaching witness");
    ratios.push(D/a);
  }
  assert(Math.abs(ratios.at(-1)-coef)<.00001,"sharpness limit");
  summary.push({coef,last:ratios.at(-1)});
}
for(const d of [2,4,8,16,32]){
  const {lam}=least(equal(d)),pred=(4/d)*Math.sin(Math.PI/(2*d))**2;
  assert(Math.abs(lam-pred)<1e-12,"dimension formula");
}
console.log({samples,summary});
