# Three redesigned views improve the 4D cube measurement

Three sign reflections of a single fixed equiangular map cannot beat the two-view coefficient, as [the redundancy note](planar-redundancy.md) proves. Redesigning the angles does help. The following three views have sharp linear coefficient 2.0973279033, versus 2.6131259298 for the best two views. For this design the coefficient is attained at every common tolerance ε through 0.2011080902. At ε=0.2 the exact worst cube-to-object gap is 0.4194655807. We do not claim an optimum over arbitrary three-plane designs.

Let C be the known unit 4-cube, K a nonempty compact convex subset, and ε the maximum whole-shadow Euclidean Hausdorff error. For parameter t use the 2×4 matrix with columns of length 1/√2 and angles (0,t,π/2,π/2+t). Each opposite pair of columns gives an orthogonal basis scaled by 1/√2, so the rows are orthonormal. Write
~~~text
a = π/4 + arcsin((1−1/√2)/√2),
b = π/2−a,
L = 1/sin(a/2).
~~~
Use parameters a,b,π/4 with sign-reflection masks 0,5,3, respectively; the least significant bit is column 0. Angles a and b are approximately 56.953° and 33.047°.

## Why the angles matter

The masks determine the same certified sign sectors as before. The first two views partition the 16 corners, and the third also certifies eight. At a certified corner the four inward rays are consecutive, with gaps alternating t and π/2−t; all but the extreme pair have angle at most π/2. The extreme pair belonging to unreflected prefix j is {j−1 modulo 4,j}. The first view's singly covered masks are 1,14,7,8; the second's are 5,10,6,9. At all these singly covered corners the extreme separation is π−a. At the doubly covered corners the original certifier has separation π−b, while the third view has separation 3π/4 on the complementary pair of coordinates.

At a farthest vertex reflect inward and let w≥0 be the unit nearest-point normal, with supporting threshold D. For each certifying view find a lift within ε of its projected vertex. At a fixed image, maximizing w·x over its nonnegative lifts needs at most two active coordinates (see the [two-view proof](planar-conditioning.md)). Non-extreme pairs give w·x≤√2 ε. For an extreme pair E with omitted gap g, the smallest singular value is sin(g/2); thus w·x≤||w_E|| ε/sin(g/2).

At a singly covered corner this gives coefficient 1/sin(a/2). At a doubly covered corner the disjoint pair norms have squared sum one. At least one of their two weighted bounds is at most
~~~text
L₂=1/√(sin²(b/2)+sin²(π/8)).
~~~
Taking the better view including its non-extreme option gives coefficient max(√2,L₂). The chosen angle satisfies sin(a)−cos(a)=1−1/√2, hence L₂=L>√2. This proves D≤Lε for all ε.

## Equality and the best choice within this family

At the origin the two certifiers have extreme pairs E={0,3} and F={1,2}; mask 5 is noncertifying. Put w_i=(L/√2)sin(b/2) on E and w_i=(L/√2)sin(π/8) on F. This is a positive unit vector. For 0<D≤min_i w_i, use the cut w·x≥D. Only the origin is removed among original vertices; its distance is D, attained at D w. The third (noncertifying) observation remains exact by the fiber argument. In either certifier a lift with D/(2w_i) on both extreme coordinates and zero elsewhere reaches the cap and projects to distance D/L, because the equal-entry vector on the extreme pair is a least singular vector. The other corners retain their lifts, so both shadow errors are at most D/L. The upper bound forces their maximum to equal D/L. This realizes equality through ε=min_i w_i/L.

More generally, vary a in (0,π/2), take b=π/2−a, and keep the same masks and third view. For this one-parameter family the sharp linear coefficient is exactly max(csc(a/2),L₂). The upper proof applies unchanged since csc(a/2)>√2. A thin cap at a singly certified corner approaches the first coefficient, using the least singular vector on its extreme pair and leaving both other projections exact. At the origin the split-weight cap with L₂ in place of L attains a gap-to-error ratio at least L₂ for small enough D, by the same feasible lifts. These lower bounds establish equality. The first expression decreases strictly with a, while L₂ increases strictly. Their unique crossing above is therefore the optimum **within this family**.

Run `node planar-three-check.cjs`. It computes actual polygon hulls for 1,024 equality cuts and 1,024 random positive-normal cuts, including the concrete check at ε=0.2. Numerical corroboration is separate from the proof and does not establish research priority.
