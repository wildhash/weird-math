# Missing material under four noisy planar shadows

Take the same four equal-magnitude axis-anchored views as in [the outward-noise note](planar-outer-noise.md), with masks 0,4,3,2. Let C=[0,1]^4 and K be any nonempty compact convex set, not necessarily contained in C. Each projected Euclidean Hausdorff error is at most ε.

**The sharp small-error inward coefficient is L=2+√3.** For every ε≥0, max_{v∈C} dist(v,K)≤L ε, and for ε>0 the inequality for any given K is strict. A witness family approaches the coefficient as ε tends to zero. The outward coefficient is √3, so the inward effect can be about 2.15 times larger at small noise. The finite-error inward optimum and the optimum over different plane designs are not claimed.

## A globally farthest corner gives a nonnegative support direction

The distance to a convex set is convex, so a maximum on C occurs at some corner v. Write D for the maximum, assume D>0, and let p be the closest point in K. With w=(p−v)/D we have w·(x−v)≥D on K by the closest-point inequality. If some z∈C had w·(z−v)<0, the same inequality and Cauchy–Schwarz would give dist(z,K)>D. Thus w is minimized on C at v. Reflect and translate v to the origin; in the new coordinates w is nonnegative. This argument does not assume K⊆C.

In the unique certifying plane of this corner, flip the two measured row signs if needed. The measured coordinates now are the anchor coordinate a and b, the sum of the other three coordinates divided by √3. There is a point u∈K whose image is at most ε from the corner image, so a²+b²≤ε². From the four anchor directions each coordinate of u is at least −ε. At fixed b the three non-anchor coordinates belong to a simplex with vertices the permutations of (√3 b+2ε,−ε,−ε). Squared positive-part norm is convex; since √3 b+2ε≥0, it follows that

    D² ≤ ||u_+||² ≤ a²+(√3 b+2ε)² ≤ ε²−b²+(√3 b+2ε)².

The first inequality uses w·u≥D, w≥0, and ||w||=1. The final expression increases strictly in b over [−ε,ε] for ε>0 and reaches L²ε² at b=ε. Equality forces a=0 and u_+ to have just one positive entry: if two non-anchor entries were positive, their sum plus any other positive entries would be at most √3ε+ε, strictly less than Lε. Equality in Cauchy–Schwarz then forces w to be the coordinate unit vector for that entry. Its own anchored view provides some point in K with that coordinate at most ε, contradicting w·x≥Lε.

## Sharpness witness, with exact distance at the removed corner

Let q=(0,Lε,−ε,−ε) and take K to be the convex hull of q and the 15 nonzero corners of C. For 0<ε≤1/(L+1), q is within ε of every projected cube rectangle: the unnormalized sums in anchor order are √3ε, 0, −(L+1)ε, −(L+1)ε. The first view uses ε along its secondary coordinate; the third and fourth use ε in their anchors, with their secondary coordinates still in range. The second view has no excess. The reverse projected distance is also at most ε. It is enough to check the cube-corner images by convexity. The deleted origin is represented by another cube vertex in all but its certifying view whenever its image is an extreme point; projected vertices thus survive in the other views. In its certifying view its image has q as an approximate lift at distance ε. In fact the maximum projected Hausdorff error is exactly ε, as the third and fourth anchor projections of q attain it.

Set t=Lε/(1+2ε) and n=(t,1,t,t), with 0<t<1. Every hull generator has n·x≥t, and equality holds at q,e_0,e_2,e_3. The perpendicular foot p=tn/(1+3t²) lies in their convex hull. In fact put λ=1/[(1+2ε)(1+3t²)]; then p=λq+p_0 e_0+(p_2+λε)e_2+(p_3+λε)e_3, with nonnegative coefficients summing to one. Consequently

    dist(0,K) = t/sqrt(1+3t²),

and this distance divided by ε tends to L. The formula is an exact distance for the selected corner of this witness, not an asserted finite-error optimum over K.

## Checks and context

Run `node planar-inner-noise-check.cjs`. The check sweeps 512 tolerances up to the stated endpoint, computes both directed distances between the actual projected polygon hulls, and verifies the support inequality and perpendicular-foot decomposition. See [Gardner and Kiderlen on stability in geometric tomography](https://iumj.org/article/4372/) for general context. No literature-priority claim is made.
