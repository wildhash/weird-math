'use strict';
// Floating-point regression only. The note proves feasibility and distance.
// Each bit negates that non-anchor coordinate in the second row.
const GRID_SIZE = 2048;
const GRID_END = 0.2324; // inside the analytic endpoint
const REFERENCE = 1/6; // shared comparison with the earlier family
const TOL = 2e-13; // absolute slack for accumulated unit-scale rounding only
const masks = [0, 4, 3, 2];
const axes = [0, 1, 2, 3];
const cube = Array.from({length: 16}, (_, m) => axes.map(i => (m >> i) & 1));
function project(x, i) {
  const sum = axes.reduce((z, j) => j === i ? z :
    z + (1 - 2 * ((masks[i] >> j) & 1)) * x[j], 0);
  return [x[i], sum / Math.sqrt(3)];
}
const distance = (a, b) => Math.hypot(...a.map((x, i) => x - b[i]));
const rectangles = axes.map(i => [0, 1].map(j => {
  const values = cube.map(x => project(x, i)[j]);
  return [Math.min(...values), Math.max(...values)];
}));
function check(e, k=0) {
  if (!Number.isFinite(e) || e<=0 || e>GRID_END) throw RangeError('outside regression range');
  function requireAt(ok, label) {
    if (!ok) throw Error(label + ' at epsilon=' + e);
  }
  const c = 1 + 2*e;
  const t = e * (2*c + Math.sqrt(3*c*c + e*e)) / (c*c - e*e);
  const r = Math.hypot(t, Math.sqrt(3));
  const a = e*t/r, Q = 2*e + 3*e/r;
  const b = k*e, z = e*Math.sqrt(1-k*k/3);
  const u = (Q-z)/(c-a+3*b), h = u*(1+3*b)+z;
  const q = [a,Q,-e,-e];
  const shifted = cube.slice(1).map(x => [x[0]+b,x[1]+z,x[2]+b,x[3]+b]);
  const generators = [q,...shifted];
  const tol = TOL;
  for (const i of axes) {
    const images = generators.map(x => project(x,i));
    for (const y of images) {
      const residual = y.map((v,j) => {
        const [lo,hi] = rectangles[i][j];
        return Math.max(lo-v,0,v-hi);
      });
      requireAt(Math.hypot(...residual) <= e+tol, 'outward view '+i);
    }
    for (const x of cube) {
      const y = project(x,i);
      requireAt(images.some(z => distance(y,z) <= e+tol), 'reverse view '+i);
    }
  }
  const n = [u,1,u,u], p = n.map(x => x*h/(1+3*u*u));
  for (const x of generators) {
    requireAt(axes.reduce((s,i) => s+n[i]*x[i],0) >= h-tol,'support');
  }
  const l = (p[1]-z)/(Q-z);
  const weights = [l,...[0,2,3].map(i => p[i]-b-l*(q[i]-b))];
  const face = [q,shifted[0],shifted[3],shifted[7]];
  requireAt(weights.every(x => x >= -tol), 'weight');
  requireAt(Math.abs(weights.reduce((s,x) => s+x,0)-1) < tol,'weight sum');
  const foot = axes.map(i => face.reduce((s,x,j) => s+weights[j]*x[i],0));
  requireAt(distance(foot,p) < tol,'foot');
  const before = t/Math.sqrt(1+3*t*t), after = h/Math.sqrt(1+3*u*u);
  requireAt(Math.abs(Math.hypot(...foot)-after)<tol && after>before,'distance');
  return {before,after};
}
function compare(e) {
  const base = check(e);
  const tilted = check(e, Math.min(2*e, 8/25)).after;
  if (!(tilted > base.after)) throw Error('tilt did not improve at ' + e);
  return {...base, tilted};
}
for (let i=1; i<=GRID_SIZE; i++) compare(GRID_END*i/GRID_SIZE);
console.log({grid:GRID_SIZE,oneSixth:compare(REFERENCE),nearBoundary:compare(GRID_END)});
