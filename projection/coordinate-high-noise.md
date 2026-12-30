# High-noise phases for five-coordinate shadows of the eight-cube

Use the model in [subset obstructions](coordinate-reverse-subset.md): a nonempty compact convex body inside the known 8D unit cube, common Euclidean Hausdorff tolerance ε on each five-coordinate projection, and ambient max-coordinate error. Compare a schedule with all 56 such projections. In the ranges below, the latter's exact error is ε.

- **Exactly five views** for 0.6551 ≤ ε < 166/(500−√69890), whose right endpoint is about 0.70448587. In particular, five are necessary and sufficient at 0.70.
- **Exactly four views** for 0.7072 ≤ ε < 1, including 0.71.
- The short gap between the stated ranges is not settled here. At ε=1 the ambient cube bound saturates, so one view suffices. No claim of reconstruction or dropout tolerance.

## Four views are necessary, and their pair cover is unique up to relabeling

A missing pair forces gap at least (1+ε)/2>ε for ε<1 by the subset obstruction. Three views cannot cover every pair: every axis must occur at least twice to see seven other axes (at most four in one view), needing at least 16 incidences rather than the available 15.

For four views, relabel any first view to 12345 and enumerate the 26,235 ways to choose the other three distinct views. Exactly 120 cover every pair. For each, permute the four views in all 24 orders, encode each axis as the four-bit mask of its memberships, sort the eight masks, and take the lexicographic minimum. Equal signatures characterize equivalence under row and axis permutations. All 120 give 03,03,05,09,13,14,14,14. A representative is

    12345, 12346, 12378, 45678.

For this representative group the axes by identical memberships: (123,4,5,6,78). Concentrate the weight of each group on one of its axes. Use group masses (251,0,83,83,83)/500. The omitted weight and retained norm for each of the first three views are 166/500 and √69890/500; for the fourth they are 251/500 and √20667/500. The corresponding allowances exceed ε, respectively, below 166/(500−√69890) and 251/(500−√20667). The former threshold is strictly smaller (the rational 0.7045 separates them, by squaring positive quantities). Thus the cut with normal given by these masses and threshold equal to the smallest allowance has gap strictly above ε whenever ε is below the first threshold. At 0.70 its gap is about 0.7021. This is a nonuniform obstruction for a schedule that passes the pair-coverage test.

## Sufficient schedules and exact finite certificates

Use the representative four views for the four-view bound. For the five-view bound add 12356. Each of the five groups above is still either wholly seen or wholly omitted in each view. For a fixed vector of group masses, concentrating each mass on a single axis preserves omitted weights and can only increase retained Euclidean norms. Thus for the upper bound it suffices to work on the five-coordinate simplex of group masses.

For four views multiply the omitted sums by (1000,1000,1000,707); for five use (95,95,103,90,95). In each case select a view whose weighted omission sum is smallest. All ties are allowed. Each selection chamber is the simplex intersected with linear inequalities, so the chosen view's allowance, a convex function on the chamber, is bounded by its largest value at a vertex. To enumerate the vertices:

1. Use the homogeneous inequalities for coordinate nonnegativity and weighted-competing omission minus weighted-selected omission.
2. Pick any four active inequalities. Compute the signed 4×4 minors of their coefficient matrix as a kernel vector, ignore zero-sum vectors, orient to positive sum, and discard any vector violating an inequality. Normalize by the gcd and deduplicate. Each chamber vertex has four independent active inequalities together with the weight-sum equation, so it occurs in this enumeration.
3. For a vertex n/S with S=Σn, let t be the omitted numerator and Q the sum of squared retained numerators. At rational ε=N/M the bound t+ε√Q≤εS is equivalent to A=NS−Mt≥0 and A²≥N²Q.

The four-view chambers have 7,7,6,9 vertices and pass at N/M=442/625=0.7072. The five-view chambers have 7,7,6,9,7 vertices and pass at N/M=6551/10000. All comparisons are integer. On each chamber the allowance is affine in ε with slope at most one, so both certificates extend upward without further checks. The axis cut gives the matching lower bound of ε for each schedule below saturation.

Run `node projection/coordinate-high-noise-check.cjs` for the classification, explicit cut comparisons, and exact chamber tests. The certificate thresholds are sufficient; no claim they are the first tolerances at which these schedules work. The covering-design terminology is standard ([La Jolla Covering Repository](https://ljcr.dmgordon.org/cover.html)); the bound here includes the metric, not only coverage. No priority claim.
