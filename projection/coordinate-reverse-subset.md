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


## Full-curve strengthening: five at zero, eight immediately above zero

The same eight views match all 56 over the **entire** error curve. For the known 8D unit cube, Euclidean five-coordinate shadows, and ambient ℓ∞, the sharp error for this fixed schedule is

    F(ε) = max(ε, (3+ε√5)/8)   for 0≤ε≤1,
           1                   for ε≥1.

The minimum schedule size is **five at ε=0** and **exactly eight for every 0<ε<1/(3−√2)**. The upper endpoint is not included in the minimality claim. Neither this theorem nor the earlier calculation guarantees reconstruction or resilience to a dropped view.

### Weighted clipping proves full-curve sufficiency

Use the same ordered simplex and one-view allowance as above. Instead of comparing the omitted masses, use the score σ(z)=34z₂+44z₃+50z₄ for a block sorted in descending order. If σ(A)≤σ(B), keep all of B and the largest weight in A; otherwise exchange the blocks. The allowance is convex on the first clipped simplex. A uniform prefix of length h in either block scores s_h, where (s₁,s₂,s₃,s₄)=(0,17,26,32). Each original retained simplex vertex has allowance at most ε.

At a strict crossing of an A-prefix of length h and a B-prefix of length j, equality of scores requires barycentric weights s_j/(s_h+s_j) and s_h/(s_h+s_j). Its allowance is (L+ε√Q)/D, where

    D = hj(s_h+s_j),   L = j(h−1)s_j,   Q = (j s_j)² + j(h s_h)².

The (4,4) crossing is uniform and realizes the line (3+ε√5)/8. All other crossings satisfy 8L≤3D and Q≤D². Also C=13D−25L≥0 and C²≥169Q, so their allowance is at most ε at ε=13/25. Since their slopes are at most one, they are bounded by ε for ε≥ε*=3/(8−√5)>13/25. On [0,ε*] their affine allowances lie below the full-family line by endpoint interpolation. This checks all nine crossings. The full family supplies the lower bound, and at ε≥1 the axis cut x_i≥1 saturates the unit cube bound.

### Rank rules out seven views at arbitrarily small positive noise

For a normalized nonnegative weight vector w and a schedule of views S, set

    T_S(w)=Σ_{i outside S}w_i + ε ||w_S||₂.

Besides being an upper allowance, min_S T_S(w) is achievable as a lower bound on error by a cube cut. In fact take the cut w·x≥min_S T_S(w). In each view lift any visible target by setting unobserved coordinates to one, and add ε w_S/||w_S||₂ to the visible coordinates, clipping at one (no increment for w_S=0). The clipped visible result dominates that increment componentwise because ε≤1. Its view distance from the target is at most ε, so its lift lies in the cut. Every cut point is at ℓ∞ distance at least min_S T_S(w) from zero.

Write u=(1/8,…,1/8) and let r_S be the zero-one retained-set incidence vectors. At u all allowances equal a=(3+ε√5)/8. For 0<ε≤ε*, this is F(ε). If (5/8)·1 is not in the convex hull of the r_S, separation gives a tangent t with zero total and r_S·t<0 for every S. The directional derivative of each allowance at u is (−1+ε/√5)r_S·t>0; a sufficiently small move raises all of them above F(ε).

If (5/8)·1 is in the row hull, the rows span the all-ones vector. At most seven rows in dimension eight have a nonzero common kernel vector t, which then sums to zero. Move from u to w=u+δt for small nonzero δ, keeping all weights positive. Each retained sum is still 5/8. The Euclidean norm for a fixed positive sum is strictly minimized by equal entries, so every view with t_S≠0 now has allowance strictly above a. For views with t_S=0, choose an index i where t_i≠0; all such unchanged views omit it. Mix w with a sufficiently small positive mass at the unit vector e_i. At every unchanged view this increases the allowance from a to (1−λ)a+λ>a; by continuity the already strict allowances stay above a. This produces a single cut beating F(ε) for any schedule of at most seven views.

The rank argument works more generally with fewer than d rows, 2≤k<d and **retained shadow tolerance in ℓ_p, 1<p<∞**, in the known d-cube whenever the uniform normal realizes the full-family curve at 0<ε≤1. Write q=p/(p−1) for the dual exponent. Hölder's inequality gives the allowance Σ_{i outside S}w_i + ε||w_S||_q; its maximizer over the visible ℓ_p budget is nonnegative and lies within the unit box because ε≤1. At u=(1/d,…,1/d), differentiating the dual norm contributes k^(−1/p)r_S·t, so the allowance derivative is (−1+ε k^(−1/p))r_S·t. The original Euclidean case p=q=2 is unchanged. Strict convexity of the dual norm on the fixed positive-sum slice is the nonzero-noise step; no distinct-column assumption is needed. This generalization does not cover p=1 or p=∞. In 8D the missing-triple obstruction already covers ε*≤ε<1/(3−√2), completing the claimed interval.

### Exactly five at zero

At ε=0, the row hull of the *omission* incidence vectors must contain (3/8)·1. If it does, the weighted-average allowance is 3/8 at every normalized normal. If it does not, separation gives a tangent that raises all allowances at the uniform normal; the same cut construction works at ε=0. Five omission triples and integer weights with denominator eight are:

    123, 678, 458, 457, 456  with weights  3, 2, 1, 1, 1.

Each axis has total weight three. Four or fewer positive-weight triples have at most 12 incidences; to cover eight axes, at least four axes must occur only once. Since one triple can carry only three axes, at least two triples then have weight 3/8. They must be disjoint, and the remaining total weight is at most 1/4, insufficient for an axis outside those two triples. Hence the zero-noise minimum is five.

The same checker now includes the nine full-curve certificates, 286,416 finite controls of the weighted selector, and an exact balance check at zero plus a positive-noise cut control. Numerical non-Euclidean controls also compare the dual-norm allowance to its explicit Hölder maximizer and the derivative to a central difference, including p≠2. These are cross-checks of the analytic rank proof, not a proof by sampling. No priority claim.
