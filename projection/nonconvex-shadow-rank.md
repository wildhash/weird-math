# Shadow rank, forced skeletons, and invisible central balls

Let B be a known d-dimensional box, with side lengths 0<a₁≤⋯≤a_d, and let K be any nonempty compact subset. Its exact orthographic projection must agree with B on **every k-dimensional linear subspace**, where 1≤k<d. Use Euclidean ambient distance. A view is equivalently a rank-k linear map L: its fibres are unchanged, up to relabeling targets, when the map is replaced by projection onto its row space. The condition is that K meet every nonempty fibre P=B∩{Lx=y}.

**Central radius.** At the box centre c, the sharp maximum of dist(c,K) is

    R_k = (1/2) sqrt(a₁²+⋯+a_(d−k)²).

In the unit cube this is √(d−k)/2. A central cavity of exactly that radius is invisible in all rank-k shadows, while no larger central ball can be empty.

**Forced points.** The points in every compatible K are precisely the (k−1)-skeleton, the union of box faces of dimension at most k−1. The k-skeleton itself reproduces every rank-k shadow, whereas the (k−1)-skeleton alone cannot: its projection onto any rank-k space has no k-dimensional interior.

## An exact central bound

A vertex of any fibre has at most k free coordinates (strictly between their two box bounds). Otherwise a nonzero vector in the kernel of L supported on the free coordinates would give a small segment in the fibre with that vertex in its interior. Hence each fibre meets the k-skeleton. Every fibre vertex differs from the centre by at least the corresponding half-length in at least d−k coordinates, so removing the open central ball of radius R_k keeps at least one point of every fibre. For sharpness use the view retaining the k longest axes and its fibre through the centre. Its remaining d−k coordinates vary over the full intervals, so the farthest distance in that fibre is exactly R_k.

## Which points are forced?

If q has f≤k−1 free coordinates, choose a view that measures those f coordinates and a single signed sum of the remaining coordinates. For each bound coordinate choose its sign so the sum is maximal exactly at q's bounds. Add independent measurements if necessary to reach rank k. The fibre through q is the singleton {q}.

For the converse, let q lie outside the (k−1)-skeleton. Choose a sufficiently small open ball about q so that it avoids the k-skeleton entirely if q has more than k free coordinates, or meets just the relative interior of the unique k-face F containing q if it has exactly k. In the first case no whole fibre fits in the ball, since each has a vertex in the k-skeleton. In the second case, if the restriction of L to the free coordinates of F has a kernel, no point in the relative interior of F can be a fibre vertex. If that restriction is invertible, there can be at most one point of the fibre in F. A fibre wholly inside the ball would then have just one vertex and be a singleton in the relative interior of F. But one can move inward on a bound coordinate and correct the free coordinates with the inverse restriction to keep Lx fixed. For a sufficiently small step the point stays in the box, contradicting a singleton. Thus removing the ball preserves all shadows, so q is not forced.

The same proof gives a lower bound at all points: the open ball with radius equal to the second-smallest distance to a closed k-face meets at most one k-face, hence cannot contain an entire fibre. At k=d−1, this becomes an equality by the [two-facet chord theorem](nonconvex-blind-holes.md). For k<d−1 this note does not claim the analogous off-centre upper bound.

## Reproduce the controls

Run `node projection/nonconvex-shadow-rank-check.cjs`. It enumerates 6,626 vertices across 576 exact integer/rational fibres in dimensions 2–6, checks their distance from centre, and checks the central axis-fibre upper witness at 106 vertices. The proofs are analytic. For general cube-projection terminology see [Galashin, Postnikov and Williams, *Higher Secondary Polytopes and Regular Plabic Graphs*](https://www.math.ucla.edu/~galashin/papers/HSP.pdf). No research-priority claim.
