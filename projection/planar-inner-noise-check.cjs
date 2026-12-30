'use strict';
const error = (function verify(){
const require=(x)=>{if(!x)throw Error("unexpected witness residual")};
const I=[0,1,2,3],M=[0,4,3,2], L=2+Math.sqrt(3), delta=1/(L+1);
const cube=Array.from({length:16},(_,v)=>I.map(j=>(v>>j)&1));
const proj=(v,i)=>[v[i],I.reduce((a,j)=>a+(j===i?0:v[j]*(1-2*((M[i]>>j)&1))),0)/Math.sqrt(3)];
const cross=(o,a,b)=>(a[0]-o[0])*(b[1]-o[1])-(a[1]-o[1])*(b[0]-o[0]);
function hull(w){const v=w.sort((a,b)=>a[0]-b[0]||a[1]-b[1]);const f=p=>{const h=[];for(const q of p){while(h.length>1&&cross(h[h.length-2],h[h.length-1],q)<=1e-14)h.pop();h.push(q);}return h.slice(0,-1);};return [...f(v),...f([...v].reverse())];}
function dist(p,H){
 let near=Infinity, inside=true;
 for(let i=0;i<H.length;i++){
  const a=H[i],b=H[(i+1)%H.length],x=b[0]-a[0],y=b[1]-a[1];
  if(cross(a,b,p)<-1e-14)inside=false;
  const t=Math.max(0,Math.min(1,((p[0]-a[0])*x+(p[1]-a[1])*y)/(x*x+y*y)));
  near=Math.min(near,Math.hypot(p[0]-a[0]-x*t,p[1]-a[1]-y*t));
 }
 return inside?0:near;
}
let err=0;
for(let n=1;n<=512;n++){
 const e=delta*n/512,q=[0,L*e,-e,-e],K=[...cube.slice(1),q],t=L*e/(1+2*e),R=1+3*t*t;
 const nrm=[t,1,t,t],p=nrm.map(x=>x*t/R),l=1/((1+2*e)*R);
 const w=[p[0],p[2]+l*e,p[3]+l*e];
 require(Math.abs(l+w.reduce((a,b)=>a+b,0)-1)<2e-14);
 require(I.every(j=>Math.abs(p[j]-(l*q[j]+(j===0?w[0]:j===2?w[1]:j===3?w[2]:0)))<2e-14));
 require(K.every(g=>g.reduce((a,b,j)=>a+b*nrm[j],0)>=t-2e-14));
 const h=Math.max(...I.map(i=>{const A=hull(cube.map(x=>proj(x,i))), B=hull(K.map(x=>proj(x,i)));return Math.max(...A.map(x=>dist(x,B)),...B.map(x=>dist(x,A)));}));
 err=Math.max(err,Math.abs(h-e));
 require(Math.abs(h-e)<2e-13);
}
return err;
})();
console.log('512 tolerance checks; max shadow distance residual:', error);
