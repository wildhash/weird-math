# How far can a noisy shadow hide a protrusion?

Use the four axis-anchored planes from [the enclosure-free theorem](planar-no-enclosure.md), with **equal** magnitudes in each plane's second row. Center the cube C at the origin. Assume every projected Hausdorff error is at most ε in Euclidean distance, with no enclosure assumption on the nonempty compact convex set K.

**Result.** The largest possible outward error max_{x∈K} dist(x,C) is at most √3 ε. This is exactly attained for 0≤ε≤1/4, and the inequality is strict for every ε>1/4. This is the outward side of the Hausdorff problem, not a bound on how much of C can be missing from K.

## Sharp small-noise bound

Write s_ij for the signs of the second row of view i (masks 0,4,3,2), and z_i=max(0,|x_i|−1/2) for each excess. The projected cube is the rectangle [−1/2,1/2] by [−√3/2,√3/2]. The first coordinates of the four views give z_i≤ε. If at most three coordinates stick out, ∑z_i²≤3ε². If all four stick out, let v be the corner whose signs agree with x. Its unique certifying view i (the corner partition in the exact theorem) has s_ij matching all three non-anchor signs up to a common reversal. The squared projected distance to the rectangle is then

    z_i² + (∑_{j≠i} z_j)²/3 ≤ ε².

Since (∑ z_j)²≥∑ z_j², the squared distance to C is at most 3ε², strictly less in this all-outside case.

For equality set q=(0,−(1/2+ε),1/2+ε,1/2+ε) and K=conv(C∪{q}). In the three views anchored at nonzero coordinates, the first-coordinate gap is ε and the unnormalized second coordinates are 0 or ±(1+2ε); they lie in [−3/2,3/2] for ε≤1/4. The remaining view's second coordinate has absolute value (1/2+ε)/√3, inside the rectangle for this whole range. Convexity of the ε-neighborhood of each rectangle ensures the entire hull satisfies the error bound. The witness has distance √3 ε to C.

## Why the linear equality ends at 1/4

If ε>0 and equality holds, exactly three coordinates must have excess ε and the fourth, k, must be inside the cube. Put x_k=y, μ=1/2+ε, and write x_j=μ t_j for j≠k with t_j=±1.

- If the three signs match view k's second row up to reversal, view k's second-coordinate excess is √3 ε, so this cannot hold.
- Otherwise two of the other three views have nonzero sums of their two outside signs, and after orienting the coefficient of y to +1 those sums are −2 and +2. Their first-coordinate errors already use the whole budget ε. Thus both |y−2μ| and |y+2μ| must be ≤3/2. This implies 2μ≤3/2, i.e. ε≤1/4.

For the second bullet, the table gives the sorted nonzero values of s_ik ∑_{j∉{i,k}} s_ij t_j, for i≠k. It suffices to check four sign choices per k up to simultaneous reversal of the three signs:

| k | One aligned choice up to reversal | Other three choices, each |
|---:|---|---|
| 0 | empty | −2,+2 |
| 1 | empty | −2,+2 |
| 2 | empty | −2,+2 |
| 3 | empty | −2,+2 |

The feasible point set is compact: it is an intersection of closed inverse images of expanded rectangles and each coordinate is bounded by its anchor. If equality is impossible for any point, its maximum is strictly below √3 ε. Conversely any feasible point can be adjoined to C to realize its outward error, so this argument also applies to the worst case over K.

## Exact arithmetic replay

For even scale D, use integer coordinates x with the cube radius D/2 and error E. Check each view with

    3 max(0, |x_i| − D/2)^2
      + max(0, |∑_{j≠i} s_ij x_j| − 3D/2)^2 ≤ 3E^2.

Enumerating the sign and anchor cases gives 8 aligned and 24 mixed cases including both reversals. With D=48 the displayed witness passed E=0,…,12 and failed E=13,…,24. With D=8, even grid coordinates in [−8,8] and E=0,2,4,6,8 gave 20,765 feasible point/tolerance pairs and no violation of the outward bound. These checks accompany the proof rather than replace it.

See [Gardner and Kiderlen, Stability Results for Convex Bodies in Geometric Tomography](https://iumj.org/article/4372/) for context on stability from tomographic measurements. This note treats a particular finite design and directed error; it claims neither general minimax optimality nor literature priority.
