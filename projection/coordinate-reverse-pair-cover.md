# Pair coverage is exactly the high-noise reverse-norm condition

Let a nonempty compact convex K lie in the known unit d-cube. Each supplied view retains k coordinates (2≤k<d); its Hausdorff error is at most ε in ℓ_p, with 1≤p<∞. Measure ambient error in ℓ∞. Define

    T = (d−k)/(d−k+2−2^(1−1/p)).

For **T≤ε<1**, a schedule matches the complete family's sharp worst whole-cube error ε **if and only if every coordinate pair appears together in a supplied view**. To preserve the bound after any t losses, each pair must appear in at least t+1 views. The threshold is sharp for a guarantee based on pair coverage alone; a particular design may match the full family earlier. At ε=1 the necessity disappears.

## Sharp sufficiency

More generally suppose each j-subset is included in some view, with 1≤j≤k. Put r=d−k and a=1−1/p. Then the worst error is at most

    max(ε, (r+ε j^a)/(r+j)).

Use the [coordinate-noise support formula](coordinate-noise-threshold.md) with the dual normal w at a reflected cube corner, so w is nonnegative with sum one; sort its entries in decreasing order. For a view S the support allowance is at most B(S)=1−Σ_{i∈S}w_i+ε||w_S||_q, where q is conjugate to p. This bound is valid for 0≤ε≤1. Replacing a visible weight by a larger weight cannot increase B: the increase of the norm is at most the weight increment, by the triangle inequality. Some view contains the top j weights. Its allowance is thus no larger than B for the fictitious k-view consisting of the top j plus the smallest k−j weights.

This last allowance is convex in w on the sorted simplex, whose vertices are uniform on a prefix of length h. For h≤j the allowance is ε h^(a−1)≤ε. For j≤h≤r+j it equals 1−(j−ε j^a)/h and is largest at h=r+j. For h≥r+j, write h=r+m: the allowance is (r+ε m^a)/(r+m), decreasing in m≥j. Indeed its derivative has numerator −r(1−ε a m^(a−1))−ε(1−a)m^a≤0. This gives the bound, which extends to the whole cube by convexity of distance.

The bound is sharp over all schedules with j-subset coverage: take a core H of size r+j, and supply each view consisting of any j-subset of H together with all k−j coordinates outside H. Every j-subset is covered. A uniform normal on H gives allowance (r+ε j^a)/(r+j) in every view and the corresponding corner cut attains that distance. The constraint on H is Σ_{i∈H}x_i ≥ r+ε j^a; every view can lift a projected point by saturating omitted coordinates and raising visible H-coordinates by ε/j^(1/p), clipped at one. A single-coordinate cut x_i≥ε attains the other term for every schedule. For j=2 the bound equals ε precisely at and above T, so the complete family has exact error ε there as well.

## Necessity, and exact budgets for five-coordinate views in 8D

If a pair ij is absent, the cut x_i+x_j≥1+ε clips at most one visible coordinate in every observed view, by at most ε. Its ℓ∞ gap (1+ε)/2 is strictly above ε for ε<1. This proves necessity in the stated interval.

For d=8, k=5 and p=2, **T=3/(5−√2)≈0.836637**. At these tolerances the exact minima are **four views** without loss, and **seven** if any one view may disappear. In a view a coordinate can appear with only four of its seven partners. Each coordinate therefore needs at least two appearances for pair coverage and at least four for double coverage, which give at least ⌈16/5⌉=4 or ⌈32/5⌉=7 distinct views. Equality is witnessed by the retained complements of these omitted triples:

- Four views: 123, 124, 345, 678.
- Seven views: 267, 138, 135, 345, 678, 124, 458.

Run `node projection/coordinate-reverse-pair-cover-check.cjs` to check exact pair incidences, all seven one-loss survivors and 617,760 numerical evaluations at the sharper threshold or above, plus 20 controls for the sharp core construction. These are worst whole-cube bounds, not reconstruction. Pair covering designs are classical; see the [La Jolla Covering Repository](https://ljcr.dmgordon.org/cover.html). No priority claim.
