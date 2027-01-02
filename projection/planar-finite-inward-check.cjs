'use strict';

// Numerical replay of the tilted witness in planar-finite-inward.md.
// Check the supporting plane and its convex-combination foot, the projected
// distances of the replacement vertex, and the interval of feasible tolerances.
// These floating-point controls accompany the analytic proof; they do not
// establish a finite optimum over all compact convex sets.

const AXES = [0, 1, 2, 3];
// View i keeps coordinate i as anchor. Bit j of its mask reverses the sign
// of non-anchor coordinate j in the normalized second projection row.
const VIEW_SIGN_MASKS = [0, 4, 3, 2];
const SQRT_3 = Math.sqrt(3);
const OLD_WITNESS_SCALE = 2 + SQRT_3;
const DISTANCE_TOLERANCE = 1e-13;
const WEIGHT_TOLERANCE = 1e-14;
const BISECTION_STEPS = 52;
const FEASIBLE_SAMPLES = 1024;
const REJECTED_SAMPLES = 128;
// Bisection bracket for the feasibility endpoint: view 3 is satisfied at the
// lower bound and violated at the upper bound (checked in findEndpoint).
const ENDPOINT_BRACKET_LOW = 1 / 6;
const ENDPOINT_BRACKET_HIGH = 1 / 4;
// Comparison point shared with planar-finite-inward.md.
const REFERENCE_EPSILON = 1 / 6;
const CUBE_VERTICES = Array.from({ length: 16 }, (_, mask) =>
  AXES.map(axis => mask >> axis & 1)
);
const NONZERO_CORNERS = CUBE_VERTICES.slice(1);

function witness(epsilon) {
  // t is the positive root of c*t = 2*epsilon + epsilon*sqrt(t*t+3).
  // The replacement q = (a,Q,-epsilon,-epsilon) uses the doc's notation.
  const c = 1 + 2 * epsilon;
  const t = epsilon * (2 * c + Math.sqrt(3 * c * c + epsilon * epsilon)) /
    (c * c - epsilon * epsilon);
  const radius = Math.sqrt(t * t + 3);
  const a = epsilon * t / radius;
  const Q = 2 * epsilon + 3 * epsilon / radius;
  return { t, replacement: [a, Q, -epsilon, -epsilon] };
}

function viewThreeExcess([a, Q, negativeEpsilon]) {
  // View 3 requires Q + epsilon - a <= 1.
  return Q - a - negativeEpsilon;
}

function findEndpoint() {
  let low = ENDPOINT_BRACKET_LOW;
  let high = ENDPOINT_BRACKET_HIGH;
  const lowExcess = viewThreeExcess(witness(low).replacement);
  const highExcess = viewThreeExcess(witness(high).replacement);
  if (!(lowExcess <= 1 && highExcess > 1)) {
    throw Error(`Endpoint bracket failed: epsilon=[${low}, ${high}], excess=[${lowExcess}, ${highExcess}], required low <= 1 < high`);
  }
  for (let iteration = 0; iteration < BISECTION_STEPS; iteration++) {
    const midpoint = (low + high) / 2;
    const excess = viewThreeExcess(witness(midpoint).replacement);
    if (!Number.isFinite(excess)) {
      throw Error(`Nonfinite bisection excess at epsilon=${midpoint}: excess=${excess}`);
    }
    if (excess <= 1) low = midpoint;
    else high = midpoint;
  }
  return low;
}

function project(point, view) {
  const signedSum = AXES.reduce((sum, axis) =>
    sum + (axis === view ? 0 : (1 - 2 * (VIEW_SIGN_MASKS[view] >> axis & 1)) * point[axis]), 0
  );
  return [point[view], signedSum / SQRT_3];
}

const positivePart = value => Math.max(0, value);
const dot = (left, right) =>
  right.reduce((sum, coordinate, axis) => sum + left[axis] * coordinate, 0);

function assertApprox(label, epsilon, actual, expected, tolerance = DISTANCE_TOLERANCE) {
  if (!(Math.abs(actual - expected) <= tolerance)) {
    throw Error(`${label} at epsilon=${epsilon}: actual=${actual}, expected=${expected}, tolerance=${tolerance}`);
  }
}

// All surviving cube vertices project inside the cube rectangle. Only
// replacement q can create outward error, measured by distance to the
// rectangle. Pure measurement: no feasibility assertions, so it is safe to
// call for tolerances past the endpoint.
function viewDistances(replacement) {
  return AXES.map(view => {
    const projectedCorners = CUBE_VERTICES.map(corner => project(corner, view));
    const [anchor, secondary] = project(replacement, view);
    const lower = Math.min(...projectedCorners.map(point => point[1]));
    const upper = Math.max(...projectedCorners.map(point => point[1]));
    return Math.hypot(
      positivePart(-anchor) + positivePart(anchor - 1),
      positivePart(lower - secondary) + positivePart(secondary - upper)
    );
  });
}

