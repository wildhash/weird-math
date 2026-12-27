# Convex companion: noisy shadows of the unit ball

Use the same known unit ball B, Euclidean shadow tolerance ε, and Euclidean ambient distance as in [the arbitrary-compact result](nonconvex-ball-noise.md), but now require K to be convex. A view means a proper orthogonal projection. Put φ=acos(1−min(ε,2)), and let θ(v) be the smallest angle of a unit vector v to any retained subspace. Define

    b(v) = cos(min(π, φ+θ(v))).

For a nonempty finite view family, these are sharp results:

- The least possible support h_K(v) in direction v is **b(v)**.
- The largest compatible distance from a specified query q∈B is **max(0, max_{||v||=1}(q·v−b(v)))**.
- The worst compatible distance anywhere in B is **max_{||v||=1}(1−b(v))**.

The directional deficit 1−b(v) does not by itself give pointwise distance at an arbitrary q. At the pole q=v it is attained by the corresponding cap cut.

## Sharp support and pointwise distance

A convex shadow inside the projected unit ball has Hausdorff error at most ε exactly when its support in every retained unit direction w is at least 1−ε. Orthogonal projection preserves support in these directions. Use c=min(ε,2) since the diameter is two.

For the lower bound on h_K(v), pick a retained unit direction w at angle θ(v) to v. A support witness x∈K with w·x≥cos φ must satisfy v·x≥b(v). To see this, minimize the linear objective v·x over the unit ball intersected with w·x≥cos φ. Its minimum is −1 when −v is feasible. Otherwise the minimizer is on the flat section w·x=cos φ, with perpendicular component opposite the perpendicular component of v, giving cos(φ+θ(v)). This includes the parallel case by taking a perpendicular direction in the ball.

For sharpness take the convex cap cut

    K_v = B ∩ {x : v·x ≤ b(v)}.

For any retained unit w at angle β≥θ(v) from v, rotate w away from v by min(φ, π−β) on a great circle containing v and w. The result lies in K_v and has scalar product at least cos φ with w. For parallel directions any great circle through the poles can be used. Thus K_v fits every view and h_(K_v)(v)=b(v).

For any closed convex K, dist(q,K)=max_{||v||≤1}(q·v−h_K(v)): the upper bound is Cauchy–Schwarz applied to a closest point, and if q∉K a supporting normal at the closest point achieves equality. The bound on support therefore gives the displayed pointwise formula. A maximizing direction with positive deficit gives a matching cap cut, by separation. Maximizing over q∈B replaces q·v by one, which gives the whole-ball formula. The common forced core is the intersection of the half-spaces q·v≤b(v), since violating any one permits the corresponding cap cut to omit q.

## Optimal hyperplane designs and all directions

For m hyperplane views the best possible worst angle is π/(2m), using the [Jiang–Polyanskii zone theorem](https://arxiv.org/abs/1703.10550) and the equally spaced coplanar normals from the arbitrary-compact proof. Hence the optimal convex whole-ball error is

    D_m(ε) = 1−cos(min(π, φ+π/(2m))).

The arbitrary-compact value is exactly max(1, √(2D_m(ε))). One optimal design is therefore shared; this does not claim the sets of optimal designs are identical. For two exact hyperplane views the convex error is 1−1/√2≈0.293, versus 1 for an arbitrary compact body. As m grows at zero noise the convex error decays like π²/(8m²), but every finite family leaves a positive gap. This contrasts with a known cube, for which suitable exact oblique shadows can certify the whole convex body.

When all directions are available (at any fixed proper projection rank), choose a retained subspace containing v so that θ(v)=0. The pointwise convex gap simplifies to max(0, ||q||−1+min(ε,2)), and the whole-ball gap is min(ε,2). If only full-dimensional convex bodies are allowed, the same worst errors hold as suprema: mix a cap witness with a small positive weight on B via a Minkowski convex combination. Support moves continuously towards B, preserving every bound while ensuring nonempty interior.

Run `node projection/convex-ball-noise-check.cjs` for numerical controls: 27,150 cap cuts, 298,650 retained supports, and 4,257 all-direction radial values. The bounds use the analytic support argument, not sampled directions. No priority claim.
