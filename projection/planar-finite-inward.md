# Finite inward error: a tilted witness and an exact reduction

Keep the four equal-magnitude views and the cube in [the inward-noise note](planar-inner-noise.md). The earlier replacement witness proves the asymptotic coefficient 2+√3, but its distance is not finite-optimal. This note gives a strictly better explicit witness and reduces the full optimization to finite-dimensional problems. It does not solve the finite curve.

## Tilt toward the anchor

Write c=1+2ε. Let t be the positive solution of ct=2ε+ε√(t²+3); explicitly t=ε(2c+√(3c²+ε²))/(c²−ε²). Set

    a = εt/√(t²+3),   Q = 2ε+3ε/√(t²+3),   q=(a,Q,−ε,−ε).

Let K be the hull of q and the 15 nonzero corners of C=[0,1]^4. In view order 0,4,3,2, the unnormalized second coordinates of q are Q−2ε, a, −a−Q−ε, a−Q−ε. View 0 spends exactly ε from the deleted origin image because a²+(Q−2ε)²/3=ε². View 1 is inside its rectangle for ε≤1/4 (Q≤(2+√3)/4<1 and 0≤a≤1/4). Views 2 and 3 each use all ε on the anchor. Their unnormalized secondary intervals are respectively [−2,1] and [−1,2]. View 2 stays inside its interval throughout ε≤1/4, since a+Q+ε≤(4+√3)/4<2. View 3 stays inside exactly when Q+ε−a≤1. All other needed cube images have exact representatives: in views 1,2,3 another cube corner shares the deleted origin's image. Convexity of distances to a convex set bounds the projected errors from these finite checks.

**Exact endpoint for this family (within ε≤1/4).** Substituting ε=t/(2+√(t²+3)−2t), the last inequality is equivalent to

    5t−2 + (3t−2t²−3)/√(t²+3) ≤ 0.

For ε≤1/4, t lies in [0,1). The displayed function has derivative 5+(9−9t−2t³)/(t²+3)^(3/2)>0 there. Also ε(t) is increasing there (the sign of its derivative is the sign of 2+3/√(t²+3)). The inequality holds at ε=1/6 since a+Q+ε≤(4+√3)/6<1. It fails at ε=1/4 since (3−t)/√(t²+3)>1 for t<1. Thus the endpoint is uniquely specified by this root, numerically ε*=0.2324182376. Beyond ε* through 1/4, view 3 rejects q.

Since Q=t(c−a), the normal n=(t,1,t,t) gives n·x≥t on every hull generator, with equality at q,e₀,e₂,e₃. The perpendicular foot p=tn/(1+3t²) belongs to their convex hull: take λ=p₁/Q on q and the other weights p₀−λa, p₂+λε, p₃+λε on e₀,e₂,e₃. They sum to one (all four generators lie in the same level set of n) and are nonnegative since a≤tQ. Thus dist(0,K)=t/√(1+3t²) exactly. The root relation gives t>(2+√3)ε/c for ε>0, so this exceeds the old witness on the full positive feasible interval. At ε=1/6 the values are 0.3665736354 and 0.3628576667. Also, among a,b≥0 with a²+b²≤ε² and Q=2ε+√3b, this choice maximizes Q/(c−a): Q+ta≤2ε+ε√(t²+3)=ct. It is an optimal ratio for that replacement family, not for arbitrary K.

## Exact finite optimization over directions and lifts

Write R_i=P_i C and B_ε=∩_i P_i⁻¹(R_i+εB₂). This is compact (the anchors bound every coordinate) and convex. Any admissible K lies inside it. For each of the 16 pairs of views i and their rectangle vertices z, let F_{i,z}=B_ε∩{x:||P_i x−z||≤ε}; each set is compact and nonempty because C contains a lift.

For each cube corner v and inward unit normal w, let H(v,w)=min_{i,z} max_{x∈F_{i,z}} w·(x−v). The worst directed inward error is **max_{v,w} H(v,w)**. For the upper bound choose a farthest corner and its nearest-point normal; [the earlier proof](planar-inner-noise.md) shows the normal points inward even without containment. Each required projected vertex has a lift in K, so its support maximum is at least the distance. For the lower bound choose one maximizing lift for each pair and take their convex hull. All chosen points are in B_ε; the projected distances in the reverse direction are bounded by ε on each rectangle vertex and hence throughout the rectangles. Every chosen point lies beyond the support threshold H, so the distance from v is at least H. The maximum exists because there are finitely many corners, the inward unit normals are compact, and support functions of the compact lift sets are continuous. Also H≥0 since C itself supplies lifts. This makes each inner support search a convex optimization with norm constraints, without assuming the outer maximization over w is convex.

Run `node planar-finite-inward-check.cjs` for 1,024 feasible witness tolerances and 128 rejected tolerances between ε* and 1/4. These numeric checks accompany the analytic certificates. The reduction does not provide a finite-optimal value at any positive ε.
