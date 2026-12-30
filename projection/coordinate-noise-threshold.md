# Sharp center guarantees for noisy coordinate shadows

Let K be a nonempty compact convex subset of C=[0,1]^d. On every chosen coordinate set S the Euclidean Hausdorff distance from its shadow to the full coordinate cube is at most ε_S. No shape enclosure beyond K⊆C is being inferred.

## Arbitrary schedules and tolerances

Write a(q)_j=min(q_j,1−q_j) for q∈C. For w≥0 define

    b_S(w) = ∑_{j∉S} w_j + max{w_S·z : 0≤z≤1, ||z||₂≤ε_S}.

The sharp missing distance at q is

    max_{w≥0, ||w||₂≤1} [min_S b_S(w) − w·a(q)].

The maximum includes w=0. If ε_S≤1 the inner maximization equals ε_S ||w_S||₂; otherwise the explicit box constraint matters. At zero noise this is the support form of the [omission-mask formula](coordinate-view-families.md).

**Upper bound.** If q is outside K, take the unit normal from q to its nearest point in K and reflect the corner minimizing that normal on C to the origin. Its coefficients now satisfy w≥0. For every S the projected origin needs a lift within ε_S, giving a point of K of score at most b_S(w). The reflected q has coordinates at least a(q). The closest-point support inequality gives the upper bound.

**Attainment.** In coordinates reflected to the corner nearest q, cut C by w·x≥min_S b_S(w). For each target y in a retained cube pick a maximizer z for that S and w. The visible lift min(1,y+z), coordinatewise, dominates z and is within ε_S of y. Take all omitted coordinates equal to 1. This point meets the cut, so the cut satisfies every tolerance. Its halfspace gives at least the asserted distance (take w of norm one for a positive objective by homogeneity). The cut is nonempty because it contains the all-ones corner. Compactness of the positive unit ball and continuity of the bounded support objectives guarantee attainment.

## All k-coordinate views: exact center distance through one edge of noise

For every 1≤k≤d and common 0≤ε≤1, the exact worst missing distance at the center is

    max{0, ε−1/2, [ε√k − (2k−d)/2]/√d}.

The two nonzero terms correspond to genuinely different extremal shapes. A one-axis slice x₁≥ε has center distance max(0,ε−1/2). Its shadows are exact when that axis is omitted and have error ε when retained. A diagonal cut ∑xᵢ≥d−k+ε√k has center distance max(0,[ε√k−(2k−d)/2]/√d). To lift a visible point y, put 1 on the omitted coordinates and raise the visible entries to at least ε/√k, moving them by at most ε in Euclidean norm. Taking C attains the zero case.

For instance with every 5-coordinate view in dimension 8, the diagonal cut is worse at ε=0.6 (0.12079 vs 0.1), but the face slice is worse at ε=0.8 (0.3 vs 0.27890). They switch at ε≈0.6992608526.

**Threshold, including equality.** If k≥d/2, the center is forced exactly through ε=½ min{(2k−d)/√k,1}. If k<d/2 it can be absent even at ε=0. Once an example excludes the center, it remains admissible at larger tolerance. In 3D face views the guarantee ends at 1/(2√2)≈0.353553 and the diagonal cut breaks it first. In 4D face views it ends at 1/2 and the face slice breaks it first. These statements concern the center, not full reconstruction.

### Why other normals cannot do worse

For ε≤1 the minimizing view retains the k largest weights: swapping a smaller retained weight for a larger omitted weight decreases the omitted sum by their difference Δ and increases the retained norm by at most Δ. The homogeneous objective for a nonzero normal is the support gap divided by its norm. Set r=d−k and m=2k−d. Let A be the norm, T the sum, and t the minimum of the retained weights. If r=0 the objective is ε−T/(2A)≤ε−1/2, so assume r≥1.

At fixed omitted norm, equalize the r omitted entries to s; this maximizes their sum and preserves s≤t. The objective becomes (εA−T/2+rs/2)/√(A²+rs²). Its derivative in s has the sign of A²−(2εA−T)s. This is nonnegative on [0,t], because T≥A, ε≤1 and s≤A. Thus take s=t.

At fixed A and t, the retained sum is minimized by (x,t,…,t), where x=√(A²−(k−1)t²): if the increments over t sum to U then A²≤kt²+2tU+U², with equality attained by placing all increments on one coordinate. This improves the objective while preserving the denominator.

Now set z=t/x; the resulting ratio has the form

    f(z) = [ε√(1+(k−1)z²) − (1+(m−1)z)/2] / √(1+(d−1)z²),  0≤z≤1.

For k=1 the reduction has z=1; a bound over the entire interval is still valid. In general f′ has the sign of

    z[d−1 − 2εr/√(1+(k−1)z²)] − (m−1).

If m≥1, the bracket is nondecreasing. While it is negative the expression is nonpositive; once it is nonnegative its product with z is nondecreasing. Thus f has no interior value larger than both endpoints. If m≤0, the bracket is at least d−1−2r=m−1, so the sign expression is at least (1−m)(1−z)≥0. Again an endpoint suffices. At z=0 and z=1 the values are exactly the face and diagonal terms, and the zero normal gives zero. This proves the formula. The unsaturated argument does not give the curve for ε>1.

## Replay and context

Run `node projection/coordinate-noise-threshold-check.cjs`. It checks 9,720 direction/size controls through dimension 10 and 1,536 unequal-tolerance clipping controls, plus 126,720 sorted-normal and 168,201 reduced-normal tests through dimension 45. These checks corroborate the proof, not replace it. See [Gardner, Kiderlen and Milanfar](https://arxiv.org/abs/math/0608011) for related support-function tomography. No literature-priority claim.
