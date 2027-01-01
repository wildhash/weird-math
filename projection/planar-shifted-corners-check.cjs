'use strict';
// Floating-point regression only. The note proves feasibility and distance.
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
function check(e) {
  function requireAt(ok, label) {
    if (!ok) throw Error(label + ' at epsilon=' + e);
  }
  const c = 1 + 2*e;
  const t = e * (2*c + Math.sqrt(3*c*c + e*e)) / (c*c - e*e);
  const r = Math.hypot(t, Math.sqrt(3));
  const a = e*t/r, Q = 2*e + 3*e/r;
  const u = (Q-e)/(c-a), h = u+e;
  const q = [a,Q,-e,-e];
  const shifted = cube.slice(1).map(x => [x[0],x[1]+e,x[2],x[3]]);
  const generators = [q,...shifted];
  const tol = 2e-13;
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
  const l = (p[1]-e)/(Q-e);
  const weights = [l,p[0]-l*a,p[2]+l*e,p[3]+l*e];
  const face = [q,shifted[0],shifted[3],shifted[7]];
  requireAt(weights.every(x => x >= -tol), 'weight');
  requireAt(Math.abs(weights.reduce((s,x) => s+x,0)-1) < tol,'weight sum');
  const foot = axes.map(i => face.reduce((s,x,j) => s+weights[j]*x[i],0));
  requireAt(distance(foot,p) < tol,'foot');
  const before = t/Math.sqrt(1+3*t*t), after = h/Math.sqrt(1+3*u*u);
  requireAt(Math.abs(Math.hypot(...foot)-after)<tol && after>before,'distance');
  return {before,after};
}
for (let i=1; i<=2048; i++) check(0.2324*i/2048);
console.log({grid:2048,oneSixth:check(1/6),nearBoundary:check(0.2324)});
