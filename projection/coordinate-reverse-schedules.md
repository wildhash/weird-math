# Two exact shadows can match six; with Euclidean noise all six are needed

Let K be nonempty compact convex inside the known unit 4-cube. Measure the Hausdorff error of each selected coordinate-plane shadow in ℓ_p, with common tolerance ε, and measure the ambient error in ℓ∞. We compare **worst whole-cube errors**, not pointwise recovery. This reverses the norm ordering in the [earlier balance theorem](coordinate-view-balance.md).

| Selected coordinate pairs | Families | Exact ambient error, 0≤ε≤1 |
|---|---:|---|
| All six | 1 | max(ε, 1/2 + ε·2^(−1−1/p)) |
| Proper family containing two complementary views | 36 | (1+ε)/2 |
| Covers every coordinate but no two views are complementary | 4 | (2+ε)/3 |
| At least one coordinate never seen | 22 | 1 |

At ε≥1 every family has gap 1: a face can be hidden. For finite p and 0<ε<1, matching all six requires **all six**, even though two complementary views suffice at ε=0. With p=2 and ε=0.5, the gaps are 0.676777 with all six, 0.75 with any five or just two complementary views, and 0.833333 with a star. With p=∞ the six-versus-two gap disappears.

## Proof by lifts and explicit cuts

The [all-view formula](coordinate-reverse-norm.md) specializes to the first line. For any proper family choose an unobserved pair ij. The cut x_i+x_j≥1+ε clips at most one observed coordinate, by ε, in any supplied shadow: if a view retains one of i,j, the other can be set to 1; if it retains neither, the full square is visible. The distance of the origin to the cut in ℓ∞ is (1+ε)/2. Conversely, if two complementary views are supplied, lift each cube corner once per view; the visible coordinates can be made to deviate by at most ε and the hidden ones by at most 1. Average the lifts to get a point of K at distance at most (1+ε)/2 in every coordinate. Distance to a convex set in a norm is convex, so a bound on every corner extends to the cube.

If the graph of supplied views covers all coordinates and has no two disjoint edges, it is a three-edge star: after choosing edges ab and ac, every further edge contains a or equals bc, and including bc would rule out covering the fourth vertex. Average three corner lifts to get bound (2+ε)/3 on each leaf coordinate and ε at the hub. The matching lower witness is the cut making the sum of the leaf coordinates at least 2+ε; every view sees just one leaf and clips it by ε. If a coordinate is unseen, the opposite face is an exact-shadow lower witness.

## A general schedule test and block result

For a nonempty schedule F of coordinate subsets of a d-cube, let ρ be the largest attainable smallest coordinate-retention probability under a probability distribution on F. Then the ℓ∞ ambient error is at most 1−(1−ε)ρ, for all p and 0≤ε≤1: take the weighted average of the corner lifts. For p=∞ this is exact. To see the matching lower bound, choose nonnegative normal weights w summing to one, and cut at

    w·x ≥ 1 − (1−ε) max over S in F of Σ_{j in S} w_j.

Every shadow stays within ε in ℓ∞ by setting the omitted coordinates to one and raising the visible coordinates by ε, clipped at one. The cut has the stated distance from zero, attained by the constant vector of that value. Finite linear minimax identifies the minimum over w of the maximum retained weight with ρ.

A set I of α coordinates meeting each view in at most one coordinate gives lower bound 1−(1−ε)/α for every p, by requiring the sum on I to be at least α−1+ε. Thus if ρ=1/α, the sharp bound is the same for all p. In particular, for d=mk with only m disjoint k-coordinate blocks, uniform selection has ρ=1/m and a transversal chooses one coordinate per block. The exact gap is **1−(1−ε)/m**. For m,k≥2 and finite p, this exceeds the all-view bound max(ε,1−1/m+ε k^(−1/p)/m) at every strictly positive ε<1.

Run `node projection/coordinate-reverse-schedules-check.cjs` for all 63 classifications, 5,528,250 numerical grid checks of the support formula, and a matching grid witness for each tested family, norm and tolerance. Exactness comes from the cuts and lift arguments, not the grid.
