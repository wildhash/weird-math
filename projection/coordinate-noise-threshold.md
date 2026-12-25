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

## All k-coordinate views: center threshold and an exact finite curve segment

Let 1≤k≤d and every k-coordinate tolerance equal ε. For 0≤ε≤1 a minimizing view retains the k largest weights: swapping a smaller retained weight for a larger omitted one decreases the omitted sum by Δ and increases the retained 2-norm by at most Δ. For that view write the k retained weights as t·1+u where t is their minimum and u≥0. Let r=d−k. Omitted weights are at most t, so the support objective at the center is bounded by

    (ε√k − (k−r)/2)t + (ε−1/2)||u||₁.

Indeed it equals ε||w_S||₂ plus half the omitted sum minus half the retained sum, and ||w_S||₂≤√k t+||u||₁.

**Threshold, including equality.** If k≥d/2, both coefficients are nonpositive exactly when ε≤½ min{(2k−d)/√k,1}. Thus the center is forced throughout that interval. Immediately above it, a uniform w gives a positive objective if the first term determines the threshold; a single-axis w gives one if the second does. The corresponding feasible cuts come from the attainment proof; monotonicity extends failure to larger ε. If k<d/2 the uniform objective is positive already at ε=0.

**Exact distance through ε=1/2.** On this whole interval the second coefficient is nonpositive. Put A=ε√k−(2k−d)/2 and track the omitted-weight deficit L=∑_{j∉S}(t−w_j). The objective is at most A t−L/2+(ε−1/2)||u||₁. By Cauchy–Schwarz, dt+||u||₁−L=∑_j w_j≤√d when ||w||₂≤1. Thus t≤1/√d+L/d. Hence the objective is at most A/√d+(A/d−1/2)L≤A/√d, since A≤d/2 for ε≤1/2 and k≥1. For A<0 the earlier nonpositive bound suffices. Uniform unit weights attain the positive value; w=0 attains zero. Therefore the exact worst missing distance at the center on this interval is

    max(0, [ε√k − (2k−d)/2]/√d).

For 3D face views, the threshold is 1/(2√2)≈0.353553 and the uniform corner cut wins. For 4D face views, 1/2 is the threshold and the first counterexample is a one-axis slice. The center statement concerns membership, not recovery of the entire cube.

Run `node coordinate-noise-threshold-check.cjs`: 9,720 direction/size controls through dimension 10 and 1,536 unequal-tolerance clipping checks. See [Gardner, Kiderlen and Milanfar](https://faculty.gardner.wwu.edu/GKMExtendedversion.pdf) for related support-function tomography. No priority claim.
