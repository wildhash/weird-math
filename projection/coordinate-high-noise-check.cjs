"use strict";
const assert = require("node:assert/strict");
function combinations(items,k) {
  const out=[];
  function generate(i,p) {
    if(p.length===k){out.push(p);return;}
    for(;i<=items.length-k+p.length;i++)generate(i+1,[...p,items[i]]);
  }
  generate(0,[]);return out;
}
const axes=[1,2,3,4,5,6,7,8];
const mask=xs=>Array.from(xs).reduce((v,i)=>v|(1<<(Number(i)-1)),0);
const views=combinations(axes,5).map(mask), pairs=combinations(axes,2).map(mask);
function permutations(xs){
  if(!xs.length)return [[]];
  return xs.flatMap((x,i)=>permutations(xs.filter((_,j)=>i!==j)).map(p=>[x,...p]));
}
const orders=permutations([0,1,2,3]);
function signature(vs) {
  const marks=axes.map(a=>vs.reduce((m,v,j)=>m|(((v>>(a-1))&1)<<j),0));
  return orders.map(p=>marks.map(m=>p.reduce((s,j,i)=>s|(((m>>j)&1)<<i),0))
    .sort((a,b)=>a-b).map(x=>String(x).padStart(2,"0")).join(",")).sort()[0];
}
const four=["12345","12346","12378","45678"].map(mask);
let cases=0,covering=0;
const signs=new Set();
for(const rest of combinations(views.slice(1),3)){
  const vs=[views[0],...rest];
  cases++;
  if(pairs.every(m=>vs.some(v=>(m&v)===m))){covering++;signs.add(signature(vs));}
}
assert.equal(cases,26235);assert.equal(covering,120);
assert.deepEqual([...signs],[signature(four)]);
assert.equal(signature(four),"03,03,05,09,13,14,14,14");

const groups=["123","4","5","6","78"].map(mask);
const five=[...four,mask("12356")];
const omitted=vs=>vs.map(v=>groups.map(g=>{
  assert.ok((v&g)===g || (v&g)===0);
  return Number((v&g)===0);
}));
const o4=omitted(four),o5=omitted(five);
assert.deepEqual(o4,[[0,0,0,1,1],[0,0,1,0,1],[0,1,1,1,0],[1,0,0,0,0]]);
const dot=(a,b)=>a.reduce((s,x,i)=>s+x*b[i],0n);
function determinant(rows) {
  if(!rows.length)return 1n;
  return rows[0].reduce((z,x,i)=>z+(i%2?-1n:1n)*x*
    determinant(rows.slice(1).map(row=>row.filter((_,j)=>j!==i))),0n);
}
const gcd=(a,b)=>b===0n?a:gcd(b,a%b);
function certify(rows,factors) {
  const weighted=rows.map((row,i)=>row.map(x=>BigInt(x*factors[i])));
  const units=groups.map((_,i)=>groups.map((_,j)=>BigInt(i===j)));
  return weighted.map((target,s)=>{
    const constraints=[...units,...weighted.filter((_,j)=>j!==s)
      .map(row=>row.map((x,k)=>x-target[k]))];
    const seen=new Set(), vertices=[];
    for(const active of combinations(constraints,4)){
      let n=groups.map((_,i)=>(i%2?-1n:1n)*determinant(
        active.map(row=>row.filter((_,j)=>i!==j))));
      const total=n.reduce((a,b)=>a+b,0n);
      if(total===0n)continue;
      if(total<0n)n=n.map(x=>-x);
      if(constraints.some(row=>dot(row,n)<0n))continue;
      const divisor=n.reduce(gcd,0n);
      n=n.map(x=>x/divisor);
      if(seen.has(String(n)))continue;
      seen.add(String(n));
      const S=n.reduce((a,b)=>a+b), t=n.reduce((a,b,i)=>a+BigInt(rows[s][i])*b,0n);
      const Q=n.reduce((a,b,i)=>a+(rows[s][i]?0n:b*b),0n);
      assert.ok(Q<=S*S);
      vertices.push({n,S,t,Q});
    }
    return vertices;
  });
}
function rationalEndpoint(vs,N,M) {
  for(const {S,t,Q} of vs.flat()){
    const A=N*S-M*t;
    assert.ok(A>=0n && A*A>=N*N*Q);
  }
}
const originalFour=certify(o4,[100,100,100,71]);
const originalFive=certify(o5,[20,20,20,17,19]);
assert.deepEqual(originalFour.map(x=>x.length),[7,7,6,9]);
assert.deepEqual(originalFive.map(x=>x.length),[7,7,8,11,9]);
rationalEndpoint(originalFour,177n,250n);rationalEndpoint(originalFive,167n,250n);

const witness=[251n,0n,83n,83n,83n];
const terms=o4.map(row=>[
  dot(row.map(BigInt),witness),
  witness.reduce((a,b,i)=>a+(row[i]?0n:b*b),0n)
]);
assert.deepEqual(terms,[[166n,69890n],[166n,69890n],[166n,69890n],[251n,20667n]]);
// Exact ordering: the first threshold is below .7045 and fourth is above it.
const above=([t,q],N,M)=>{
  const C=500n*N-M*t;
  return C<0n || N*N*q>C*C;
};
assert.ok(!above(terms[0],1409n,2000n) && above(terms[3],1409n,2000n));
assert.ok(terms.every(t=>above(t,7n,10n)));

console.log({cases,covering,signature:[...signs][0],four:originalFour.map(x=>x.length),five:originalFive.map(x=>x.length)});

const tighterFour=certify(o4,[1000,1000,1000,707]);
const tighterFive=certify(o5,[95,95,103,90,95]);
rationalEndpoint(tighterFour,442n,625n);
rationalEndpoint(tighterFive,6551n,10000n);
console.log({tighterFour:tighterFour.map(x=>x.length),tighterFive:tighterFive.map(x=>x.length)});
