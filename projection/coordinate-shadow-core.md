# What full coordinate shadows force

**Status:** theorem in a specified geometric model; research priority and independent review pending. This is not a claim that all mathematics is a projection.

Take an unknown nonempty compact convex set K inside the unit cube [0,1]^d. Every shadow that keeps exactly k coordinate axes, for 1 ≤ k < d, is the entire k-dimensional unit cube. Can we identify any points that must be present? How far can a shadow's apparent point be from the object?

Put r = d−k. For a query q in the cube, let a_i = min(q_i, 1−q_i), the distances to its nearest corner along the coordinate axes. Then:

1. **Guaranteed core.** The intersection of all compatible K is exactly
   ~~~text
   sum_i |q_i−1/2| ≤ k−d/2.
   ~~~
   Below half the dimensions, even the center is not guaranteed. At exactly half, only the center is guaranteed. Above half, the core is a centered L1 ball. In 3D, three full square face-on shadows force the octahedron with vertices at the cube's six face centers, not the whole cube. No *single* compatible K is claimed to equal that core.
2. **Sharp pointwise error.** If sum(a_i) ≥ r then the maximum possible distance from q to K is zero. Otherwise choose λ > 0 with sum_i min(1,a_i+λ)=r. The maximum is
   ~~~text
   sqrt(sum_i min(1−a_i, λ)^2).
   ~~~
   This maximum is attained by removing the open corner cap at any nearest corner v, i.e. keeping the set sum_i |x_i−v_i| ≥ r.
3. **Sharp global error.** Over all q in the cube and all compatible K, the maximum distance is r/√d; take q at a vertex and use its corner cut. For k=d−1 the pointwise answer simplifies to max(0, 1−sum(a_i))/√d.

## Proof

For each cube vertex v write H_v for the part of the cube with sum_i |x_i−v_i| ≥ r. It is compact and convex because each absolute value is affine on the cube for vertex v. Any k visible coordinates can be prescribed: set all r hidden coordinates opposite to v. Thus every H_v is compatible.

For the upper bound, suppose q is outside some compatible K, and take its nearest point p in K. Write w=p−q. Convexity gives w·x ≥ w·p for every x in K: differentiate the squared distance from q along the segment from p to x. Choose v to minimize w·x on the whole cube (either endpoint when a coefficient is zero). In the reflected coordinates y_i=|x_i−v_i|, this objective becomes a constant plus sum_i |w_i|y_i.

Fix to zero (in reflected coordinates) the k coordinates with largest |w_i|. Full shadows guarantee a point of K with just those fixed coordinates. Its objective is at most the constant plus the sum of the r smallest |w_i|. That same value is the *minimum* of w·x on H_v: the least expensive way to put total mass at least r into coordinates capped at one is to fill the r cheapest coordinates. It follows that every z in H_v satisfies
   ~~~text
   w·(z−q) ≥ w·(p−q) = ||w||².
   ~~~
Cauchy–Schwarz gives dist(q,H_v) ≥ dist(q,K). Together with feasibility of every H_v, this proves that the maximum over K equals the maximum over corner cuts. If q belongs to K, the upper bound is trivial.

For a fixed corner, reflect q into a vector b in [0,1]^d. The feasible region becomes U={y in [0,1]^d : sum(y) ≥ r}. It is upward closed in the cube. Its distance from b decreases when any b_i increases: given b'≥b, replace any candidate y by the coordinatewise maximum of y and b'; this is feasible and no farther from b' than y was from b. The nearest corner simultaneously minimizes each b_i, so it maximizes the distance.

If sum(a)<r, the closest point in U has sum exactly r (otherwise move toward a until equality). For t_i=min(1,a_i+λ), the displayed equation ensures t is feasible with sum r. For every feasible y of sum r, (t−a)·(y−t) ≥ 0: subtract λ times sum(y−t)=0; unsaturated coordinates contribute zero, and each saturated coordinate contributes a product of two nonpositive factors. Expanding the squared distance proves t is the unique nearest point. This is the standard capped-simplex projection step. The zero-distance condition is sum(a) ≥ r, giving the stated core. Monotonicity makes a=0 the globally worst query, where the nearest point has each coordinate r/d. For r=1, a_i≤1/2 and λ≤1/d, so no coordinate needs clipping.

## Negative control: drop convexity

No point is then forced. For any q, remove its open ball of radius 1/4 from the cube. The remainder is closed, and every k-coordinate fiber still contains a point with one hidden coordinate at an endpoint at least 1/2 away from q. It has all the same shadows but excludes q. The octahedron in the 3D example is a consequence of the convexity assumption, not a measurement by itself.

## Reproduction and scope

Run: `node shadow-core-check.cjs`. The checker enumerates every eligible vertex-generated hull in dimensions 2–4; over ternary direction vectors it checks the support bound and sharpness with integer arithmetic. A separate exact rational oracle enumerates the faces of each corner slice on a quarter-grid and tests the distance formula, including cases where some coordinates hit the cap. These checks are finite; the proof supplies the all-dimensional result. No claim of general reconstruction follows.

- [Laurentini, *How Many 2D Silhouettes Does It Take to Reconstruct a 3D Object?*](https://doi.org/10.1006/cviu.1996.0508) gives broader context on silhouettes and reconstruction.
- [Wang and Lu, *Projection onto the capped simplex*](https://arxiv.org/abs/1503.01002) is prior work for the distance subproblem, not a priority claim for the coordinate-shadow theorem.

**Next experiment:** add a single genuinely oblique full shadow to the 3D model. Identify which corner-cut witnesses it rules out, and whether the forced core grows in ways that cannot be described by just the previous coordinate inequalities.
