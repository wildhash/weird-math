'use strict';
// Floating-point regression for planar-shifted-corners.md. The note proves
// feasibility and distance; this replay only guards the arithmetic.
//
// For each epsilon on the grid, and for the axis shift (k = 0) and the tilted
// shift (k = min(2*epsilon, 8/25)), check() asserts:
//   1. outward containment: every projected generator lies within epsilon of
//      the cube's rectangle in all four views;
//   2. reverse coverage: every projected cube vertex lies within epsilon of a
//      projected generator;
//   3. support separation: the plane n.x = h, n = (u,1,u,u), supports every
//      generator;
//   4. weight validity: the foot's convex weights on face {q, e0, e2, e3} are
//      nonnegative and sum to 1;
//   5. foot point: those weights reconstruct the perpendicular foot p;
//   6. distance: |foot| matches the new inward distance, which beats the
//      unshifted witness; compare() then checks the tilt beats the axis shift.
//
// Provenance: VIEW_SIGN_MASKS match M in planar-inner-noise-check.cjs (bit j
// negates non-anchor coordinate j in the second row). REFERENCE = 1/6 and the
// analytic endpoint 0.23241823... come from the earlier checker, pinned at:
// https://github.com/wildhash/weird-math/blob/afc2577e06b7c640d7ca3f380f9e32c87b5cd121/projection/planar-finite-inward-check.cjs
// GRID_END stays just inside that endpoint. The tolerance is a small multiple
// of machine epsilon scaled by the largest coordinate size (c = 1 + 2*epsilon);
// observed equality errors on the grid are at most 3 ulp, so 64 ulp leaves
// headroom without hiding real drift.
const GRID_SIZE = 2048;
const GRID_END = 0.2324; // inside the analytic endpoint
const REFERENCE = 1/6; // shared comparison with the earlier family
const TOL_ULPS = 64; // see provenance note above
const VIEW_SIGN_MASKS = [0, 4, 3, 2];
const axes = [0, 1, 2, 3];
const cube = Array.from({length: 16}, (_, m) => axes.map(i => (m >> i) & 1));
function project(x, i) {
  const sum = axes.reduce((z, j) => j === i ? z :
    z + (1 - 2 * ((VIEW_SIGN_MASKS[i] >> j) & 1)) * x[j], 0);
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
  const tol = TOL_ULPS * Number.EPSILON * Math.max(1, c);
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
