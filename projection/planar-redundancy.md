# Four planar views make the 4D cube certificate more stable

Use the [equiangular 4D map](planar-conditioning.md) with columns (cos(iπ/4),sin(iπ/4))/√2. Negate columns according to the decimal masks 0, 3, 5, and 6 (the low bit refers to i=0). Let K be nonempty compact convex inside the unit cube C, and let ε bound the Euclidean Hausdorff error of each projected set. Then
~~~text
d_H(C,K) ≤ Lε,   L = √(2+√2) ≈ 1.847759.
~~~
This is the exact worst possible gap for every 0≤ε≤1/(2L)≈0.270598; for example, a quarter-edge shadow error can hide 0.461940 edge lengths. In comparison, the best two-plane linear coefficient is 2.613126 (a small-error limit). Each corner is certified twice, so removing any one view still certifies exact shadows. With one removed the sharp small-error coefficient goes back to 2.613126.

## Disjoint extreme pairs

A view certifies the base prefixes 0,1,3,7 and their complements, translated by the view mask. At a certified corner the signed inward columns occupy a 135° wedge in 45° steps. Its two extreme rays use the columns immediately on either side of that sign sector, with two-column masks 9,3,6,12 respectively for the four base prefixes. For corner representatives 0–7, views 0 and 5 give exactly one certification each and list extreme pairs [9,3,12,6,3,9,6,12]. Views 3 and 6 also give one certification each, with the complementary extreme pair mask at each corner. Antipodes have the same pairs.

Take a farthest cube corner, reflect it to zero, and let w≥0 be the inward unit normal along its closest displacement to K. Then w·x≥D=d_H(C,K) on K. In either certifying view there is a lift of some y with ||y||≤ε. For that fixed y, maximize w·x over nonnegative lifts Ax=y; this bounded polytope has an optimizer with at most two active coordinates as in the conditioning note. Pairs other than the two extreme rays have angle ≤90°, so w·x≤√2 ε on those pairs. The extreme pair E has least singular value sin(π/8), so the other possibility is w·x≤||w_E|| ε/sin(π/8). The two certifying views have disjoint E, so one has ||w_E||≤1/√2. Since 1/[√2 sin(π/8)]=L≥√2, this proves the bound.

## Exact equality through half-edge object gaps

At one reflected corner take the cut Σx_i≥2D for 0<D≤1/2. Its gap is D, attained at the origin with closest point (D/2,D/2,D/2,D/2), and no other original corner is removed. Noncertifying views remain exact by the corner-fiber argument. In a certifying view the wedge bisector has inner product ≥cos(3π/8)/√2 with each signed column. Thus every projected feasible point is at least D/L from the projected origin. The lift using value D on each extreme coordinate and zero elsewhere attains this distance; since the other cube vertices all remain, it is the entire shadow error. Set D=Lε.

This same cut applies to **any** family of sign reflections of the fixed equiangular base, so no such family improves L. Conversely, a certifying family of at most three reflections must leave some corner singly certified (each view contributes eight singleton corners). A thin cut there, with positive unit normal approaching the weakest pair vector, realizes the sharp two-plane coefficient asymptotically, exactly as in the prior conditioning proof. The three-view and dropout conclusions follow. These optimality claims are for sign reflections of this fixed map, not arbitrary redundant planar designs.

## A local optimization for general redundant designs

For any exact-certifying collection of linear projections with orthonormal rows, reflect each corner v inward. For a view P certifying v, define
~~~text
M_(P,v)(w) = max { w·x : x≥0, ||Px||≤1 }.
~~~
The reflecting signs are absorbed into P. This is finite because the signed inward columns have a strictly positive separating functional. The sharp linear coefficient for that design is
~~~text
max_(v) max_(w≥0, ||w||=1) min_(P certifying v) M_(P,v)(w).
~~~
For the upper bound, take the nearest-point normal w at a farthest corner and lift within ε in every certifying view. For the converse take a strictly positive unit w and a sufficiently thin corner cut w·x≥D. Noncertifying views are unchanged. In each certifying view, scaling an optimizer in M to meet w·x=D gives the projected origin distance D/M: the support bound supplies the matching lower inequality; sufficiently small D ensures the scaled optimizer fits in the cube. All other projected vertices keep their original lifts. Taking small D and approximating any nonnegative w by positive normals proves sharpness; continuity follows from compact feasible lift sets. The optima may be attained with at most two nonzero lift coordinates by holding the image fixed. The formula is not an optimization over the designs themselves.

Run `node planar-redundancy-check.cjs`. It measures distances to actual polygon hulls for 1,024 balanced equality cuts, 1,000 seeded random cuts, and all four one-view dropouts. The finite-error identity and linear bounds are proved above; the checker is numerical corroboration.
