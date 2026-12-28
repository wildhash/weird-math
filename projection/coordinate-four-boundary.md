# The four-view transition to one part in a billion

Use the known unit eight-cube, nonempty compact convex unknown, five-coordinate projection errors in Euclidean Hausdorff distance and ambient max-coordinate error, as in [the previous high-noise phases](coordinate-high-noise.md). The exact minimum schedule size is **five at tolerance 0.704500633** and **four at 0.704500634**. The transition in this bracket is monotone and localized to width (10^{-9}); this is not a claim of an exact algebraic endpoint, reconstruction, or tolerance of view loss.

## Fixed comparison and lower certificate

In this range the all-56 error is exactly ε. The [previous exact pair-cover classification](coordinate-high-noise.md) excludes three views for ε<1 and leaves only one four-view schedule up to relabeling: 12345, 12346, 12378, 45678. Group masses by common view memberships as (123,4,5,6,78). Each omission is, respectively, the sum over group indices (3,4), (2,4), (1,2,3), or (0), with zero-based indices.

For a nonnegative unit-sum normal, let (t_i) be the omitted sum and (Q_i) the sum of squared retained masses. Concentrating each group on a single coordinate realizes the masses exactly. The pointwise reverse-norm formula gives the allowance (t_i+ε\sqrt{Q_i}); a corner cut at the minimum of the four allowances witnesses the max-coordinate error. At ε=0.704500633 the following integer weights, with sum (10^{12}), make **every** allowance strictly greater than ε:

    501902749258, 0, 166032416914, 166032416914, 166032416914

The checker uses exact squared comparisons, treating a negative pre-squaring right side separately. Prior five-view sufficiency covers the endpoint. Since retained norms are at most one, a cut with all allowances strictly above ε still defeats every smaller ε for which the full-family error equals ε.

## Upper certificate for all normals

Concentrating the mass inside each group only increases the retained norm and does not change the omission sum. Thus to upper-bound the least allowance it suffices to cover the five-mass simplex. The allowance of an individual view is convex in the group weights. A simplex whose vertices share a passing view is therefore certified in its entirety.

To handle simplices incident to a unit-mass axis, use a second sufficient test. For each group (j), the list of views retaining it has the following property: each other group is omitted in at most two thirds of that list. This follows from the four omission lists and is checked exactly. If group (j) has mass (1-r\ge15/16), one of those views omits at most (2r/3). Its retained norm is at most (\sqrt{(1-r)^2+r^2}\le1-r+r^2/[2(1-r)]). Consequently (εge20/29) guarantees a passing view throughout that axis neighborhood, including (r=0). This certificate does not require the winning view to be the same throughout the neighborhood.

Start at the whole simplex and deterministically bisect an edge of maximal squared length at its midpoint whenever neither certificate applies. The two children cover the parent exactly. All coordinates are integers on a common dyadic scale (2^{95}). For a tested vertex (n/D), with omitted numerator (t) and retained square numerator (Q), the test at (ε=N/M) is
[
 ND-Mt\ge0,quad (ND-Mt)^2\ge N^2Q .
]
All comparisons, edge lengths and midpoints are exact integers. The finite run closes after **26,295 cells**, **13,148 terminal simplices**, **2,582 distinct vertices** and maximum depth **121**. Run `node projection/coordinate-four-boundary-check.cjs`. Above the upper endpoint, if a view passes at a normal, it keeps passing: subtracting ε from the allowance gives slope (\sqrt{Q_i}-1\le0). Thus this upper certificate holds until saturation. Below the lower endpoint the earlier phase results determine the count, except where stated in their own different models.

The lower cut suggests a symmetric-group equality of the four allowances near ε≈0.70450063324, but the finite certificate does not prove that equality is the globally first passing tolerance. The narrow open bracket is the claim.
