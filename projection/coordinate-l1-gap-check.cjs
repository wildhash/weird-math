'use strict';
console.log((function check(){
 const ok=(x,m)=>{if(!x)throw Error(m);};
 const seq=n=>Array.from({length:n},(_,i)=>i), sum=x=>x.reduce((a,b)=>a+b,0), dot=(x,y)=>sum(x.map((a,i)=>a*y[i]));
 const norm=(a,s)=>s===Infinity?Math.max(0,...a):sum(a.map(x=>x**s))**(1/s);
 let seed=9153, support=0, pooled=0, lifts=0;
 const rnd=()=>((seed=(Math.imul(1664525,seed)+1013904223)>>>0)/2**32);
 function pool(c){
  const b=[];
  for(const v of c){
   b.push([v,1]);
   while(b.length>1&&b.at(-2)[0]/b.at(-2)[1]<b.at(-1)[0]/b.at(-1)[1]){
    const [y,m]=b.pop(),[x,n]=b.pop();b.push([x+y,n+m]);
   }
  }
  return b.flatMap(([x,n])=>seq(n).map(()=>x/n));
 }
 const normal=(u,s)=>s===1?u.map(()=>1):s===Infinity?u.map(x=>+(x===Math.max(...u))):u.map(x=>x**(s-1));
 for(let d=1;d<=8;d++)for(let k=1;k<=d;k++){
  const sets=seq(1<<d).map(m=>seq(d).filter(j=>m>>j&1)).filter(a=>a.length===k);
  for(const s of [1,2,3,Infinity])for(let j=0;j<64;j++){
   const e=j%8===0?Math.floor(k*rnd()):k*rnd(),n=Math.floor(e),theta=e-n,r=d-k,h=d-n-1,beta=h?r/h:0;
   const v=theta>=beta?[theta,...seq(h).map(()=>beta)]:seq(h+1).map(()=>(r+theta)/(h+1));
   const u=[...seq(n).map(()=>1),...v],c=[...seq(n).map(()=>1),theta,...seq(k-n-1).map(()=>0),...seq(r).map(()=>1)];
   ok(pool(c).every((x,i)=>Math.abs(x-u[i])<1e-12),"closed pooling");
   let w=seq(d).map(()=>rnd()**(j%5+1)).sort((a,b)=>b-a);
   const q=s===1?Infinity:s===Infinity?1:s/(s-1), a=norm(w,q);w=w.map(x=>x/a);
   function score(S,W){const z=[...S].sort((i,j)=>W[j]-W[i]);return sum(W.filter((_,i)=>!S.includes(i)))+sum(z.slice(0,n).map(i=>W[i]))+theta*W[z[n]];}
   const ex=norm(u,s);
   ok(Math.abs(Math.min(...sets.map(S=>score(S,w)))-dot(c,w))<1e-12&&dot(c,w)<=ex+1e-12,"all-view bound");
   support++;
   if(ex===0)continue;
   const raw=normal(u,s),b=norm(raw,q),W=raw.map(x=>x/b),goal=dot(c,W);
   ok(Math.abs(goal-ex)<1e-12,"extremal normal");
   for(const S of sets){
    const z=[...S].sort((i,j)=>W[j]-W[i]),bud=z.map((_,l)=>l<n?1:l===n?theta:0),target=z.map(()=>rnd());
    const x=seq(d).map(()=>1);for(let i=0;i<k;i++)x[z[i]]=Math.min(1,target[i]+bud[i]);
    ok(sum(z.map((i,j)=>Math.abs(x[i]-target[j])))<=e+1e-12&&dot(x,W)>=goal-1e-12,"clipped lift");
    lifts++;
   }
   const cc=[...seq(k).map(()=>rnd()).sort((a,b)=>b-a),...seq(r).map(()=>1)],pp=pool(cc);
   for(let i=1;i<=d;i++)ok(sum(pp.slice(0,i))>=sum(cc.slice(0,i))-1e-12,"prefix dominance");
   const W2=normal(pp,s);ok(Math.abs(dot(cc,W2)-dot(pp,W2))<1e-12,"pool equality");
   pooled++;
  }
 }
 return {support,lifts,pooled};
})());
