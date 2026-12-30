# Noisy shadows of the unit ball: a sharp finite-view curve

Let K be a nonempty compact subset of the known Euclidean unit ball in dimension d≥2; K need not be convex. Each measured orthographic shadow may differ from the shadow of the ball by at most ε≥0 in Euclidean Hausdorff distance. Measure ambient error in Euclidean distance.

Set φ=acos(1−min(ε,2)). With **m hyperplane views**, the smallest possible worst whole-ball error over all m-view designs is

    W_m(ε) = sqrt(max(1, 2−2 cos(min(π, φ+π/(2m))))).

With all views, the pointwise sharp error at a query of norm r is

    W_all(r, ε) = sqrt((1−r)² + 2r min(ε,2)).

The worst over the ball is max(1, sqrt(2 min(ε,2))). It lies at the centre below ε=1/2, at the boundary above ε=1/2, and at both at equality. The all-view formulas hold for **any fixed projection rank** from 1 to d−1; the finite m formula above is for hyperplane projections only.

Consequently, matching the all-view worst error requires exactly

    ceil(π / (2(π/3−acos(1−ε))))       for 0≤ε<1/2.

At ε=0, .1, .25, .4, .49 and .499 this is 2, 3, 5, 14, 136 and 1,360 views. For 1/2≤ε<2, **no finite number** matches the all-view bound exactly, although W_m converges to it. At ε≥2 one view suffices, because all shadows permit the full diameter. The view count diverges as π√3/[4(1/2−ε)] as ε increases to 1/2 from below; this follows by differentiating acos(1−ε) at 1/2.

## Exact radius for a fixed projected subspace

Split q into retained and omitted components A and B, with lengths a,b and r²=a²+b². For r>0 set θ=acos(a/r), the angle from q to the retained subspace. For a fixed retained point z in the unit projected ball, the farthest point in its exact fibre is a spherical endpoint with omitted component opposite B (choose any omitted unit direction if B=0). Its squared distance from q is

    1+r² − 2 z·A + 2b sqrt(1−||z||²).

The [general fibre formula](nonconvex-blind-holes.md) tells us to maximize this over z within ε of a projected target y, then minimize over y in the projected unit ball.

- For 0≤ε≤1, put c=1−ε≥0. For every y the point z=cy is admissible; there z·A≤ca and ||z||≤c. This gives the lower bound 1+r²−2ca+2b sqrt(1−c²) on every thickened fibre's farthest squared distance. For the reverse inequality take y a unit vector aligned with A (any retained unit vector if a=0). Every admissible z has z·y≥c and ||z||≥c. Hence this lower bound is attained, with z=cy.
- For 1≤ε≤2, put t=ε−1≥0. Every thickened fibre contains all retained z with ||z||≤t, since ||y||≤1. In particular choose z against A of length s=min(t,a/r) (zero if a=0). Conversely choose y unit and aligned with A. Any admissible z has x=z·y≥−t. Replacing its components transverse to y by zero cannot decrease the objective for fixed x. The function −2ax+2b sqrt(1−x²) on [−t,1] is maximized at x=−min(t,a/r), including the cases a=0 or b=0 by direct evaluation. This matches the lower bound; the chosen z is within t of zero and therefore admissible. If a/r≤t, the farthest point from q in the full ball, at −q/r, is already in every thickened fibre.
- At ε≥2 all thickened fibres are the full ball. At r=0 every thickened fibre contains a sphere point, so the sharp radius is one regardless of ε.

Combining these cases, the sharp fixed-view squared radius is 1+r²−2r cos(min(π, θ+φ)). It is nondecreasing in θ. With all directions at any proper fixed rank, we can make θ=0 by retaining the query direction. At any query the bound is attained by removing the open ball of the computed radius from the known enclosure. Maximizing in r reduces to r=0 or 1 by convexity, yielding the stated all-view worst gap.

## Optimal placement of m hyperplane views

For a given unit query direction take the smallest angle θ to the retained hyperplanes. The worst such angle is at least π/(2m): the spherical zones of total width 2mθ around the hyperplanes must cover the sphere, and [Jiang–Polyanskii’s spherical zone theorem](https://arxiv.org/abs/1703.10550) gives total width at least π. To attain equality, place the normals in a common two-plane, equally spaced modulo π. In that plane the perpendicular lines are equally spaced, so the worst acute distance to one of them is π/(2m). Off that plane, the planar component of a normalized vector has length at most one, reducing the absolute dot product with the nearest normal and thus not increasing the angle to its hyperplane.

Using the fixed-view radius and again maximizing in r at an endpoint gives W_m. In particular, for ε<1/2 the requirement W_m=1 is exactly φ+π/(2m)≤π/3. For 1/2≤ε<2, the boundary radius already realizes the all-view maximum, and any positive worst angle makes it strictly larger (even if the finite curve clips at 2). The finite optimum reaches diameter 2 once ε≥1+cos(π/(2m)).

Run `node projection/nonconvex-ball-noise-check.cjs` for 3,366 independent numerical fixed-view fibre searches, 22,540 finite zone samples, and sample view counts. The continuous bounds follow from the proof and the cited zone theorem, not from sampling. No priority claim.
