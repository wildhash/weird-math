# A sharp finite-noise bound for sparse cube views

Let K be nonempty compact convex inside the unit d-cube C. All face-on shadows are exact. Each additional view along e_i ± e_j may differ from C's projected set by at most ε in Hausdorff distance. This means error of the whole shadow, not error of its area. The case without exact face-on views is **not** covered by the finite-error formula below.

A choice of corner reflects some cube coordinates to make that corner the origin. An additional view is **mixed** at the corner if its two nonzero components after reflection have opposite signs. See [sparse shadows](sparse-shadow.md) for exact reconstruction and the signed-cycle test.

## The three-view benchmark

In 3D take views (1,1,0), (0,1,1), and (1,0,−1). The largest possible distance D=d_H(C,K), over all compatible K, is exactly
~~~text
min(1/√3, √2 ε / √(1+3ε²)).
~~~
At ε=0.3 the largest possible gap is about 0.3765, not the 0.4243 predicted by the linear estimate √2 ε. The plateau begins at ε=1/√3. The slope √2 is nevertheless sharp as ε tends to zero.

## A matching bound, with equality for disjoint inconsistent cycles

Suppose that at every reflected corner the graph of mixed views contains r vertex-disjoint edges, r≥1. Then
~~~text
D ≤ min(1/√d, √(r+1) ε / √(r+dε²)).
~~~
If at some corner all mixed edges can be covered by r coordinate indices with no mixed edge between two of those indices, the bound is sharp for every ε. In particular, use r disjoint cycles of pair views with inconsistent signs, and choose signs so that at the origin only one edge in each cycle is mixed. Each cycle guarantees a mixed edge at every corner, and one endpoint from each mixed edge covers all of them at the origin. Extra coordinates, if any, can have just their face-on observations. The triangle above has r=1. Two disjoint inconsistent triangles in 6D give small-error slope √(3/2), smaller than √2.

**Upper bound.** Distance to K is convex, so its maximum D occurs at a vertex. If D>0 reflect that vertex to 0. Let p be its closest point in K and w=p/D. This unit vector is nonnegative, and w·x≥D on K by convexity. The exact face-on views guarantee K meets every edge at 0, so w_i≥D for all i and D≤1/√d.

For a mixed edge {i,j}, orthonormal coordinates of the shadow consist of (x_i+x_j)/√2 and all coordinates outside {i,j}. Some x in K has projected norm at most ε because the projected origin belongs to C's shadow. Bound w_i x_i+w_j x_j by max(w_i,w_j)(x_i+x_j), and apply Cauchy–Schwarz. This gives
~~~text
D² ≤ ε² (1 + |w_i²−w_j²|).
~~~
Over r disjoint mixed edges the sum of absolute differences is at most 1−dD²: each difference is at most the larger squared weight minus D², and the total excess squared weight above D² across all coordinates is 1−dD². Thus at least one edge has difference at most (1−dD²)/r. Rearranging yields the bound.

**Witness.** Work in the signs at the corner with a cover S of size r. Let D be the upper bound and set
~~~text
w_i = √(D² + (1−dD²)/r)  for i in S,
w_i = D                  otherwise.
K = C intersect {w·x ≥ D}.
~~~
When D=0 use C. Otherwise w is a unit vector with every weight at least D. The cut retains every vertex except the origin and has distance D there, attained at D w. Thus all face-on shadows are exact. On a view not mixed at the origin, the origin fiber meets a retained vertex, so its shadow is also exact.

Each mixed edge has at least one endpoint in S. For a mixed edge with unequal weights β=max(w_i,w_j), its projected K satisfies the supporting inequality with normal n=(√2 β, w_outside). The point D n/||n||² in that plane lifts to a cube point by putting the active-coordinate sum into the larger-weight endpoint. All its coordinates are nonnegative and fit in the cube: e.g. the larger active coordinate is 2Dβ/||n||²≤D/β≤1; outside coordinates are at most D≤1 because ||n||²≥1 and weights are at most 1. This lift has w·x=D. The same calculation holds when the two weights agree, picking either endpoint. The projected origin's distance is therefore exactly D/√(1+|w_i²−w_j²|). Other cube vertices remain in K, so convexity of distance makes this the view's entire Hausdorff error.

A matching of r mixed edges and a cover of r coordinates force each of the r matched edges to meet exactly one coordinate of S. These edges realize the squared difference (1−dD²)/r. Other mixed edges may instead have both endpoints in S, giving **larger** projected error when D<1/√d. To attain equality with this witness, the cover must have **no mixed edge internal to S**. With that extra hypothesis every mixed edge has exactly one endpoint in S, all errors are D/√(1+(1−dD²)/r)≤ε, and the bound is sharp. This extra condition holds for the triangle and the disjoint-cycle examples.

## Check and scope

Run `node sparse-noise-check.cjs`. It constructs 3D cut vertices directly from cube edges and the cut plane, computes projected convex hulls, and measures whole-shadow distances using projected cube vertices and polygon edges. It checks 24,000 cuts, including all eight reflected corners, plus 256 positive equality tolerances through the plateau. It uses floating point; the bound and witness above give exactness. The disjoint-cycle extension follows from the proof, not a numerical high-dimensional validation.

For context, [Gardner, Kiderlen and Milanfar](https://arxiv.org/abs/math/0608011) study reconstruction from noisy support and brightness observations; those are different measurement models. Research priority for the benchmark here is unestablished.
