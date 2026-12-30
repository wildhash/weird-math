# Permanently visible axes and the exact one-omission view budget

Let a nonempty compact convex set lie in the known unit d-cube. Supplied coordinate views have common ℓ_p Hausdorff tolerance ε with 1≤p≤∞ and 0≤ε≤1. Ambient error is measured in ℓ∞. These results concern sharp worst whole-cube errors, not pointwise bounds or reconstruction.

## Axes visible in every view can be removed

Let A be the coordinates omitted by at least one view and B the coordinates visible in every view. If A is nonempty, the sharp error equals that for the schedule restricted to A, even when a restricted view is empty. If A is empty, the full cube is observed and the sharp gap is ε.

For the upper bound, apply the [support allowance](coordinate-noise-threshold.md) at a reflected corner: a nonnegative normal w with sum one gives least allowance across the views. Each allowance is the omitted-weight sum plus ε times the dual norm of the visible weights. This norm formula applies without clipping because ε≤1. If the mass on A is λ, the triangle inequality bounds the full allowance by λ times the reduced allowance for the normalized A-weights plus (1−λ)ε, since the ℓ_q norm of the B-weights is at most their sum. The cases λ=0 or 1 are immediate. Taking the least allowance and maximizing the resulting bound gives at most the reduced worst gap, which is at least ε by a one-coordinate cut (or by a face when a coordinate is never visible). For the opposite inequality, take normals supported on A, or multiply any admissible reduced body by the full cube on B: all shadow errors stay unchanged because the free B-coordinate can be matched exactly.

## Complete omission families on a subset

Suppose the views omit every r-subset of a fixed m-set of coordinates and nothing else, where 1≤r≤m≤d. If m=r the sharp gap is 1. Otherwise the [all-view formula](coordinate-reverse-norm.md) in dimension m gives

    E(m,r) = max(ε, (r+ε (m−r)^(1−1/p))/m).

The non-axis term is attained by Σ_{i∈A}x_i≥r+ε (m−r)^(1−1/p): saturate the omitted coordinates and raise each visible A-coordinate by ε/(m−r)^(1/p), clipped at one. The other term has a coordinate-cut witness.

## Omit one coordinate per view

For r=1, *any* family of m distinct views has the preceding form after coordinate relabeling. Thus the minimum size that matches the **intact** d-view bound is exact. For finite p put T_m=1/[m−(m−1)^(1−1/p)] for m≥2. Below T_d all d views are needed. For T_d≤ε<1 the minimum is the smallest m≥2 with ε≥T_m. For p=∞ all d are needed for ε<1. These claims use the strict decrease of (1+ε(m−1)^(1−1/p))/m for m≥2 and ε<1; with a=1−1/p and x=m−1 its derivative has numerator −1+ε a x^(a−1)−ε(1−a)x^a<0. For ε<1, surviving any t losses requires exactly t more views than this minimum, if the sum is at most d; otherwise it is impossible. At saturation ε=1 the bound is 1 without any observation; if a nonempty schedule is required, one view suffices without loss.

For Euclidean shadow noise in 8D, the no-loss budget is **8, 6, 4** at ε=0.1, 0.3, 0.5 respectively. The corresponding one-loss budgets are impossible, 7 and 5. At ε=0.3, selecting only five views raises the sharp gap from 0.30 to 0.32.

Run `node projection/coordinate-visible-axes-check.cjs` for 1,192,590 numerical upper-bound checks and 2,490 pairs of sharpness controls on simplex grids in dimensions two through seven, plus direct 8D budget controls. The proof, rather than a numerical grid, supplies exactness.
