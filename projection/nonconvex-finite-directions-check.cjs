"use strict";
// Run: node projection/nonconvex-finite-directions-check.cjs
function assert(v,message){if(!v)throw Error(message);}
let signChecks=0,chordChecks=0,tangentChecks=0;
for(let d=2;d<=20;d++){
  const m=1+Math.ceil(Math.log2(d));
  const sign=(r,i)=>r===0?1:((i>>(r-1))&1)?1:-1;
  const diagonals=new Set();
  for(let i=0;i<d;i++)for(let j=i+1;j<d;j++)
    for(const a of [-1,1])for(const b of [-1,1]){
      const rows=Array.from({length:m},(_,r)=>sign(r,i)*a*sign(r,j)*b);
      assert(rows.includes(-1),"sign design misses a face pair");
      signChecks++;
      // Work in quarters; the two tangent points differ in exactly the i and j coordinates.
      const q=Array.from({length:d},(_,r)=>r===i?2+a:r===j?2+b:2);
      const f=q.map((x,r)=>r===i?2+2*a:x),g=q.map((x,r)=>r===j?2+2*b:x);
      const delta=g.map((x,r)=>x-f[r]);
      const length4=x=>x.reduce((s,v,r)=>s+(v-q[r])**2,0);
      assert(length4(f)===1&&length4(g)===1,"radius-a tangent points");
      assert(delta[i]===-a&&delta[j]===b,"tangent chord orientation");
      diagonals.add(i+":"+j+":"+(delta[i]*delta[j]));
      tangentChecks++;
    }
  assert(diagonals.size===d*(d-1),"distinct unoriented pair diagonals");
}
for(let a=0;a<=128;a++)for(let b=0;b<=128;b++){
  const s=Math.min(a,b),r=Math.max(a,b);
  assert(a*a+(b-s)**2<=r*r && (a-s)**2+b*b<=r*r,"chord radius");
  chordChecks++;
}
console.log({signChecks,chordChecks,tangentChecks});
