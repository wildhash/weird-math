# Subset obstructions for reverse-norm shadow schedules

Let the body be nonempty, compact and convex inside the known unit cube. Each supplied coordinate view has Hausdorff error at most ε in ℓ_p, for 0≤ε≤1. Measure whole-cube error in ℓ∞.

Take a set H of h coordinates and suppose every supplied view sees at most l coordinates of H. Put a=1−1/p, and use 0^a=0 here even for p=1. Then the sharp worst error of the schedule is at least

    (h−l+ε l^a)/h.

The cut Σ_{i∈H}x_i≥h−l+ε l^a has this distance from zero, attained by a constant vector on H. In a view seeing m coordinates of H, lift any visible target by setting the h−m omitted H-coordinates to one and raising the m visible H-coordinates by ε/m^(1/p), capped at one. For m=0 do not raise anything. The perturbation costs at most ε, and the lifted sum is at least h−m+ε m^a. This quantity is nonincreasing for m=0,1,…,h: from zero to one its increment is −1+ε, and thereafter the increments of m^a are at most one. Thus every observed shadow is admissible. This unifies the missing-pair cut and larger partial-coverage obstructions.

## Eight dimensions, five coordinates per view

With Euclidean shadow noise at ε=0.6 the [complete-family formula](coordinate-reverse-norm.md) gives exact error 0.6. A missing coordinate triple forces error at least (1+0.6√2)/3≈0.616176. More generally triple coverage is necessary throughout

    3/(8−√5) ≤ ε < 1/(3−√2).

There is no seven-view triple cover. The exact checker fixes one view by relabeling and searches all six additions, pruning a prefix only if the number of uncovered triples exceeds ten times the remaining view count. A smaller triple cover could be extended to size seven, so it also cannot exist. Eight views cover all triples: partition the coordinates into two groups of four, and take each full group together with one coordinate from the other group. Each triple has at least two entries on one side and at most one on the other, so it is covered.

Consequently **at least eight views are required** to match the complete-family error at ε=0.6. This is not a sufficiency claim at that tolerance. The displayed eight-view witness is only a triple cover; the [general j-subset bound](coordinate-reverse-pair-cover.md) certifies that it matches the full family at ε≥3/(6−√3), below saturation. Standard covering-design terminology is used as in the [La Jolla Covering Repository](https://ljcr.dmgordon.org/cover.html).

Run `node projection/coordinate-reverse-subset-check.cjs` to replay the finite covering exclusion and verify the positive control. No reconstruction claim.
