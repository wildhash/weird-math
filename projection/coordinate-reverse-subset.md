# Subset obstructions for reverse-norm shadow schedules

Let the body be nonempty, compact and convex inside the known unit cube. Each supplied coordinate view has Hausdorff error at most ε in ℓ_p, for 0≤ε≤1. Measure whole-cube error in ℓ∞.

Take a set H of h coordinates and suppose every supplied view sees at most l coordinates of H. Put a=1−1/p, and use 0^a=0 here even for p=1. Then the sharp worst error of the schedule is at least

    (h−l+ε l^a)/h.

The cut Σ_{i∈H}x_i≥h−l+ε l^a has this distance from zero, attained by a constant vector on H. In a view seeing m coordinates of H, lift any visible target by setting the h−m omitted H-coordinates to one and raising the m visible H-coordinates by ε/m^(1/p), capped at one. For m=0 do not raise anything. The perturbation costs at most ε, and the lifted sum is at least h−m+ε m^a. This quantity is nonincreasing for m=0,1,…,h: from zero to one its increment is −1+ε, and thereafter the increments of m^a are at most one. Thus every observed shadow is admissible. This unifies the missing-pair cut and larger partial-coverage obstructions.

## Eight dimensions, five coordinates per view

With Euclidean shadow noise at ε=0.6 the [complete-family formula](coordinate-reverse-norm.md) gives exact error 0.6. A missing coordinate triple forces error at least (1+0.6√2)/3≈0.616176. More generally triple coverage is necessary throughout

    3/(8−√5) ≤ ε < 1/(3−√2).

There is no seven-view triple cover. The exact checker fixes one view by relabeling and searches all six additions, pruning a prefix only if the number of uncovered triples exceeds ten times the remaining view count. A smaller triple cover could be extended to size seven, so it also cannot exist. Eight views cover all triples: partition the coordinates into two groups of four, and take each full group together with one coordinate from the other group. Each triple has at least two entries on one side and at most one on the other, so it is covered.

## The eight-view design matches all 56 at ε = 0.6

**Theorem.** In the model above, with d=8, k=5 and p=2, the minimum number of views that match the full family's worst ambient error is exactly eight whenever

    3/(10−√19) ≤ ε < 1/(3−√2),

approximately [0.531811, 0.630602). The worst error is ε throughout this interval. This is an error guarantee, not reconstruction or a guarantee after a view drops out.

**Upper bound.** The two blocks of four described above will be called A and B. It suffices to bound the distance from zero after reflecting the axes so that the tested cube corner is zero: distance to a convex set is convex, so the maximum on the cube occurs at a corner, and reflection preserves every observation bound. To bound the distance in ℓ∞, it suffices to show that for each nonnegative weight vector w with sum one, some point of K has w-weighted sum at most ε. Indeed, if K were disjoint from the ℓ∞ ball of radius ε about zero, a separating normal would give a larger minimum on K than ε times its ℓ₁ norm. Replacing negative entries by zero cannot decrease the minimum on K, which lies in the nonnegative orthant, and cannot increase that norm.

For a supplied view S, a point projected within ε of the visible origin has weighted sum at most

    sum of w outside S + ε times the Euclidean norm of w inside S.

Sort the weights in each block in descending order. Let τ_A and τ_B be the sums of the bottom three weights in their respective blocks. By symmetry suppose τ_A≤τ_B, and use the view retaining all of B and the largest weight in A. On this region its allowance is convex. Before imposing τ_A≤τ_B, the sorted simplex has eight vertices: a uniform prefix of length one through four in either A or B. To see this, take the differences of consecutive weights in each sorted block (ending with zero) and multiply each difference by its prefix length; these are the nonnegative barycentric coefficients, summing to one.

Clipping this simplex by a single half-space leaves old vertices on the retained side and adds only intersections with edges crossing the clipping plane. Every retained old vertex has all of its weight inside the chosen view, so its allowance is at most ε. The strict crossings pair an A-prefix of length h with a B-prefix of length j, where h,j∈{2,3,4}. At a crossing, write D=2hj−h−j. Equal omitted weights and normalization give weights (j−1)/D on the A-prefix and (h−1)/D on the B-prefix. The chosen view's allowance there is

    (L + ε√Q)/D,
    L=(h−1)(j−1),   Q=(j−1)² + j(h−1)².

This is at most ε when ε≥L/(D−√Q). The largest of the nine thresholds is 3/(10−√19), at h=4 and j=2. For an exact comparison, all eight other triples satisfy C=531D−1000L>0 and C²>531²Q; the exceptional threshold exceeds 531/1000. Convexity now bounds the entire clipped simplex. For the matching lower bound on error, the cube cut x_i≥ε has ambient error ε; it induces shadow error ε in views seeing i and zero in the others.

**View-count lower bound.** Throughout the asserted interval the [complete-family formula](coordinate-reverse-norm.md) equals ε, since the interval starts above 3/(8−√5). A seven-view schedule misses a triple by the preceding exact search and has error at least (1+ε√2)/3>ε. The strict upper endpoint is required by this lower-bound argument. Covering-design terminology is standard; see [Gordon, Kuperberg and Patashnik](https://arxiv.org/abs/math/9502238). The eight-view upper bound here uses the metric and the shape of this design, not just triple coverage. No priority claim.

Run `node projection/coordinate-reverse-subset-check.cjs` to replay the finite covering exclusion, the nine crossing certificates, and 97,240 sampled controls against all eight views. The sampled controls do not establish the analytic bound.
