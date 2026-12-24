// Run with: node shadow-core-check.cjs
"use strict";
const fail = (message) => { throw new Error(message); };
const sum = xs => xs.reduce((x, y) => x + y, 0);
const bits = (m, d) => Array.from({length:d}, (_, i) => (m >> i) & 1);
const tuples = (base, d) => Array.from({length:base**d}, (_, i) =>
  Array.from({length:d}, () => {const v = i % base; i = Math.floor(i / base); return v;}));
const lt = ([a,b],[c,d]) => a*d < c*b;
const equal = (x,y) => !lt(x,y) && !lt(y,x);

// Exact squared distance, in units of 1/4 squared. Independent oracle:
// enumerate equality-slice faces; project onto each affine hull;
// discard outside-face solutions. No sorting/capped-sum routine.
function faceOracle(a, goal) {
  if (sum(a) >= goal) return [0,1];
  let best = [Infinity,1];
  for (const face of tuples(3,a.length)) {
    const free = face.filter(x => x === 1).length;
    const n = free || 1;
    const fixed = sum(face.map(x => x === 2 ? 4 : 0));
    const delta = goal - fixed - sum(a.filter((_,i) => face[i] === 1));
    if (!free && delta !== 0) continue;
    const p = face.map((x,i) => x === 0 ? 0 : x === 2 ? 4*n : a[i]*n+delta);
    if (p.some(x => x < 0 || x > 4*n)) continue;
    const score = [sum(p.map((x,i) => (x-a[i]*n)**2)), n*n];
    if (lt(score,best)) best = score;
  }
  return best;
}
function capped(a, goal) {
  if (sum(a) >= goal) return [0,1];
  const cap = a.map(x => 4 - x).sort((a,b) => a-b);
  let need = goal - sum(a), cost = 0;
  for (let i = 0; i < cap.length; i++) {
    const n = cap.length - i;
    if (need <= n*cap[i]) return [cost*n+need*need,n];
    need -= cap[i]; cost += cap[i]**2;
  }
  fail("infeasible capped target");
}
let hulls = 0, supportChecks = 0, distances = 0, saturated = 0;
for (let d = 2; d <= 4; d++) {
  const vs = tuples(2,d);
  const grid = tuples(5,d);
  const dirs = tuples(3,d).map(row => row.map(x => x-1)).filter(w => w.some(Boolean));
  const dot = (x,y) => sum(x.map((v,i) => v*y[i]));
  const base = dirs.map(w => sum(w.map(x => Math.min(0,x))));
  const values = dirs.map(w => vs.map(v => dot(v,w)));
  for (let k = 1; k < d; k++) {
    const r = d-k;
    const fibers = [];
    for (let s = 0; s < 2**d; s++) {
      const keep = bits(s,d);
      if (sum(keep) !== k) continue;
      const grouped = new Map();
      vs.forEach((v,i) => {
        const key = dot(v,v.map((_,j)=>keep[j]*2**j));
        grouped.set(key,(grouped.get(key)||0) | (1<<i));
      });
      fibers.push(...grouped.values());
    }
    const upper = dirs.map((w,i) => base[i] +
      sum(w.map(Math.abs).sort((a,b)=>a-b).slice(0,r)));
    const attained = dirs.map(() => -Infinity);
    const minima = new Int8Array(2**vs.length);
    // Enumerate every subset of cube vertices whose k-shadows are full.
    const valid = [];
    for (let mask=1;mask<minima.length;mask++)
      if (fibers.every(f => f&mask)) valid.push(mask);
    hulls += valid.length;
    values.forEach((row,i) => {
      minima[0] = d+1;
      for (let mask=1;mask<minima.length;mask++) {
        const low = mask & -mask;
        minima[mask] = Math.min(minima[mask ^ low],row[31-Math.clz32(low)]);
      }
      for (const mask of valid) {
        attained[i] = Math.max(attained[i],minima[mask]);
        supportChecks++;
      }
      if (attained[i] !== upper[i]) fail("support bound or sharpness");
    });
    for (const q of grid) {
      const nearest = q.map(x=>Math.min(x,4-x));
      const prediction = capped(nearest,4*r);
      let maximum = [0,1];
      for (const v of vs) {
        const actual = faceOracle(q.map((x,i)=>Math.abs(x-4*v[i])),4*r);
        if (lt(maximum,actual)) maximum = actual;
      }
      if (!equal(maximum,prediction)) fail("distance");
      if ((prediction[0] === 0) !== (sum(nearest) >= 4*r)) fail("core");
      if (sum(nearest)<4*r && (4*r-sum(nearest)) > d*(4-Math.max(...nearest))) saturated++;
      distances++;
    }
  }
}
if (!saturated) fail("no capped-coordinate controls");
console.log({hulls,supportChecks,distances,saturated});
