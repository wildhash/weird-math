# Sparse shadows: what combination resolves the ambiguity?

**Model.** An unknown nonempty compact convex set K is contained in the unit cube C. A view along a nonzero vector u reports the entire orthogonal projection onto u-perp. Each observed projected set equals that of C. This extends [the oblique shadow experiment](oblique-shadow.md) to directions with zero coordinates and to arbitrary mixtures of face-on and sparse views. Research priority is not established.

## Exact result: vertices and edges carry the whole test

Let I contain the coordinates where u is nonzero. Reflect axes so that the entries on I are positive. A vertex of C whose bits on I are mixed must belong to K: traveling along the line in either direction immediately leaves C, so the fiber consists of just the vertex.

If |I|≥2, the convex hull of the mixed vertices is precisely the prism with 1≤sum_(i in I) x_i≤|I|−1, after reflection. The sum cuts intersect the affected cube edges at existing vertices; coordinates outside I are untouched. Each omitted vertex has all its bits on I equal. Along the view line, it can move within C to the prism: from bits all zero, add u/sum_(i in I) u_i, and from bits all one, subtract it. Consequently the prism alone has the full projected set. For this view, containing all the mixed vertices is necessary **and** sufficient.

If |I|=1, there are no forced vertices from this view alone. Instead K must intersect every cube edge parallel to that axis. This suffices because it covers every vertex of the projected cube, and the projection is convex.

For any collection of views define F as the union of forced vertices from its support-size-at-least-two views, U as the complementary vertex set, and A as the set of observed face-on axes (support size one). The exact admissible class is:
1. K contains F.
2. K intersects every cube edge parallel to an axis in A.

In particular, if A is empty and F is nonempty, the convex hull of F is the unique smallest compatible set. Angles within a fixed support and sign pattern do not affect the exact class, though they affect stability.

## A cycle can settle what every pair leaves open

The cube is forced exactly when U is empty. To see the reverse implication, for any v in U use the corner cut H_v={x in C : sum_i |x_i−v_i|≥1}. This contains every other vertex, hence F, and hits all edges even when they meet the removed corner.

For a candidate omitted vertex write s_i=1−2v_i. Each view requires that the signs of s_i u_i be all the same on its support; equivalently, s_i s_j=sign(u_i u_j) there. Connect a representative of each support to the other coordinates in it, labeling edges by the required products. A cycle with negative product makes the requirements contradictory. Conversely, if all cycles have positive product, propagate signs from a root in each component: path independence follows from the cycle condition. Each component gives two choices, including isolated coordinates.

In 3D the views (1,1,0), (0,1,1), and (1,0,−1) require respectively s₁s₂=+1, s₂s₃=+1, and s₁s₃=−1. Any pair leaves two opposite corners individually omittable; all three force the entire cube. Contrast with changing the third view to (1,0,1): the entire triple then leaves an opposite pair.

## Exact support bound with any subset of the face-on views

For a nonempty collection, let v_w be any minimizing cube vertex for the linear functional w·x. Use +∞ for a minimum over an empty set. The largest possible value of min_(x in K) w·x is
~~~text
T(w) = min { min_(v in F) w·v,   w·v_w + min_(j in A) |w_j| }.
~~~

The mandatory vertices give the first upper bound. Each required edge must be hit. Among edges parallel to axis j, the least value of the maximum of w·x is w·v_w+|w_j|, attained on the edge at v_w parallel to j; all other choices of fixed coordinates can only increase that maximum. This gives the second bound. The halfspace cut C intersect {w·x≥T(w)} attains it: it contains every forced vertex and intersects every required edge. The minimum is T(w) by continuity on the cube (or by the tight vertex or edge).

Thus the guaranteed core is the set of q in C with w·q≥T(w) for every w. The sharp worst distance at q is max over unit w of (T(w)−w·q)_+. Indeed the nearest point p in a compatible K, if q is outside K, gives a unit direction (p−q)/||p−q|| with min_K w·x−w·q equal to dist(q,K); conversely, for the halfspace-cut witness, Cauchy–Schwarz bounds the distance below by the corresponding positive support gap. With zero observed views, use T(w)=max_C w·x instead, allowing singleton witnesses.

## Closed form when all face-on views are available

With A containing every axis, the guaranteed core is exactly the intersection of C with H_v for v in U. At any query q in C the sharp worst distance is
~~~text
max_(v in U) (1−sum_i |q_i−v_i|)_+ / sqrt(d),
~~~
with maximum zero when U is empty.

For the upper bound take a nearest-point direction w as above. A minimizing corner v_w cannot be forced because w·v_w≤w·q<min_K w·x. The edge bound gives min_K w·x≤w·v_w+min_i|w_i|, the minimum on H_(v_w). So the projection of every displacement z−q with z in H_(v_w) along this unit direction is at least dist(q,K). The corner cut is itself compatible and thus achieves a candidate for the worst case. Its Euclidean distance when q is in the deleted cap is obtained by distributing the positive unit-sum deficit equally across d reflected coordinates. The increment fits: each coordinate's remaining slack is at least the full deficit. This proves the formula.

## Reproduction

Run in this directory: `node sparse-shadow-check.cjs`. The finite oracle compares exact integer projected polygon hulls for all nonempty vertex subsets, then combines them over all 8,192 collections of the 13 unoriented ternary directions in 3D. It checks required vertices (7,752 collections force the cube), 212,992 support extrema across all collections, and 26,624 corner-cut comparisons on collections including every face-on view. Enumeration does not establish the general theorem; the proofs do.

Related background: [Sanyal and Ziegler, *Construction and Analysis of Projected Deformed Products*](https://arxiv.org/abs/0710.2162) treats strict preservation under polytope projections. This note uses the elementary cube fiber geometry, not a claim of novelty for that general concept.

**Next:** study noise for the sparse three-view example and compare its sharp error constant with a two-diagonal design.
