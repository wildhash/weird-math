# Grazing pinhole views: exact certification without uniform stability

Work in the known standard 3D cube C. Keep the two camera centres on the plane x=2:

    A=(2,−1,−1),   B_δ=(2,1+δ,−1),   0≤δ≤1.

Measure their perspective images in Euclidean coordinates (Y,Z) on the same plane x=1. For every δ>0, the cameras are beyond all three coordinate slabs and miss distinct opposite pairs of vertices. By [the exact pinhole count theorem](cube-pinhole.md), matching both silhouettes exactly forces any compact convex K⊆C to equal C.

Yet a fixed corner cut can become nearly invisible as δ tends to zero. For 0<h≤1, use the convex body

    K_h = C ∩ {x+(1−y)+(1−z) ≥ h}.

The largest ambient object gap is h/√3, while the image gaps are

    error in A = 0,
    error in B_δ = hδ/[2 sqrt((4−h)²+δ²)].

At h=1 and δ=0.01, the object gap is about 0.577350 cube edge lengths and the image gap about 0.001666657 in the stated image coordinates. In particular any image-to-object Lipschitz error multiplier valid uniformly over these camera pairs is unbounded. Its lower bound from this witness for the maximum of the two image gaps is 2 sqrt((4−h)²+δ²)/(√3 δ) for δ>0. This is a lower bound on a multiplier, **not** a proven best upper bound for a fixed camera pair.

## Exact witness

The cut leaves every cube vertex except v=(0,1,1). The nearest point to v is its perpendicular foot on the cutting plane, at distance h/√3 and in C. Distance to a convex set is convex, so no larger cube-to-body distance occurs away from the vertices.

For A, the projected v is also the projection of the retained opposite corner (1,0,0). Projection preserves convex hulls here, so keeping all projected vertices keeps the complete image. For B_δ the perspective formula is

    Y=1+δ+(y−1−δ)/(2−x),    Z=−1+(z+1)/(2−x).

Then V=image(v)=(1+δ/2,0). Since all other projected cube vertices lie in the projected cut body, the maximum image distance is attained at V. The projected cut body satisfies

    (4−h)(Y−V_y) + δ(Z+h/2) ≤ 0.

Multiplying the left side by 2−x yields δ(h−x−(1−z))−(4−h)(1−y), which is nonpositive by the cut inequality and δ≤4−h. Equality holds along the projected cut edge from (0,1,1−h) to (h,1,1). Its Z interval is [−h/2, h/(2−h)]. The perpendicular foot of V on the supporting line has Z=−hδ²/[2((4−h)²+δ²)], in that interval. Thus the exact distance is the normalized excess of V above the line, as claimed. At δ=0 the formula gives zero in both cameras despite the missing corner.

Run `node projection/cube-pinhole-noise-check.cjs` for 10,100 cut depths and camera placements, using a 2D convex hull and point-to-segment distances independent of the supporting-line calculation. The gap measures set-valued calibrated images, not pixels, thresholding artifacts, depth measurements, or arbitrary uncalibrated cameras. No research-priority claim.
