// node sparse-noise-check.cjs
"use strict";
const V=Array.from({length:8},(_,i)=>[i&1,(i>>1)&1,(i>>2)&1]);
const E=V.flatMap((p,i)=>[1,2,4].flatMap(b=>(i&b)?[]:[[p,V[i|b]]]));
const dot=(a,b)=>a.reduce((s,x,i)=>s+x*b[i],0);
const sub=(a,b)=>a.map((x,i)=>x-b[i]);
const norm=x=>Math.sqrt(dot(x,x));
const cross=(a,b,c)=>(b[0]-a[0])*(c[1]-a[1])-(b[1]-a[1])*(c[0]-a[0]);
function hull(ps){
  ps=[...new Map(ps.map(p=>[p.join(','),p])).values()].sort((a,b)=>a[0]-b[0]||a[1]-b[1]);
  if(ps.length<=1)return ps;
  function chain(points){const a=[];for(const p of points){while(a.length>=2&&cross(a.at(-2),a.at(-1),p)<=1e-14)a.pop();a.push(p);}return a.slice(0,-1);}
  return [...chain(ps),...chain(ps.slice().reverse())];
}
function gap(p,h){
  if(h.length===1)return norm(sub(p,h[0]));
  if(h.length>2&&h.every((a,i)=>cross(a,h[(i+1)%h.length],p)>=-1e-14))return 0;
  return Math.min(...h.map((a,i)=>{
    const v=sub(h[(i+1)%h.length],a),w=sub(p,a);
    const t=Math.min(1,Math.max(0,dot(v,w)/dot(v,v)));
    return norm(sub(w,v.map(x=>t*x)));
  }));
}
const h=Math.SQRT1_2;
const axis=[([x,y,z])=>[x,y],([x,y,z])=>[x,z],([x,y,z])=>[y,z]];
const views=[([x,y,z])=>[(x-y)*h,z],([x,y,z])=>[(y-z)*h,x],([x,y,z])=>[(x+z)*h,y]];
function test(w,t,v){
  const level=x=>dot(w,x.map((y,i)=>Math.abs(y-v[i])))-t;
  const P=V.filter(p=>level(p)>=-1e-14);
  for(const [a,b] of E){
    const av=level(a),bv=level(b);
    if(av*bv<0)P.push(a.map((x,i)=>x+(b[i]-x)*av/(av-bv)));
  }
  const error=Pmap=>{
    const projected=hull(P.map(Pmap));
    return Math.max(...V.map(x=>gap(Pmap(x),projected)));
  };
  if(axis.some(a=>error(a)>1e-10))throw Error("expected exact face-on shadows");
  return Math.max(...views.map(error));
}
const curve=e=>Math.min(1/Math.sqrt(3),Math.SQRT2*e/Math.sqrt(1+3*e*e));
let cuts=0,equalities=0,maxEqualError=0;
for(let a=1;a<=10;a++)for(let b=1;b<=10;b++)for(let c=1;c<=10;c++){
  const w=[a,b,c];
  for(const s of [.2,.6,1])for(const v of V){
    const t=s*Math.min(a,b,c);
    const e=test(w,t,v);
    if(t/norm(w)>curve(e)+1e-10)throw Error("upper bound");
    cuts++;
  }
}
for(let i=1;i<=256;i++){
  const e=i/(256*Math.sqrt(3)), d=curve(e);
  const actual=test([Math.sqrt(1-2*d*d),d,d],d,[0,0,0]);
  maxEqualError=Math.max(maxEqualError,Math.abs(actual-e));
  if(Math.abs(actual-e)>1e-10)throw Error("sharpness");
  equalities++;
}
console.log({cuts,equalities,maxEqualError});
