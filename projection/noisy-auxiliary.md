# When the face-on shadows are noisy too

Keep the unit cube and the three sparse projections from the [exact-auxiliary noise benchmark](sparse-noise.md). Now allow face-on shadow error η as well as sparse shadow error ε. Each error is the Hausdorff distance between whole projected sets.

## An exact counterexample to reusing the old curve

For 0<ε≤1/2, put b=ε/2 and h=ε√(2+b²). Cut the cube by x+b(y+z)≥h. Its Hausdorff distance from the cube is
~~~text
D = h / √(1+2b²).
~~~
All six shadow errors are at most ε even though D is strictly greater than √2 ε/√(1+3ε²), the earlier sharp value for **exact** face-on views. At ε=η=0.5 the gap is 0.677003, versus 0.534522 with exact face-on views. This is a feasible lower bound, not a claim of optimality for the noisy case.

The cut is upward closed, so its farthest cube point is the origin. Its closest point is h(1,b,b)/(1+2b²), which fits in the cube. Note h≤b+ε and h<1.

- The (1,0,−1) projection uses coordinates s=(x+z)/√2 and y. The origin is separated by √2s+b y≥h. The smallest-norm point on that line lifts with z=0 and both other coordinates in [0,1], so its distance is exactly ε. In fact the footprint in the rectangle is upward closed: at fixed s the largest possible value of x+bz is achieved by filling x first, and increases with s. Thus the projected origin is worst.
- In each of the other two sparse views, all four footprint corners have representatives with one active coordinate equal to zero and the other one. If a representative has x=1 it already satisfies the cut. Otherwise at least one of y,z is 1, and increasing x by ε suffices; projection cannot increase the displacement.
- Dropping x gives an exact shadow by using x=1. For either other face-on view, set the dropped coordinate to 1 and increase x by at most ε as needed.

Convexity extends the vertex checks to the full footprints. For strict separation, cross-multiply the squares of the two gap formulas; the difference has the sign of 6ε²+3ε²b²−3b², positive for b=ε/2.

## A mixed-tolerance upper bound

Let D be the worst vertex distance for any admissible K, and reflect that vertex to zero. Let w be the unit vector from the vertex to its nearest point. Then w≥0 and w·x≥D on K. The face-on view dropping coordinate i ensures that some point x in K has ||x outside i||≤η. Thus
~~~text
D ≤ w_i + η √(1−w_i²) ≤ w_i+η.
~~~
Combining w_i≥(D−η)_+ with the mixed-edge estimate in the earlier note gives
~~~text
D² ≤ ε² [2−3(D−η)_+²],
D ≤ 1/√3+η.
~~~
This recovers the sharp upper bound at η=0, but no equality is asserted at η>0. The same substitution generalizes the disjoint-matching upper bound: D²≤ε²[1+(1−d(D−η)_+²)/r].

Even without any face-on data, the three sparse views give D≤√2ε, with strict inequality for positive ε. If equality held, the lift of the projected worst corner in a mixed-sign view would be a nearest point and have to lie along one inward coordinate axis: equality in the cone bound needs the other inward coordinates to be zero. The corresponding nearest-point supporting plane forces displacement by D in that coordinate for every point of K. Another of the three projections leaves that coordinate unchanged, showing error at least D>ε, a contradiction. The linear slope remains sharp as ε→0, already witnessed in the exact-auxiliary model.

## Exact reduction to cuts for arbitrary tolerance profiles

The optimization over all convex K can be replaced exactly by an optimization over halfspace cuts. For each potential worst vertex, reflect it to zero, express all projectors P in the reflected coordinates, and pick a nonnegative unit vector w. For each projected cube vertex P(a), define the real optimization
~~~text
L(P,a,w) = max { w·x : x in C, ||P(x−a)|| ≤ ε_P }.
~~~
The cut C∩{w·x≥h} meets every tolerance iff h≤L(P,a,w) for all tested pairs: projected vertex tests suffice by convexity of distance. Cap h by 1/max_i w_i so that h w is in C and is the nearest point to zero. Maximize the resulting minimum threshold over reflected corners and w.

For completeness, start from any admissible K, take a worst corner and its nearest point p, and replace K by the supporting cut with w=p/||p|| and h=||p|| (D=0 needs no argument). The cut contains K, so its shadows do not get worse, and keeps exactly the same worst-corner distance. Conversely every candidate cut is admissible and attains distance h at its chosen corner. The truncated optimization is therefore exact; no closed-form optimum for positive auxiliary error is claimed.

Run `node noisy-auxiliary-check.cjs`. A floating-point projected-hull oracle checks 512 cuts, measures all six footprints, and includes the ε=1/2 case. The proof establishes the continuum separation.
