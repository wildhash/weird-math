# Calibrated pinhole silhouettes of the unit ball

Replace orthographic projections by ideal perspective occupancy. A camera at P=L u, with L>1 and ||u||=1, reports exactly which rays from P meet the unknown nonempty compact K in the known unit ball B. This means silhouette occupancy only, not the depth or appearance of the first hit. Work in d≥2; d=2 is the planar analogue.

## Rim disks and exact pointwise error

The tangent rays force their unique contact points, the rim C={x: ||x||=1, u·x=1/L}. The convex hull of C is its flat disk. Every ray hitting B crosses that disk: if β is its angle to the inward axis, then β≤asin(1/L), and its radius when it reaches the disk plane is (L−1/L)tan β≤sqrt(1−1/L²). Consequently, with any finite set of cameras the least compatible convex object is the convex hull of their rims. It contains the disk for each camera and hence hits every required ray.

For **arbitrary compact** K, let v be a unit direction and let δ(v) be the smallest spherical distance from v to any supplied rim. The sharp possible squared distance from q=r v to K is exactly

    1+r²−2r cos(δ(v)).

Indeed the forced tangent points give the upper bound. To match it, consider a camera of rim latitude α=acos(1/L), measured as polar angle from u. Every ray chord has its nearer endpoint at polar angle at most α and its farther endpoint at polar angle at least α. One way to see this is to differentiate squared norm along the ray: at the nearer sphere intersection the derivative has nonpositive sign, which is equivalent to P·x≥1, and the farther intersection has the opposite inequality. If v has a smaller polar angle than the rim, the farther endpoint must have angular distance at least the difference in polar angles between v and the rim; if v has a larger polar angle, use the nearer endpoint. Spherical distance is at least the difference in polar angles, and the nearest rim point realizes that difference on a meridian. Thus every ray chord of each camera has an endpoint at least as far from q as the nearest rim point of that camera. Removing the open ball about q with the displayed squared radius leaves at least one point on every chord, proving the lower bound, including r=0.

In particular, the individually forced points are exactly the rim union. With all camera axes at any fixed L>1, the rims cover the entire sphere, and the compact-case sharp pointwise gap is 1−r; the convex case uniquely forces the ball.

## Optimal pair and common silhouettes

Write Θ=max_v δ(v). In a convex body the whole-ball Hausdorff distance is the maximum support deficit. The least convex object has support cos(δ(v)), since every rim point lies on the unit sphere. The sharp worst convex gap for the camera family is therefore D=1−cos Θ. The sharp whole-ball gap for arbitrary compact sets is max(1, √(2D)), by maximizing the pointwise formula in r at 0 or 1.

For any two cameras, choose a great circle in a plane through both camera axes. On this circle, distance to either rim equals distance to its nearer intersection point with the circle. There are at most four such points total, leaving a circular arc of length at least π/2. Hence Θ≥π/4, even when distances of the two cameras may differ. Opposite cameras both at L=√2 attain equality: their two latitude rims are π/4 from their respective poles and cover every polar angle to within π/4.

This proves the optimal two-camera convex error is **1−1/√2**. The convex hull of the two rim disks is the cylinder with axial half-length and cross-sectional radius both 1/√2 (a square in d=2). The cylinder, solid ball and spherical surface all cast identical silhouettes under the same two perspective cameras. In the arbitrary compact case two suffice to reach the all-camera worst gap of 1, while a single camera has worst gap √(2+2/L)>1 (the sharp formula at the opposite pole). No finite camera family certifies a convex ball: each rim has empty relative interior on the sphere, so finitely many rims leave an uncovered direction.

## Even numbers of coplanar cameras

For even m when all camera axes are coplanar, the optimal Θ is π/(2m). The same great-circle argument gives the lower bound from at most 2m intersections. For attainment set δ=π/(2m); place cameras at equal azimuth spacing 2π/m with L=1/sin δ, so each rim has latitude π/2−δ from its own pole. Pair opposite axes. Their perpendicular lines in the camera plane are 4δ apart, so the planar component of any query points within 2δ of one of these lines. Choose the axis sign with nonnegative scalar product with the query. That product is at most sin(2δ), including when the planar component has length less than one. The angle from the query to that axis lies in [π/2−2δ, π/2], within δ of the rim. For zero planar component either sign works. This claims no unrestricted optimum for noncoplanar m>2.

Run `node projection/ball-pinhole-check.cjs` for 10,000 ray/disk and pointwise checks and 32,000 coplanar covering controls. The bounds are analytic. For perspective silhouette context see [Politecnico di Torino’s visual hull overview](https://cgvg.polito.it/Projects/vhull.html). No priority claim or claim about textured photos, noise, depth sensors, or a real camera feed.
