# Exact and approximate oblique cube shadows

**Scope:** a follow-up to [coordinate shadows](coordinate-shadow-core.md). The unknown is a nonempty compact convex set K inside the unit cube C in dimension d≥2. A full shadow means equality of projected sets, not equality of projected areas. Priority and independent peer review are open.

## Exact data: one view is a slab, two can be the cube

Let the viewing direction u have no zero coordinates. Reflect axes so that u is positive. At any mixed-bit vertex, one coordinate stops forward motion and another stops backward motion along u. Its line intersects C only at that vertex, so a full shadow forces that vertex into K. The only exceptions are the origin and the all-ones vertex.

The convex hull of the forced vertices is S={x in C: 1≤sum(x)≤d−1}. Cutting the cube at each plane introduces no new vertices: all cut edges have their endpoints on opposite sides or on the cutting plane, and their intersection with the plane is already a cube vertex. In d=2 the slab is a segment. The origin's fiber enters S at u/sum(u), and the all-ones fiber enters at 1−u/sum(u). Thus S projects onto all projected cube vertices and hence onto the full shadow. It is not just a guaranteed intersection: it is itself compatible, and a set K in C has the full shadow if and only if it contains S.

Two directions give identical compatibility conditions when their sign patterns agree up to simultaneous reversal. Otherwise their exceptional corner pairs are disjoint, and the two full shadows force every vertex, hence K=C. In d=3, (1,1,1) and (1,2,3) are redundant, while (1,1,1) and (1,1,−1) force the whole cube. One diagonal alone forces the six-vertex slab of volume 2/3, compared with the octahedron of volume 1/6 from all three coordinate views. The slab itself meets those coordinate views in d≥3: for fixed coordinates of sum s, [s,s+1] meets [1,d−1].

## Noisy data: angles matter, with a sharp constant

Write ε for the larger of the two Hausdorff distances between the actual and full shadows. Given a vertex v and a unit view vector u, reflect into v's inward orthant. The reflected direction a may have positive and negative parts, with norms α₊ and α₋. If both are nonzero, for an inward displacement z≥0 we have |a·z|≤max(α₊,α₋)||z||, by applying Cauchy–Schwarz to each sign part. Since α₊²+α₋²=1, the projected displacement is at least min(α₊,α₋)||z||. A point of the actual shadow within ε of the projected vertex therefore certifies a point of K within ε/min(α₊,α₋) of v. A convex distance function on C is bounded by its maximum on the vertices, so the vertex certificates bound d_H(C,K).

Take the views u+=(1,…,1,1) and u−=(1,…,1,−1). In every dimension d≥2 each vertex has a mixed sign view, with min(α₊,α₋)≥1/√d, yielding d_H(C,K)≤√d ε.

**Exact sharpness witness.** Fix 0<t≤1 and take K={x in C: sum of the first d−1 coordinates ≥t}. Only v=(0,…,0,0) and w=(0,…,0,1) are missing. Their distances are t/√(d−1); each has an inward displacement with first d−1 coordinates t/(d−1) and last coordinate zero. Orthogonal projection of this displacement has norm t/√(d(d−1)) in either view. Other cube vertices already belong to K. By convexity the projected errors are at most that value, and the just-proved upper bound on d_H forces equality. Thus no smaller constant works.

**Same optimal constant with exact coordinate views.** Replace the constraint by sum of the first d−1 coordinates plus t x_d ≥ t. This time only the origin is missing and any coordinate can be set to one to complete an axial fiber. The origin's distance is t/√(d−1+t²), by moving along the constraint normal. The same displacement as in the previous witness bounds both shadow errors above by t/√(d(d−1)). Hence the ratio is at least √[d(d−1)/(d−1+t²)], tending to √d as t decreases to zero. The √d bound remains optimal even with the extra exact data.

**Negative control.** In 3D, for directions (1,δ,δ) and (1,δ,−δ) with δ>0, the corner cut x+y+z≥1 has all three coordinate shadows and still misses the origin by 1/√3. Moving each cube point to x=1 moves its shadow by at most √2δ/√(1+2δ²) in either view. Exact determination holds for every δ>0, but there is no uniform noise bound from the two sign patterns alone.

## Reproduction and relation to prior work

~~~sh
cd projection
node oblique-shadow-check.cjs
~~~

The check computes exact integer projected convex hulls of all 255 nonempty vertex subsets in 216 directions and compares all 23,220 direction pairs. The integer planar image used has the same kernel as the orthogonal projection. The last checks are arithmetic controls for the sharpness formulas, not additional simulated shadow measurements. The fiber and stability proofs cover general compact convex K.

See [Gardner, *Geometric Tomography*, chapter 3](https://www.cambridge.org/core/books/abs/geometric-tomography/projections-and-projection-functions/055111096271088F56A34F9FC7A5A47A) for geometric projections and projection functions, and [Biedl, Hasan and López-Ortiz](https://www.sciencedirect.com/science/article/pii/S0925772111000277) for related work on which features of convex polyhedra appear on silhouettes. Neither citation establishes priority for this note's specific results.

**Next experiment:** If some viewing coordinates vanish, classify when collections of such incomplete views force the cube, and whether the same cone bound gives the optimal noise constant for other choices of signed diagonals.
