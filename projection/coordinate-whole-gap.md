# Whole-cube error from noisy coordinate shadows

Let K be a nonempty compact convex subset of C=[0,1]^d. Every k-coordinate shadow is within Hausdorff tolerance ε of its full k-cube in the retained ℓ_p norm. Measure ambient Hausdorff error in ℓ_s, where 1≤s≤p≤∞ and 1≤k≤d. For **every ε≥0**, the exact maximum is

    min{ d^(1/s), [d−k + ε k^(1−1/p)] / d^(1−1/s) }.

Use 1/∞=0. In Euclidean distance on both sides the formula is min{√d,(d−k+ε√k)/√d}. In particular, with per-retained-coordinate error ε and Euclidean ambient distance the additive coefficient is k/√d. The result uses the known enclosure, equal noise, and *every* k-coordinate view.

## Upper bound

Put r=d−k, g=k^(1/p), and consider ε≤g; beyond that, the ambient diameter d^(1/s) is an upper bound. For a query point x∈C outside K choose a unit dual normal supporting the ball centered at x with radius dist_s(x,K) against K. Equivalently its minimum score on K minus its score at x equals that distance, by separation from the open norm ball. Reflect a minimizing cube corner to zero so the normal w is nonnegative and the query score is nonnegative.

Retain the k largest weights. The projected origin has a lift in K whose retained displacement has ℓ_s norm at most δ=ε k^(1/s−1/p), by the comparison of finite-dimensional norms. The omitted coordinates lie in [0,1]. For dual exponent q with 1/s+1/q=1, write A and B for the retained and omitted ℓ_q norms of w. Hölder bounds the lift's score, and hence the distance, by δA+r^(1/s)B (the omitted term is zero when r=0). When s=1 this already gives δ+r since A,B≤1; when r=0 it gives δ, as required.

For r>0 and finite q, A^q+B^q=1 and the top-weight choice gives B/A≤(r/k)^(1/q). Write t=B/A. For q>1 the derivative of (δ+r^(1/s)t)/(1+t^q)^(1/q) has the sign of r^(1/s)−δt^(q−1). This is nonnegative on the allowed interval because δ≤k^(1/s). For q=1 (s=∞), the expression is (δ+t)/(1+t), also nondecreasing since δ≤1. Evaluate at t=(r/k)^(1/q); it yields [r+ε k^(1−1/p)]/d^(1−1/s). Since K⊆C, the directed bound is the whole Hausdorff bound.

## Exact witness through saturation

For ε≤g use the diagonal cut ∑xᵢ≥r+ε k^(1−1/p). Each retained shadow is the k-cube cut by ∑yᵢ≥ε k^(1−1/p), since omitted coordinates can all be 1. For any visible point y, raise retained coordinates to at least ε/g. The result remains in the cube and moves by at most ε in ℓ_p. The visible origin requires exactly ε by Hölder and the constant-coordinate lift. The distance from the ambient origin to the diagonal cut is exactly [r+ε k^(1−1/p)]/d^(1−1/s), again by Hölder and the constant-coordinate point. At ε=g the witness is the all-ones singleton, admissible for any larger ε.

## Contrast with the center curve

For d=8,k=5 with Euclidean noises, the [center curve](coordinate-noise-threshold.md) switches between two extremizers at ε≈0.69926. The whole-cube gap instead equals (3+ε√5)/√8 until ε=√5; a diagonal cut at a corner attains it throughout. At ε=0.8 it is about 1.693, even though the face slice is worst for the center. At ε=0 the Euclidean formula recovers [the exact-shadow global error](coordinate-shadow-core.md). The theorem does not extend the center curve beyond ε=1.

Run `node projection/coordinate-whole-gap-check.cjs` for 120,960 normal bounds and 20,160 explicit visible lifts, including zero, saturation, and both endpoint norms. The proof is analytic; these are independent numeric controls. See [Gardner, Kiderlen and Milanfar](https://arxiv.org/abs/math/0608011) for related support-function tomography. No priority claim.
