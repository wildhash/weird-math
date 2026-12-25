# Exact mixed-noise curve for the three sparse cube views

This sharpens the bounds in [When the face-on shadows are noisy too](noisy-auxiliary.md). All objects are nonempty compact convex subsets of the 3D unit cube. Each sparse shadow along (1,1,0), (0,1,1), or (1,0,−1) has Hausdorff error at most ε; each face-on shadow has error at most η. These are whole-shadow errors, not area errors.

For 0<ε≤1/√3 and 0≤η≤ε, the exact worst cube-to-object Hausdorff gap is
~~~text
D = ε√(2−3b²),
where b+η√(1−b²) = ε√(2−3b²),
and 0≤b≤b₀ := √2 ε/√(1+3ε²).
~~~
The root is unique: b₀≤1/√3, the left side is strictly increasing up to b₀, the right side is decreasing, and their order reverses between the endpoints (with equality at b₀ allowed). The η=0 value is the previous sharp exact-face-on result. At ε=η=1/2, take b=1/√26; the exact maximum is 7/(2√26)≈0.686406, rather than ≈0.534522 when the face-on views are exact. The earlier 0.677003 example remains a valid but nonoptimal witness.

## Upper bound

For an admissible object take a farthest cube vertex, reflect it to zero, and let δ be its distance to the object. If δ>0, the unit vector w along its nearest-point displacement is nonnegative and w·x≥δ throughout the object. For each face-on view dropping i, there is a point x of the object whose coordinates outside i have norm at most η. Since x_i≤1, this gives δ≤w_i+η√(1−w_i²).

If δ>D, no w_i can be at most b, by monotonicity of the latter function up to b₀. At least one of the three sparse directions is mixed at this vertex, by the sign contradiction. For its two active coordinates i,j and inactive coordinate k, orthonormal projected coordinates are ((x_i+x_j)/√2,x_k). A lift of projected origin within ε implies
~~~text
δ² ≤ ε² (2 max(w_i,w_j)²+w_k²)
   = ε² (2−2 min(w_i,w_j)²−w_k²) ≤ ε²(2−3b²).
~~~
This contradicts δ>D.

## Matching cut

Let A=√(1−2b²) and keep A x+b(y+z)≥D. The weights form a unit vector, A≥b and A≥D. The last claim follows from 2ε²+(2−3ε²)b²≤1: its left side is increasing in b² throughout the range and, at b₀²=2ε²/(1+3ε²), equals 6ε²/(1+3ε²)≤1. The upward-closed cut has worst corner zero and nearest point D(A,b,b) in the cube.

- For the mixed view (1,0,−1), the footprint uses coordinates ((x+z)/√2,y). The origin sees a supporting line with normal (√2 A,b). The closest point on that line lifts with z=0 and x≤D/A, and gives error exactly D/√(2A²+b²)=ε. The footprint is upward closed because at fixed x+z the largest possible A x+bz is obtained by filling x first. So no other footprint point is worse than the origin.
- Dropping x is exact. In each other face-on view set the dropped coordinate to one. The remaining halfspace's origin gap is (D−b)/√(A²+b²)=η, with its nearest point in the unit square. Upward closure again makes this the whole error.
- For view (0,1,1), projected corners at x=1 already pass the cut. At x=0 the footprint corners can be represented with one of y,z at one and the other zero. Raise x by A(D−b) and the zero coordinate by 2b(D−b); the projected shift is D−b≤ε. The lifted coordinates fit since D−b≤1/√3 and b≤1/√3.
- For view (1,1,0), the corners represented by x=1 pass. At (0,1,0), keep y=1 and increase x,z by 2A(D−b)/(2A²+b²), b(D−b)/(2A²+b²), respectively. The projected shift is (D−b)/√(2A²+b²)≤ε because 2A²+b²≥1. The x shift is at most D/A and the z shift fits. For (0,1,1) keep z at one and use the same x shift, which only helps feasibility and lowers the displacement.

Checking these corners suffices for each whole footprint by convexity of distance to the projected K. The origin gap of the cut attains the upper bound.

Run `node mixed-noise-check.cjs`. A separate geometric oracle clips the cube by the actual plane, projects all its vertices and measures distance to the projected polygons. It checks 4,160 tolerance pairs including both endpoints of the η range, plus the closed-form half-unit example. This is floating-point corroboration; the proof makes the result exact. Larger sparse errors and looser face-on tolerances are not settled here.
