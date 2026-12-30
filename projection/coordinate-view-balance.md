# How many coordinate views match the complete family?

Let K be a nonempty compact convex subset of the known unit d-cube. A nonempty selected family F of k-coordinate views each has Hausdorff error at most ε in retained ℓ_p. Measure whole-cube Hausdorff error in ambient ℓ_s with 1<s≤p≤∞. Before saturation, 0≤ε<k^(1/p), the family matches the [complete-family bound](coordinate-whole-gap.md) **if and only if** it admits probabilities with every coordinate retained with marginal k/d. If it does not, its worst error is strictly larger at each such ε. At and beyond saturation, a corner singleton attains the diameter for any family.

## Balance is sufficient

Let q be dual to s. At a query outside K, reflect a minimizing corner of a unit dual separating normal to zero, making w nonnegative. The probabilities average the retained ℓ_q mass to k/d (use first powers if q=1), so some available view retains at least k/d of that mass. Write A and B for the retained and omitted ℓ_q norms in that view and r=d−k. Its origin lift has score at most δA+r^(1/s)B, where δ=ε k^(1/s−1/p), as in the complete-family proof. Here B/A≤(r/k)^(1/q). The same monotonicity of (δ+r^(1/s)t)/(1+t^q)^(1/q) gives the complete-family bound. For r=0 the result is immediate. The uniform diagonal-cut witness for all views is still admissible for fewer views, so the bound is sharp.

## Balance is necessary

If (k/d)·1 is not in the convex hull of the selected retained masks, strict separation and subtraction of the mean give a tangent direction v with ∑vᵢ=0 and ∑_{i∈S}vᵢ<0 for all selected S. Perturb the uniform unit dual normal w(0)=d^(−1/q)·1 to w(t)=(w(0)+tv)/||w(0)+tv||_q. Its first-order direction at zero is v, since the norm's derivative there depends only on the sum of increments. This holds also for q=1 with positive coordinates.

For small positive t the weights stay positive. The maximizing visible budget for a shadow is unclipped: at uniform weights it has each coordinate ε/k^(1/p)<1, and for 1<p<∞ it varies continuously with positive weights via Hölder equality. For p=∞ it is the constant ε on every retained coordinate; ε=0 is immediate. The allowance is b_S(w)=∑_{i∉S}wᵢ+ε||w_S||_{p*}, with p* dual to p. Its derivative at t=0 is

    (ε/k^(1/p)−1) ∑_{i∈S} vᵢ > 0.

All selected allowances start at the same complete-family threshold, so their finite minimum strictly increases for small positive t. The cut w(t)·x≥min_S b_S(w(t)) is admissible by the [clipped-lift argument](coordinate-noise-threshold.md), which applies in any ℓ_p norm because clipping decreases each coordinate displacement. Its distance from the origin is at least the increased threshold by duality. This proves strictness.

The assumption s>1 is needed for the equivalence. For ambient ℓ₁ and p≥1 every nonempty family shares the global bound: each dual normal entry is at most 1, so a single chosen view gives the bound r+ε k^(1−1/p) by the visible norm inequality, and the same diagonal cut attains it.

## Five views are enough in the 8D/5-coordinate example, and five are necessary

Rotating a contiguous retained block by k gives d/gcd(d,k) equally weighted views. In 8D with 5-coordinate views, that is eight rather than all 56. Unequal weights give a better design: choose views whose **omitted** triples are {1,2,3}, {4,5,6}, {4,7,8}, {5,7,8}, {6,7,8}, with probabilities (3,2,1,1,1)/8. Every coordinate is omitted with probability 3/8.

To see that four or fewer cannot work, discard all zero-weight triples. At most 12 incidences must cover eight coordinates, so at least four coordinates occur in just one triple (otherwise at least 13 incidences are needed). This forces at least two triples of weight 3/8, since each triple has only three coordinates. Any coordinate in either heavy triple occurs nowhere else, as all remaining weights are positive. The heavy triples thus occupy six disjoint coordinates, leaving only two for any remaining triple. But their weights sum to 6/8, so there must be another triple. Contradiction.

## Exact dropout count when d=2k

To preserve the bound after any t losses, each coordinate must be retained at least t+1 times and omitted at least t+1 times, or its entire minority class could be deleted. Thus at least 2(t+1) views are necessary. This many suffice by taking t+1 complementary pairs; at least one intact pair survives. For distinct views, this applies whenever t+1 is at most the number of available complementary pairs. No equivalence of center error or the full forced region is implied.

Run `node projection/coordinate-view-balance-check.cjs` for 25,900 balanced 4D normal controls, 182 strict unbalanced cases across seven Euclidean tolerances, and the exact five-view incidence check. See [Cameron’s block-design notes](https://webspace.maths.qmul.ac.uk/p.j.cameron/design/encyc/topics/bd.pdf) for context; this marginal condition is not pairwise balance, and no priority claim is made.