function projectedError(epsilon) {
  return Math.max(...viewDistances(witness(epsilon).replacement));
}

// In the reverse direction only the deleted origin needs a lift.
function assertDeletedOriginLifts(epsilon, replacement) {
  for (const view of AXES) {
    if (view === 0) {
      const [anchor, secondary] = project(replacement, view);
      assertApprox('Approximate deleted-origin lift in view 0', epsilon,
        Math.hypot(anchor, secondary), epsilon);
    } else {
      // Exact equality is intentional: on cube vertices the anchor and
      // signed sum are integers, and 0/sqrt(3) is exactly 0 in floating point.
      const projectedCorners = CUBE_VERTICES.map(corner => project(corner, view));
      const hasOriginLift = projectedCorners.slice(1).some(([x, y]) => x === 0 && y === 0);
      if (!hasOriginLift) {
        throw Error(`Deleted-origin lift missing at epsilon=${epsilon}, view=${view}: projected nonzero corners=${JSON.stringify(projectedCorners.slice(1))}`);
      }
    }
  }
}

function check(epsilon) {
  const { t, replacement } = witness(epsilon);
  // The normal n=(t,1,t,t) supports the hull at the level t.
  // The origin's perpendicular foot p is t*n / ||n||^2.
  const normal = [t, 1, t, t];
  const normalSquared = 1 + 3 * t * t;
  const foot = normal.map(coordinate => t * coordinate / normalSquared);
  const replacementWeight = foot[1] / replacement[1];
  const cornerWeights = [
    foot[0] - replacementWeight * replacement[0],
    foot[2] + replacementWeight * epsilon,
    foot[3] + replacementWeight * epsilon
  ];
  const weightSum = replacementWeight + cornerWeights.reduce((sum, weight) => sum + weight, 0);
  assertApprox('Foot weight sum', epsilon, weightSum, 1);
  const weights = [replacementWeight, ...cornerWeights];
  for (const [index, weight] of weights.entries()) {
    if (!(weight >= -WEIGHT_TOLERANCE)) {
      throw Error(`Negative foot weight at epsilon=${epsilon}: weight[${index}]=${weight}, minimum=${-WEIGHT_TOLERANCE}`);
    }
  }
  // The corner weights are for e_0, e_2, e_3 respectively; directly check
  // that the proposed convex combination reconstructs the foot.
  const corners = [CUBE_VERTICES[1], CUBE_VERTICES[4], CUBE_VERTICES[8]];
  for (const axis of AXES) {
    const reconstructed = replacementWeight * replacement[axis] +
      corners.reduce((sum, corner, index) => sum + cornerWeights[index] * corner[axis], 0);
    assertApprox(`Foot reconstruction on axis ${axis}`, epsilon, reconstructed, foot[axis]);
  }
  for (const point of [...NONZERO_CORNERS, replacement]) {
    const support = dot(normal, point);
    if (!(support >= t - DISTANCE_TOLERANCE)) {
      throw Error(`Supporting plane failed at epsilon=${epsilon}: point=[${point}], support=${support}, minimum=${t - DISTANCE_TOLERANCE}`);
    }
  }

  assertDeletedOriginLifts(epsilon, replacement);
  const distances = viewDistances(replacement);

  const inwardDistance = t / Math.sqrt(normalSquared);
  const oldTilt = OLD_WITNESS_SCALE * epsilon / (1 + 2 * epsilon);
  const oldDistance = oldTilt / Math.sqrt(1 + 3 * oldTilt * oldTilt);
  if (!(inwardDistance > oldDistance)) {
    throw Error(`Tilted witness did not improve at epsilon=${epsilon}: new=${inwardDistance}, old=${oldDistance}`);
  }
  return [Math.max(...distances), inwardDistance, oldDistance];
}

function replay() {
  const endpoint = findEndpoint();
  for (let sample = 1; sample <= FEASIBLE_SAMPLES; sample++) {
    const epsilon = endpoint * sample / FEASIBLE_SAMPLES;
    assertApprox('Feasible projected error', epsilon, check(epsilon)[0], epsilon);
  }
  for (let sample = 1; sample <= REJECTED_SAMPLES; sample++) {
    const epsilon = endpoint + (ENDPOINT_BRACKET_HIGH - endpoint) * sample / REJECTED_SAMPLES;
    // Measure only: the feasibility invariants in check() need not hold here.
    const error = projectedError(epsilon);
    if (!(error > epsilon)) {
      throw Error(`Expected rejected witness at epsilon=${epsilon}: projected error=${error}, required > ${epsilon}`);
    }
  }
  return { endpoint, atOneSixth: check(REFERENCE_EPSILON), atEndpoint: check(endpoint) };
}

// Standalone CLI by design: stdout contains the numeric summary, and an
// invariant failure throws with context and gives a nonzero process exit.
console.log(replay());
