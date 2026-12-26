# Exact eight-to-five transition for five-coordinate shadows

In the known 8D unit cube, measure the common Hausdorff tolerance of five-coordinate shadows in Euclidean norm and the whole-cube error in max-coordinate norm, as in [the full-curve result](coordinate-reverse-subset.md).

Let **e = 1/(3−√2)**. The five views

    12345, 12346, 12578, 34678, 15678

match the exact all-56 error **at e**, not merely at a nearby rational tolerance. By monotonicity of each view's allowance minus ε, they continue to match for ε≥e up to saturation. The existing lower bounds show the minimum number of views jumps directly from eight below e (at every positive tolerance) to **five at e** and remains five on [e, 166/(500−√69890)). There is no six- or seven-view phase between these. Separately, zero noise needs five. The [four-to-five boundary](coordinate-high-noise.md) is not resolved by this result.

## Exact continuum certificate

Group identical membership columns as (1,2,34,5,6,78). Concentrating each group's mass on one axis preserves omitted weight and only increases retained Euclidean norms, so it suffices to treat the six-coordinate simplex. For a view S and weights w, the allowance is

    T_S(w) = omitted weight + e · norm₂(retained weights).

The whole-cube error is at most e if some view has T_S(w)≤e for each w, by the reflected-corner separation argument. The full schedule has exact error e at this tolerance.

The checker covers the simplex with a finite binary subdivision. It splits a longest edge at its midpoint; a floating-point distance merely selects the edge. Every leaf uses one of three exact tests:

1. **One common view.** For integer numerators n with sum D, omitted numerator t, and retained squared norm numerator q, test D−(3−√2)t ≥ √q. Check the left-hand sign and the sign after squaring in the ordered field of numbers a+b√2, using only integer operations. If a and b have opposite signs, compare a² and 2b². A common view valid at all simplex vertices is valid throughout by convexity.
2. **One common axis neighborhood.** If a group has mass at least 15/16, write s≤1/16 for the remaining mass. For each group the checker verifies an integer distribution over views that all retain it and retain each other group with probability at least 2/5. At least one such view omits at most 3s/5. Its retained norm is at most √((1−s)²+s²)≤1−24s/25 on this range. Since e>5/8, that view's allowance is at most e.
3. **One common triple neighborhood.** For each listed critical triple H, require w_i≥1/3−1/1024 for every group i in H. This is a convex neighborhood. The following argument certifies it even when the view must change inside a cell.

## Triple neighborhoods

Let u have weight 1/3 on each of the three groups in H and zero elsewhere. A view retaining exactly two members of H is active: T_S(u)=e, since (1+e√2)/3=e. The checker verifies, from the incidence rows, a distribution over active views for each listed H. Every group in H is omitted with probability 1/3, while every group outside H is omitted with probability at most 1/2. Thus each group in H is also omitted by some active view.

Put δ=w−u, s=Σ_{i outside H}w_i and m=max_{i in H}(−δ_i). For w≠u, m>0. The total negative mass is at most 3m, so ||δ||₁≤6m. Set c=1−e/√2. For an active view omitting j∈H, its linear change at u is

    c δ_j + omitted outside mass − (e/√2)s.

If s<m/2, choose a view omitting an index attaining m. Its linear change is at most −c(m−s)≤−m/16. If s≥m/2, take the verified distribution: the mean gradient on H is (1+e√2)/3=e, and on the outside it is at most 1/2. Its mean linear change is at most −(e−1/2)s≤−m/16, since e>5/8. In either case some active view has at least that much decrease to first order.

The remainder in the allowance is at most e||δ_S||₂²/(2||u_S||₂), by applying the tangent upper bound for the square root to the squared norm. Because e<2/3 and ||u_S||₂=√2/3, it is at most ||δ||₁²≤36m². In the stated neighborhood, m≤1/1024, so the remainder cannot offset the linear decrease. At w=u any active view already works.

All neighborhood half-spaces are checked exactly at vertices. Subdivision preserves the simplex cover even if there is an edge-length tie. A midpoint that cannot be represented on the integer lattice aborts without certification.

Run `node projection/coordinate-five-endpoint-check.cjs`. The exact replay covers 705,891 visited cells and 352,946 leaves, including 18 axis-only and 1,483 triple-only leaves; no cells are left unresolved. This is a computer-assisted upper bound over the whole simplex, not a grid experiment. It asserts neither reconstruction nor dropout tolerance. No priority claim.
