# Ten views are necessary and sufficient after one loss in 8D

In a known enclosing 8D unit cube, select distinct views each retaining five coordinates. Give every view the same error tolerance strictly below saturation, with ambient and retained norms `1 < s ≤ p ≤ ∞` as in [the balance criterion](coordinate-view-balance.md). Exactly **ten** selected views are necessary and sufficient to match the worst whole-cube error bound of all 56 views after *any one* selected view is lost. Without loss, five suffice and are necessary. Neither statement gives full reconstruction or equality of pointwise error.

The [eight-view note](coordinate-dropout-eight.md) gives the ten-view construction: two disjoint five-view groups, each balanced on its own. The lower bound below rules out nine; any smaller robust family could be extended to nine distinct views, since adding views cannot destroy robustness.

## Rank reduction

Represent views by their omitted triples. Let A be the 8×9 incidence matrix and P the polytope of weights x≥0 with Ax=3·1. Weight sum is eight, so P is bounded. A view can be lost if and only if its coefficient is zero at some vertex of P. Let b be the smallest feasible positive support size. A minimum support has independent columns: move along any dependence until the first coefficient reaches zero. Thus b≤rank(A), and b≥5 by the five-view minimum. Rank at least eight would make P at most a segment. Its at most two endpoints could then omit at most 2(9−b)≤8 distinct views, so a robust family must have rank at most seven. There are three cases.

## Five- and six-view supports

- **b=5:** The five-support type is unique up to coordinate permutation. Append every four-set of new triples to the representative. A degree-one coordinate already fails one deletion. Of 249,900 extensions, 160,950 pass this first test and none proves robust.
- **b=6:** Use the 135 six-support representatives exhaustively obtained in the eight-view note. Modulo the span of the six columns, the three new column residuals have rank at most one. Group nonzero residuals by their primitive signed direction in the two remaining coordinates, then choose triples within one group plus any zero residuals. Include the all-zero choice separately. The checker tests 298,896 choices with at least one nonzero residual (1,665 fail the degree test), plus 1,272 all-zero choices, counting repeats across representatives. None proves robust.

The checker uses integer elimination and checks all feasible pairwise boundary-line intersections for rank seven. Those contain the vertices even if the feasible set is lower-dimensional. At lower rank, it enumerates independent positive supports directly. Reuse of cases among representatives does not affect completeness.

## Seven-view supports

Here rank is exactly seven. If any coefficient were permanently zero, the other eight columns would give a robust family, already ruled out. Hence a convex average gives a strictly positive feasible vector and P has dimension two. At any polygon vertex at least two coordinates are zero (two independent active inequalities), and at most two are zero by b=7. Each coordinate must reach zero. A zero line that touches only a vertex, or duplicates an existing edge, would cause a vertex with at least three zero coordinates. Thus each view corresponds to a distinct edge of a nine-sided polygon. Label the views cyclically. Each adjacent deletion pair has a feasible balance with positive weights on exactly seven columns, which must be independent by support minimality.

No coefficient can reach 3. If it did, its triple would saturate its three coordinates, and all other positive triples would lie on the remaining five coordinates. Their total weight would be 5. Complement them to graph edges on those five coordinates: every vertex has incident edge weight 2. This residual balance has an independent support of at most five edges by the same dependence argument. Including the saturated triple would give at most six views, a contradiction.

Consequently every row has degree at least three: a degree-one row prevents deleting its sole column, and a degree-two row forces a weight of 3 upon either deletion. A degree-three row cannot contain cyclically adjacent columns, because their simultaneous deletion would force the third to weight 3. Distinct degree-three rows cannot share two columns: subtract their equal-sum equations and two coordinates would be identical throughout P, making their zero edges the same. No row strictly contains another because P has a positive point. At most one duplicate row is allowed by rank seven.

There are 27 incidences (nine columns of degree three). Thus the eight row degrees are `3⁵4³`, `3⁶4·5`, or `3⁷6`. Enumerate sorted row masks within each degree. After cyclic relabeling, the smallest degree-three row can be assumed minimal in its rotation orbit: choose the smallest mask among all rotations of all degree-three rows. Filter by the conditions above and distinct columns. The three cases leave 384,884, 34,497, and 128 candidates, respectively, including relabelings. Each candidate fails the exact independent-support test for at least one adjacent deletion pair.

## Replay

Run `node projection/coordinate-dropout-nine-check.cjs`. The standalone checker includes all three finite cases and checks the existing ten-view positive control on every single deletion. For context only, balance is a fractional perfect matching after normalization; see [Kühn, Osthus and Townsend](https://arxiv.org/abs/1304.6901). No priority claim.
