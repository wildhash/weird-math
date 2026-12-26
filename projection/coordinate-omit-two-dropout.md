# Exact dropout budgets for views omitting two coordinates

Let a convex set lie inside a known unit cube in dimension d≥3. Each distinct view retains d−2 coordinates. Give all views the same presaturation tolerance, with ambient and retained norms `1 < s ≤ p ≤ ∞` as in the [balance criterion](coordinate-view-balance.md). We seek the minimum number of views that match the complete family’s **worst whole-cube error bound** after any t losses. This does not assert reconstruction or equality of pointwise errors.

## Turn loss into a graph certificate

Make the omitted pairs the edges of a simple graph G on the coordinates. Equal omission marginals are equivalent to nonnegative edge weights giving every vertex incident weight one: a fractional perfect matching.

For disjoint sets S,I with |I|=|S|+1, count the edges of G−S touching I, counting an internal edge once. The minimum of that count over S,I is exactly the smallest number of edge losses that destroys the matching. Deleting those edges isolates I in G−S, which violates the fractional matching criterion. Conversely any failure admits S with more than |S| isolated vertices outside S, and its deletions must include every counted edge for a subset I of size |S|+1. This also identifies the actual set of views to lose. The graph criterion is [Theorem 2.2 in Zou, Mao, Wang and Cheng](https://arxiv.org/pdf/1909.07878#page=4).

## Even dimensions: all loss counts

The exact minimum is **d(t+1)/2** for 0≤t≤d−2; beyond that it is impossible. The degree of each coordinate must be at least t+1. For equality, use t+1 disjoint perfect matchings: any t losses spare at least one. A round-robin factorization of the complete graph uses vertices ∞ and residues modulo d−1. The matching for j pairs ∞ with j and pairs j+i with j−i for 1≤i≤(d−2)/2.

## Odd dimensions: zero through three losses

| d | t=0 | t=1 | t=2 | t=3 |
|---|---:|---:|---:|---:|
| 3 | 3 | impossible | impossible | impossible |
| 5 | 4 | 8 | 10 | impossible |
| 7 | 5 | 10 | 13 | 17 |
| 9 | 6 | 12 | 15 | 18 |
| odd d≥11 | (d+3)/2 | d+3 | (3d+1)/2 | 2d |

**No loss.** A triangle and disjoint edges attain (d+3)/2. For the lower bound, iteratively peel degree-one vertices and their forced weight-one partners from any feasible support. The remaining graph has odd order and minimum degree two, so has at least three vertices and at least as many edges as vertices. Counting the peeled edges gives the bound.

**One loss.** For odd d≥9 the minimum d+3 is the published graph result [Theorem 3.3](https://arxiv.org/pdf/1909.07878#page=10). Its theorem is stated for preclusion exactly two; any graph with preclusion greater than two can be reduced to exactly two by deleting edges one at a time (the preclusion can drop by at most one per deletion), so the same lower bound holds here. The replay independently rules out smaller odd cases through the following finite reduction. With at most d+2 edges and minimum degree two, an odd component has excess (edges minus vertices) at most two. An odd cycle fails one-loss tolerance; otherwise at most four vertices have degree ≥3, by summing degree minus two. Compress degree-two chains between these vertices while keeping any single edge and replacing every other path by length two or three of the same parity (four for even loops). Unit incident weight along a path gives alternating weights x and 1−x. Compression preserves endpoint contributions, vertex-count parity, and the possible zero-weight constraints imposed by one loss on a chain, even for a loop. The exact bipartite-double-cover matching test checks 4,890 connected odd reduced graphs and excludes all. The matching test is exact because a perfect matching in the double cover symmetrizes to a fractional perfect matching, and fractional weight gives Hall’s condition in the cover.

For explicit sufficiency, take a four-cycle with a hub attached to each rim vertex; either kind of single edge loss leaves a spanning odd triangle and disjoint edge. Replace a rim edge by a path of odd length to get any odd d≥5. For an internal deletion use a hub-graph balance giving that rim edge weight zero or one as required; both choices exist. For a deletion elsewhere extend the surviving balance by alternating weights along the path.

**Two losses.** At d=5 even one already missing edge lets two losses create an independent triple, which fails the criterion with the other two vertices removed. At d=7 every four-set must contain at least three edges. Its complement can have no four-set with four edges. If the complement has a triangle, it is an isolated component, and the remaining four vertices have at most three edges. Otherwise the complement is triangle- and four-cycle-free, so if it has m edges then m+Σᵥ C(deg(v),2)≤21: adjacent pairs and length-two-path endpoints are disjoint and cannot be repeated. For m≥9 the left side is at least 24 by spreading the degree sum over seven vertices. Thus at most eight complement edges are allowed, forcing at least 13 original edges. At d=9, a 14-edge graph of minimum degree three has degrees (4,3,…,3). Fix the degree-four vertex’s neighbors by relabeling. All 6,057 such completions fail; smaller candidates are impossible by degree. The replay verifies matching 10-, 13-, and 15-edge witnesses in d=5,7,9, and the degree lower bound is attained in d=11,13. For odd d≥15 use the 11-vertex witness and an even block with three matching rounds.

**Three losses.** At d=5 three losses can make an independent triple even in the full graph. At d=7 every four-set must contain at least four edges. The complement cannot have three edges in any four-set: it has no triangle and no connected component on four or more vertices, so it has at most four edges. The witness is the complete graph minus two disjoint length-two paths. At d=9,11,13 the squares of the cycles attain the degree lower bound 2d. For odd d≥15 use the 9-vertex witness and an even block with four matching rounds.

For disjoint blocks, weights are feasible precisely when they are feasible on every block; each block survives up to the full loss budget independently. Run `node projection/coordinate-omit-two-dropout-check.cjs` for the finite exclusions, witnesses, and nine independently verified smallest-deletion certificates. These are exact checks for a specified projection model, not a claim of priority on graph results.
