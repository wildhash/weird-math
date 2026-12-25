# Certifying the 4D cube without an enclosure

Let C=[0,1]^4. The unknown K is any nonempty compact convex set in R⁴, not necessarily contained in C. We observe exact orthogonal projections as sets, not their areas or chord lengths.

**Theorem.** Exactly four planar views are necessary and sufficient to force K=C. Exactly 4r views are necessary and sufficient if the design must still force K=C after any r−1 views are lost (r≥1). In particular, one arbitrary loss requires eight views.

| Prior knowledge | Exact, no losses | Exact, one arbitrary loss |
|---|---:|---:|
| K is contained in C | 2 | 4 |
| No enclosure assumed | 4 | 8 |

The contained counts follow from the eight-corners-per-view bound and the designs in [the planar note](planar-cube.md) and [the redundancy note](planar-redundancy.md).

## What must be seen: a general polytope criterion

For a full-dimensional polytope P and finitely many linear views, exact images verify P among compact convex sets if and only if both tests pass.

1. Each facet normal lies in at least one row space. This gives the corresponding support inequality on K, hence K⊆P. Conversely, intersect the inverse images of all projected polytopes. This intersection contains P and is defined by finitely many pulled-back inequalities. At a relative interior point of a facet whose normal is missing, every nontrivial such inequality is strict: a tight supporting inequality at that point must have the missing normal. A sufficiently short step out through the facet stays in the intersection. Adjoin that point to P and take the hull; all views stay exact.
2. Each vertex has a singleton fiber within P in at least one view. Once K⊆P, that view forces K to contain the vertex. Conversely, if no view singles out v, delete v and take the hull of the other vertices. In any view, each projected extreme point has a vertex representative. If v were the sole representative of an extreme point, the whole fiber would be {v}, since expressing any other point in the fiber as a convex combination uses only representatives of that extreme point. Therefore all views survive the deletion.

## Lower bound and construction

A plane containing no coordinate axis certifies at most eight cube corners: its shadow is a zonotope with up to four segment generators and hence at most eight vertices. A singleton corner fiber must map to a vertex, or a convex combination of representatives of projected vertices would give a second lift. If the plane contains exactly one coordinate axis its shadow is a rectangle (three remaining generators are collinear), so it certifies at most four corners. With two coordinate axes it certifies none, since two coordinates are invisible. Each plane thus contributes at most two units, counting one unit per axis in its row space and one quarter per certified corner. Each of four axes and each of sixteen corners must be covered r times to survive r−1 arbitrary losses, requiring 8r units, or at least 4r planes.

For axis i, take rows e_i and a unit row supported on the other three coordinates. Give the latter row negative signs on the bits set in mask m_i and positive signs elsewhere, where (m_0,m_1,m_2,m_3)=(0,4,3,2) and bit 0 is the low bit. Magnitudes on the non-anchor coordinates may be any positive values before normalizing. The two extrema of this second row independently fix its three input bits and the first row fixes the anchor bit. The corner sets are respectively {0,1,14,15}, {4,6,9,11}, {3,7,8,12}, {2,5,10,13}. These sets partition the corners, and the four axis rows supply all facets. For r-fold coverage use r distinct magnitude-ratio choices for each axis with unchanged signs; the loss of r−1 views cannot remove any full group.

## A sharp false positive for the old four oblique views

Use centered coordinates, so C=[−1/2,1/2]^4. The columns of the old oblique view are a_j=(cos(jπ/4),sin(jπ/4))/√2. The point q=(1/2+1/√2,0,0,0) projects to the same point as (1/2,1/2,0,−1/2) because a_1−a_3=√2 a_0. In any sign-reflected view with column signs s_j, multiply the lift's j-th coordinate by s_0 s_j. It stays in the cube and keeps the same image as q in that view. The hull of C and q has the cube's exact shadows in all sixteen reflected views.

The extension of 1/√2 past the positive x_0 facet is sharp for the old four masks 0,3,5,6: in each mask test the horizontal projected support inequality, oriented by s_0 and rescaled, giving
x_0 + (s_0 s_1 x_1 − s_0 s_3 x_3)/√2 ≤ 1/2+1/√2.
Both signed cross coefficients average to zero across the four masks. Thus no common lift can exceed 1/2+1/√2 along x_0, and q attains it.

## Checks and scope

Independently enumerated integer projected corner fibers for the four plane construction, all 635 maximal-loss patterns for r=1,2,3,4, and the explicit outside lift under all sixteen sign masks. These are checks on the construction, not a substitute for the proof. This is an exact verification result; noisy optimality and literature priority are not claimed. For related tomography using different measurements, see [Gardner and Gritzmann on X-ray verification](https://doi.org/10.1112/jlms/50.2.375).
