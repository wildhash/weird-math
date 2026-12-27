"use strict";
// Run: node projection/nonconvex-shadow-rank-check.cjs
function assert(ok,message){if(!ok)throw Error(message);}
function det(m){
  if(!m.length)return 1n;
  return m[0].reduce((s,x,j)=>s+(j%2?-x:x)*det(m.slice(1).map(r=>r.filter((_,i)=>i!==j))),0n);
}
function combinations(xs,k){
  if(!k)return [[]];
  return xs.flatMap((x,i)=>combinations(xs.slice(i+1),k-1).map(t=>[x,...t]));
}
let seed=171;
function random(n){
  seed=(Math.imul(seed,1664525)+1013904223)>>>0;
  return (seed>>>8)%n;
}
let fibres=0,vertices=0,axisControls=0;
for(let d=2;d<=6;d++)for(let k=1;k<=Math.min(3,d-1);k++){
  const axes=Array.from({length:d},(_,i)=>i),freeSets=combinations(axes,k);
  const lengths=axes.map(i=>BigInt(i+1));
  const radius4=lengths.slice(0,d-k).reduce((sum,x)=>sum+x*x,0n);
  for(let j=0;j<48;j++){
    const A=Array.from({length:k},()=>axes.map(()=>BigInt(random(7)-3)));
    if(!freeSets.some(F=>det(A.map(row=>F.map(i=>row[i])))!==0n)){j--;continue;}
    const y=axes.map(i=>lengths[i]*BigInt(random(5))); // target coordinates divided by 4
    const b=A.map(row=>row.reduce((sum,x,i)=>sum+x*y[i],0n));
    let found=0;
    for(const F of freeSets){
      const M=A.map(row=>F.map(i=>row[i])), D=det(M);
      if(!D)continue;
      const G=axes.filter(i=>!F.includes(i));
      for(let mask=0;mask<1<<G.length;mask++){
        const z=axes.map(()=>0n);
        G.forEach((i,p)=>{if(mask&(1<<p))z[i]=4n*lengths[i]*D;});
        const rhs=A.map((row,r)=>b[r]-G.reduce((sum,i)=>sum+row[i]*(z[i]/D),0n));
        F.forEach((i,p)=>{z[i]=det(M.map((row,r)=>row.map((x,c)=>c===p?rhs[r]:x)));});
        const sign=D>0?1n:-1n, den=4n*D*sign;
        if(z.some((x,i)=>x*sign<0n||x*sign>lengths[i]*den))continue;
        for(let r=0;r<k;r++)
          assert(A[r].reduce((sum,x,i)=>sum+x*z[i],0n)===b[r]*D,"vertex in fibre");
        const dist4=z.reduce((s,x,i)=>s+(2n*x*sign-lengths[i]*den)**2n,0n);
        assert(dist4>=radius4*den*den,"central radius lower bound");
        found++;
        vertices++;
      }
    }
    assert(found>0,"nonempty fibre has a vertex");
    fibres++;
  }
  // All vertices of the specific axis fibre through the centre reach exactly R.
  for(let mask=0;mask<1<<(d-k);mask++){
    const x2=axes.map(i=>i>=d-k?lengths[i]:(mask&(1<<i)?2n*lengths[i]:0n));
    assert(x2.reduce((s,x,i)=>s+(x-lengths[i])**2n,0n)===radius4,"sharp axis section");
    axisControls++;
  }
}
console.log({fibres,vertices,axisControls});
