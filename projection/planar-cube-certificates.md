# Exact planar certificate counts without a known enclosure

Fix C=[0,1]^d at its known location. The unknown is any nonempty compact convex set in R^d. We compare entire orthogonal projections onto prescribed two-dimensional linear subspaces. The exact minimum numbers for d=3,…,9 are **3, 4, 6, 9, 13, 20, 34**. For every power of two d≥4 the minimum is **d/2 + 2^(d−1)/d**.

A design tolerates r−1 lost views exactly when each required feature is seen at least r times. For power-of-two d≥4 and distinct views, the minimum equals r times the single-copy count for 1≤r≤d−1; in d=4 it is 4r for all r. Repetition, if allowed, achieves the power-of-two formula for all r.

## Lower bounds

The [enclosure-free criterion](planar-no-enclosure.md) requires seeing every coordinate axis in a row space (giving the two opposite facet inequalities) and every corner in some singleton fiber. A view carrying 0, 1, or 2 coordinate axes contributes at most 2d, 4, or 0 corners respectively, by the planar zonotope, rectangle, and coordinate rectangle cases. In the last case other coordinates are free. With d≥4, axes plus certified corners divided by d total at most two per view. Therefore m≥ceil[r(d/2 + 2^(d−1)/d)].

For odd d≥5 and r=1 there is a stronger bound. If n_1 and n_2 count one- and two-axis views, the corner-capacity penalty relative to 2dm is at least (2d−4)n_1+2dn_2, with n_1+2n_2≥d. For n_2≥(d+1)/2, the penalty is at least d(d+1). Otherwise take t=(d−1)/2−n_2≥0, so n_1≥1+2t. The penalty is at least d(d+1)−4+(2d−8)t. Thus m≥(d+1)/2+ceil[(2^d−4)/(2d)], yielding 6, 13 and 34 for d=5,7,9.

When distinctness matters, n_2≤d(d−1)/2 as each such plane is entirely specified by its two axes. Since n_1+2n_2≥dr, for r>d−1 the penalty is at least (2d−4)dr−(2d−8)d(d−1)/2. This adds (d−4)(r−d+1)/2 inside the rounded lower bound above (the first lower bound, not the odd-dimensional bound). Thus for power-of-two d≥8 the multiplicative formula is strictly too small beyond r=d−1. The exact minimum in that range is not resolved here.

## Matching constructions

- **d=3:** two views that cover all three axes must include a two-axis view, and the other contributes at most four corners; this cannot see eight. Instead use three views, each with an anchor row e_i and the sum of the other two axes as the other row (normalize it). Every binary triple has two equal bits and so has a singleton fiber in at least one of these rectangles.
- **d=6:** add three coordinate planes to the six-view [generic corner cover](planar-cube.md).
- **d=9:** add five coordinate planes covering the nine axes to the 29 generic views obtained from the Q_8 path cover in [Fitzpatrick, Nowakowski, Holton and Caines, Table 1](https://www.academia.edu/29348343/Covering_hypercubes_by_isometric_paths), using the [path-to-plane construction](planar-cube.md). The checker below does not independently reconstruct the published Q_8 cover.
- **d=5 and d=7:** pair consecutive axes below the last into coordinate planes. Use one more plane spanned by the last axis and the sum of the other axes. It supplies the missing opposite facets and four singleton corners, two modulo antipodes. Use the following generic views for the remaining coverage. A row is (start XOR mask; coordinate flip order); assign columns (1,j) in that order with the last axis of the cube assigned the highest slope. Negate columns according to the mask, then orthonormalize the two rows. Coordinates start at 0, the low bit.

| d | Mask | Flip order before the last axis |
|---:|---:|:---|
| 5 | 14 | 3,2,0,1 |
| 5 | 13 | 2,1,0,3 |
| 5 | 8 | 2,3,0,1 |
| 7 | 21 | 5,1,0,3,4,2 |
| 7 | 13 | 2,3,4,5,0,1 |
| 7 | 30 | 1,4,2,5,3,0 |
| 7 | 24 | 0,1,5,4,3,2 |
| 7 | 16 | 2,4,1,0,3,5 |
| 7 | 11 | 3,0,5,2,1,4 |
| 7 | 22 | 0,3,1,5,2,4 |
| 7 | 5 | 5,3,0,4,2,1 |
| 7 | 14 | 2,4,3,0,5,1 |

For power-of-two d use the existing [reflected corner partition](planar-cube.md) plus d/2 coordinate planes. For r≤d−1, label coordinates by binary vectors of length log₂d and use r distinct nonzero binary offsets t. The pairs {u,u⊕t} form a matching for each offset; no pair repeats across offsets. Thus every axis occurs r times. For each reflected corner view, choose r distinct δ≥0 and replace ordered slopes j by j+δj². The strict order and sign patterns stay fixed. For each reflection the row planes are distinct by linear independence of the three vectors of evaluations of 1, j and j²; row planes of different reflections have different singleton-corner sets. No generic plane coincides with a coordinate plane. The special d=4 all-r construction is in [the previous note](planar-no-enclosure.md).

## Reproduction and scope

Run `node planar-cube-certificates-check.cjs` in this directory. It projects every corner into the integer polygon for each explicit 5D and 7D view, takes the hull, and checks which hull vertices have only one preimage. Both families cover all corners, with exactly two covered twice in each. As a negative control the generic views alone leave corners unseen. For d=4,8,16 it also checks exact reflected partitions of 16, 256, and 65,536 corners and the distinct axis matchings. The proofs are for exact sets and a fixed cube, not noisy recovery or priority claims. The path covers rely on [the published hypercube result](https://doi.org/10.1016/S0012-365X(01)00197-2).
