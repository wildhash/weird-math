# How many planar shadows certify a high-dimensional cube?

Two exact planar shadows can certify that a convex subset of a known four-dimensional cube is the entire cube. More generally, if d≥2 is a power of two, the minimum is exactly 2^(d−1)/d. In dimension six the minimum is six, attained by a different finite construction below.

The measurements here are entire projected sets. The unknown K is a nonempty compact convex subset of C=[0,1]^d. It is not assumed to be an arbitrary body in an unknown location, and no stability conclusion follows for noisy projections.

## Why corners are the whole problem

For any collection of linear projections, a cube corner v is unavoidable exactly when at least one projection gives it a singleton fiber in C. The forward implication for a singleton is immediate. Conversely, if every fiber through v is nontrivial, cut off just v with sum_i |x_i−v_i|≥1. In each projected fiber a feasible nonzero ray from v can be extended until some reflected coordinate reaches one; that point survives the cut. All other corners survive already. Thus all projected vertices of the original cube, and hence all their convex hulls, survive. The shadows force the whole cube iff all cube corners are unavoidable.

A rank-two linear map P has the same fibers as orthogonal projection onto its row space and is related to it by an invertible linear map on the projected plane. At v put a_i=(1−2v_i)P(e_i). The fiber is nontrivial iff zero belongs to conv{a_i}: a nonzero feasible inward kernel step supplies nonnegative weights that can be normalized to sum to one, or vice versa after scaling a convex combination sufficiently small. If zero is outside that convex hull, its nearest point to zero strictly separates all a_i from zero. Thus singleton corners correspond exactly to strict coordinate sign patterns of vectors in the row space. The d coordinate-zero lines in that plane cut it into at most 2d sectors; if some coordinate vanishes identically, no strict pattern is possible. Hence at least ceil(2^(d−1)/d) planes are needed.

## Exact equivalence to a hypercube path cover

The minimum number of planar shadows equals the isometric-path cover number of Q_(d−1), whose vertices are bit strings of length d−1. An isometric path is a shortest path between its endpoints; it flips each coordinate at most once.

**Plane to path.** In each antipodal pair keep the corner whose last bit is zero. For a generic plane, sweep the open half-circle of functionals having positive value on the last column. The other d−1 columns switch signs exactly once each, at distinct angles. The strict sign patterns are therefore the d vertices of a full isometric path on the remaining bits. For a nongeneric plane, any strict sign pattern has a positive margin at a witnessing functional; a sufficiently small perturbation to generic columns preserves all the finitely many patterns already certified. A view with no strict pattern can be replaced freely. This argument concerns exact coverage only, not the metric of the shadow.

**Path to plane.** Extend a path to a full one by appending its missing coordinates. Assign columns (1,i), i=1,…,d, in the order that path flips coordinates, assigning the fixed last coordinate i=d. Negate columns in the path's start mask. As the functional with evaluations i−t sweeps t<d, its sign pattern walks the full path with the last bit fixed; negating the functional supplies the antipodes. This realizes every covering family by the same number of views, proving equality of the minima.

**Prior art.** [Fitzpatrick, Nowakowski, Holton and Caines (2001)](https://www.sciencedirect.com/science/article/pii/S0012365X01001972) proved the power-of-two case on the graph side. Their [Theorem 6, Corollary 11 and Table 1](https://www.academia.edu/99272937/Covering_hypercubes_by_isometric_paths) transfer to planar shadows under this equivalence. In particular the paper already implies exact planar counts 4, 6, 10, 29, 94 and 316 in dimensions 5, 6, 7, 9, 11 and 13 respectively, and a general upper bound of 3/2 times the rounded counting lower bound. The reflected construction and the fixtures here are concrete geometric realizations, not novelty claims for those counts. Priority of the equivalence itself is unverified. The equivalence does not supply noisy bounds: changing angles can change noise while leaving the graph cover unchanged, as [the conditioning note](planar-conditioning.md) demonstrates.

The checker also includes a ten-view 7D realization of an optimal path cover. It verifies all 128 corners by exact integer projected hulls, confirms the path and hull certificates agree for every view, and finds 116 corners covered once and 12 twice.

## Optimal reflected plans in power-of-two dimensions

Use the map whose columns are (1,i) for i=1,…,d. Let p_j be the bit string of j initial ones followed by zeros. This view forces p_j and its bitwise complement for j=0,…,d−1: row-space vectors can have coordinates i−t, whose signs flip one at a time as t increases, and the negatives give the opposite patterns. That accounts for all 2d sectors. Reflecting coordinates with bit mask t adds t to each singleton corner in binary arithmetic; the affine offset is irrelevant when both compared bodies undergo the same projection.

For d=2^m list every m-bit label g_0,…,g_(d−1) once, starting at zero, and set g_d=g_0. Define a binary linear label L on the d-bit cube whose i-th column is g_(i−1)+g_i. Then L(p_j)=g_j and L(all-ones)=0. Take one reflection mask per antipodal pair in ker L. Every corner x has the unique label of a prefix p_j. Therefore x+p_j is in ker L, and exactly one of its two antipodal representatives covers x, using either that prefix or its complement. This partitions the 2^d corners into blocks of 2d. The number of views is 2^(d−m−1), which attains the counting bound.

For any other d≥2 the same idea gives a cover, not necessarily a partition: take m=floor(log₂ d), visit all labels by the prefixes with repeats allowed, and return to zero. It uses 2^(d−m−1) views, less than twice the unrounded counting lower bound.

**In 4D:** Use (1,1),(1,2),(1,3),(1,4) for the first planar map. Flip columns 1 and 3 for the second. The eight unavoidable corners of the first are disjoint from the eight of the second, so together they certify all sixteen.

## A non-power-of-two optimum: six views in 6D

The lower bound is ceil(64/12)=6. The following explicit cover meets it. Coordinates are numbered 0–5. Each row specifies an order; its i-th listed coordinate gets column (1,i+1). Negate the column if its coordinate bit is set in the decimal mask.

| Mask | Coordinate order |
| ---: | :--- |
| 9 | 0,1,3,5,2,4 |
| 20 | 0,2,5,3,1,4 |
| 0 | 0,2,3,5,1,4 |
| 27 | 0,1,2,5,3,4 |
| 12 | 0,1,3,4,2,5 |
| 30 | 0,2,5,1,4,3 |

The witness is finite and needs no search to verify: combine the six permuted and reflected prefix/complement sets, or compute the six integer polygon hulls. The checker takes the second route and confirms 64 distinct uniquely lifted corners. This does not settle the exact minimum in every dimension.

## Reproduction and related work

Run `node planar-cube-check.cjs`. The checker calculates planar convex hulls with integer cross products and checks the base geometry and coverage for d=2,3,4,5,8,16, and independently checks the six-view witness. For d=16 exactly 2,048 views cover the 65,536 corners once each. The finite checks corroborate, but do not replace, the proofs.

[These notes by Fukuda](https://www.cs.mcgill.ca/~fukuda/760B/handouts/expoly3.pdf) give the classical zonotope-as-cube-projection context. The per-view sector bound is standard geometry; research priority for the particular covers here is not established.
