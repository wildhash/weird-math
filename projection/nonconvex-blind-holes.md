# Exact blind holes without convexity

Let P be a known compact enclosure and K a nonempty compact subset of P. No convexity of K is assumed. Orthographic projections describe the occupied image of a set, not its thickness, opacity, or depth. This note asks how far a point can be from K while all the supplied shadows still agree with the enclosure.

## A general fibre formula

For a view L with tolerance e_L and a target y in L(P), define its thickened fibre

    E(L,y) = {x in P : ||L(x)−y|| ≤ e_L}.

Here the norm is the one used for that view. Projection Hausdorff error at most e_L is equivalent to K meeting every E(L,y), since L(K)⊆L(P). The sharp maximum of dist(q,K), for any q in P and any nonempty family of views, is therefore

    R(q) = inf over (L,y)  max over x in E(L,y)  ||x−q||,

using the ambient distance in the inner maximum. Indeed, meeting each fibre bounds the distance by its farthest point. Conversely, removing the open ball of radius R(q) centered at q leaves a compact set meeting each fibre, because every fibre has an attained farthest point of distance at least R(q). This works with infinitely many views and does not require the infimum to be attained.

## Every exact hyperplane shadow of a polytope

Suppose P is a full-dimensional compact convex polytope in dimension d≥2. Supply every hyperplane orthographic projection with zero tolerance. A fibre is now the intersection of P with a line. The exact R(q) is the **second-smallest Euclidean distance from q to a closed facet of P**, counting distinct facets separately. It is the distance to the facet itself, not to its entire supporting hyperplane.

- An open ball of that radius meets at most one facet. Every nondegenerate line section has its two endpoints on distinct facets: the finite upper and lower bounds on the line parameter come from facet inequalities with opposite nonzero coefficients. A singleton section also lies on at least two facets: a point in the relative interior of a single facet either has a tangent line segment about it or a segment into P on one side. So the open ball cannot contain a whole line section.
- For any larger radius, pick two distinct facets that the ball meets. Each has a relative-interior point in the ball, by density. The line through those points meets P in exactly their connecting segment. Beyond either point the inequality for that point's facet is violated, since the other point satisfies that inequality strictly. The open ball is convex and therefore contains the whole segment.

In the unit cube, take the second smallest of the numbers q_i and 1−q_i. Its maximum is 1/2, attained at the center. Thus **a solid cube and a cube with an open inscribed ball removed have exactly the same orthographic shadows from every direction**. Every point on two or more facets is nonetheless forced, including all cube edges in 3D. Lower-dimensional orthographic views add no constraints, because they factor through hyperplane projections. For contrast, in a strictly convex compact body with interior, every boundary point is forced: a line in a supporting hyperplane through that point intersects the body only there. The full boundary still meets every nonempty line section, so a maximal interior hole is governed by distance to the boundary.

## Finite coordinate schedules with Euclidean noise

For P=[0,1]^d, let S range over a nonempty collection of coordinate subsets, with arbitrary nonnegative Euclidean shadow tolerances e_S. Measure ambient error in Euclidean Hausdorff distance. The exact worst error over compatible compact K is

    min over S  sqrt(d−|S| + min(e_S², |S|)).

For the upper bound, project a query point to any S and lift a compatible shadow point within min(e_S, sqrt(|S|)). Every omitted coordinate differs by at most one. For the lower bound, center the removed ball at the origin with radius equal to the displayed minimum. For every target y in the S-cube, move from y toward its all-ones corner by e_S, or stop at that corner if closer. The resulting point has norm at least min(e_S, sqrt(|S|)): if the full step was used, y and the increment are both nonnegative, and otherwise it is the corner. Complete by setting all omitted coordinates to one. The lifted point lies outside the removed ball and within the shadow budget. The exterior has a point at exactly that radius on the cube diagonal.

In 3D with just the three exact face-on views, a corner gap of 1 is invisible. Requiring every oblique view reduces the worst gap to 1/2 but does not remove it. In 8D with five-coordinate views, the exact nonconvex error at zero noise is √3, even using all 56 views. Do not compare this figure with results using max-coordinate distance without changing the metric.

Run `node projection/nonconvex-blind-holes-check.cjs` for 7,000 cube chord controls and 7,000 noisy-fibre witness controls. These are not needed for the analytic proofs. For classical context, see [the Politecnico di Torino visual hull overview](https://cgvg.polito.it/Projects/vhull.html). Its maximal shape consistent with silhouettes differs from the question of the largest possible hole *inside* a known enclosure. No priority claim.
