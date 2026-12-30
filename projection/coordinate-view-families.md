# Exact cube error from an arbitrary family of coordinate shadows

Let K be a nonempty compact convex subset of C=[0,1]^d. For a prescribed nonempty family of coordinate sets S, its shadow on every S is the full coordinate cube. Neither equal view dimension nor all possible views are required.

For each S put m_S equal to the vector that is 1 precisely on the omitted coordinates. Define M=conv{m_S}, P=M+[0,∞)^d and a(q)_j=min(q_j,1−q_j) for q∈C. Then the **maximum** missing distance at q over all compatible K is

    dist(a(q), P) = min_{λ≥0, ∑λ=1} ||(∑_S λ_S m_S − a(q))_+||₂.

Thus q is forced exactly when a distribution over views can make every omission probability at most its coordinate's distance to the nearest face. The global worst error is dist(0,M). No oblique, noisy, or enclosure-free conclusion follows from this theorem.

## Why the formula is exact

Reflect a cube corner v to the origin and in those coordinates take U_v=P∩C. It is compatible: in each view S, append ones to any visible tuple on its omitted coordinates to get a point above m_S. Every m_S belongs to U_v.

For an arbitrary compatible K with q outside, let w be the unit direction from q to its nearest point in K. Its minimum support score over K is w·q+dist(q,K). Reflect the corner minimizing w·x on C to zero, making w's transformed components nonnegative. In those coordinates any view S supplies a point of K with visible coordinates zero, whose score is at most w·m_S (up to the constant introduced by reflection). Hence the minimum score on K is at most min_S w·m_S, which is exactly the minimum on U_v. Subtracting the score at q and using ||w||₂=1 gives dist(q,K)≤dist(q,U_v). If q already belongs to K the inequality is automatic.

In reflected coordinates the distance to U_v is nonincreasing in the query coordinate vector: when increasing a query coordinate, a closest candidate in U_v can itself be raised to the new query there if this reduces the gap. This uses upward closure within C. The nearest-corner reflection gives the smallest possible query vector a(q) and therefore the largest distance. Clipping any candidate in P to 1 preserves its domination of a point in M and never increases distance from a(q). Thus the nearest-corner copy U_v attains dist(a(q),P). At fixed b∈M the closest point in b+[0,∞)^d clips coordinatewise toward a(q), proving the positive-part formula. The maximum over q occurs when a(q)=0, and the nearest point of P to zero can be taken in M.

When all k-coordinate views are used, M is the hypersimplex of 0–1 masks with d−k ones. This recovers [the uniform family](coordinate-shadow-core.md) by writing P∩C as the slice of C where the coordinate sum is at least d−k.

## Four dimensions: classify all coordinate-plane families

A view retaining two of four axes is an edge of K₄. There are 63 nonempty families of distinct edges. The table reports the worst missing distance at the center (not the worst over q).

| Family | Count | Center gap |
|---|---:|---:|
| Includes two disjoint edges | 37 | 0 |
| Three-edge star | 4 | √3/6 |
| Triangle or two intersecting edges | 16 | 1/2 |
| Single edge | 6 | √2/2 |

A disjoint pair with equal weights gives all omission probabilities 1/2. Otherwise all chosen edges intersect pairwise, so there is a common vertex or they form a triangle: given two intersecting edges, any edge excluding their intersection must join their other endpoints; adding another edge would miss one of those three. For a three-edge star, the leaf omission probabilities sum to two, giving an aggregate excess at least 1/2 over the three leaf targets and norm at least √3/6; equal weights attain it. With a pair of intersecting edges or a triangle, one coordinate is never visible, giving a 1/2 residual there; equal weights avoid other excesses. A single edge has two 1/2 residuals.

In particular, three views can give three different center gaps: {12,23,34} gives 0; {12,13,14} gives √3/6; {12,13,23} gives 1/2. For every such family, all omission masks sum to two and a(q) sums to at most two, with equality only at the center. Thus the forced set is either the singleton center or empty.

**Dropout:** The center survives any r−1 missing views iff the chosen edges contain at least r complete disjoint pairs. Indeed, each edge is in exactly one of the three complementary pair types. Deleting one edge can destroy at most one complete pair; conversely, one deletion in each complete pair destroys all of them. In particular four distinct coordinate views are necessary and sufficient to force the center after one arbitrary loss (choose two complementary pairs). Six are necessary and sufficient for two losses. No distinct coordinate-plane design tolerates three losses while still forcing the center.

## Replay

Run `node projection/coordinate-view-families-check.cjs`. It certifies the optimal center distance for all 63 families using an integer-scaled candidate and its supporting direction. It also checks 813 allowed-loss cases against the complementary-pair criterion. The general proof is independent of the enumeration. No novelty claim.
