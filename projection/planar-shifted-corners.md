# Shift the surviving corners: a stronger finite inward witness

For the four planar views of [the inward-noise problem](planar-inner-noise.md),
the tilted replacement of [the earlier construction](https://github.com/wildhash/weird-math/blob/afc2577e06b7c640d7ca3f380f9e32c87b5cd121/projection/planar-finite-inward.md)
can be kept **unchanged**. Instead, move all 15 surviving vertices.
This strictly increases the distance from the missing origin throughout
the positive feasible interval of that construction. It does not solve
the global optimization.

## Statement

Write e for the Euclidean Hausdorff tolerance in each view. Let C be the
unit four-cube. Coordinate indices start at 0. View i keeps coordinate i
and the sum of the other coordinates divided by √3, negating terms whose
bits occur in mask i of [0,4,3,2]. The two rows are orthonormal.
We allow K outside C, as in the original problem.

For 0 < e ≤ 1/4 define

    c = 1+2e,   t = e(2c + √(3c²+e²))/(c²−e²),   r = √(t²+3),
    a = et/r,   Q = 2e+3e/r,   q = (a,Q,−e,−e).

Assume Q+e−a ≤ 1. Define K as the convex hull of q and every nonzero
cube vertex shifted by e times the unit vector in coordinate 1. Then

    u = (Q−e)/(c−a),
    dist(0,K) = (u+e)/√(1+3u²) > t/√(1+3t²).

The right side is the earlier unshifted witness distance. At e=1/6
the lower bound rises from 0.3665736354 to 0.4393350982.

## Why the shadows still fit

Each shifted corner moves by at most e in every projection, in both
directions of comparison. For q the unnormalized second coordinates are
Q−2e, a, −a−Q−e, a−Q−e. In view 0 its projection has norm exactly e
by a²+(Q−2e)²/3=e². In view 1 the image is inside the rectangle since
0 ≤ a ≤ e and Q ≤ (2+√3)e < 1. In views 2 and 3 the anchor is −e;
the second coordinates stay in [−2,1] and [−1,2] respectively since
a+Q+e ≤ (4+√3)/4 < 2 and Q+e−a ≤ 1.

For the reverse comparison the missing origin has q in view 0 within e.
In views 1, 2 and 3 respectively, the original corners with ones on
{0,2}, {0,3}, {0,1} and zeros elsewhere project exactly to the origin.
Their shifted versions are therefore within e. Convexity extends both
vertex checks to both projected hulls.

## Exact foot, not just a separating bound

The identity ct=e(2+r) gives Q=t(c−a). Also t<1 since
cx−e(2+√(x²+3)) increases from a negative value to 1−2e>0 at x=1.
Thus 0<u<t<1. Put n=(u,1,u,u), h=u+e. The shifted corners all satisfy
n·x ≥ h, with equality on the shifts of the three basis vectors in
coordinates 0,2,3. Also n·q=h by the definition of u.

The foot p=hn/(1+3u²) on this plane has weights on q and those three
shifted corners, respectively,

    λ = (p₁−e)/(Q−e),   p₀−λa,   p₂+λe,   p₃+λe.

Indeed, p₁−e=u(1−3eu)/(1+3u²)>0. Since r<2,
u/t=(Q−e)/Q>1/2 and Q−e>2e. Hence u(Q−e)>te>a,
so p₀=up₁>λa. All weights are nonnegative. To see they sum to one
without assuming it, translate the plane and all points by −e times
the unit vector in coordinate 1. The four weights reconstruct the
translated p coordinate by coordinate; dotting with n gives u times
their sum equal to u. Thus p belongs to K and the distance is exact.
Finally h=t+e(1−1/(c−a))>t because c−a>1, while u<t.
This proves strict improvement. The leading small-noise coefficient
is unchanged since u/e tends to 1+√3.

## A tolerance-dependent translation improves this again

The shared shift need not have ambient length at most e. Only its four
**projected** lengths matter. For every e in the same positive feasible
range, keep q and translate the surviving vertices instead by

    k = min(2e, 8/25),  w = √(1−k²/3),  b = ke,  z = we,
    s = (b,z,b,b).

Here 0.98 < w ≤ 1. The four squared projected lengths divided by e² are

    k²+(w+2k)²/3,   w²+k²/3,   k²+w²/3,   k²+(2k−w)²/3.

The first is at most (8/25)²+(41/25)²/3 = 1873/1875 < 1.
The second equals 1; the others are below 1 since |2k−w| ≤ 1.
Hence the preceding projection proof still applies.

Write B=2e−a, u₀=(Q−e)/(1+B) for the one-axis slope, and now set

    u = (Q−z)/(1+B+3b),   h = Q−Bu = z+(1+3b)u.

Then u < u₀: equivalently e−z < 3bu₀, which follows from
1−w=k²/(3(1+w)), k≤2e and u₀>e (since Q−e>2.5e and 1+B≤1.5).
So h increases strictly while the normal length decreases.
The same supporting plane argument with n=(u,1,u,u) applies since
0<u<u₀<1. In particular even the plane bound strictly improves the
one-axis result.

In fact it is again the exact origin distance for this hull. With
D=1+3u² and p=hn/D, the proposed weights are

    λ=(p₁−z)/(Q−z),   wᵢ=pᵢ−b−λ(qᵢ−b)  for i=0,2,3.

They reconstruct p after subtracting s; dotting with n as before
gives sum one. For positivity, Dλ=(1+3b−3zu)/(1+B+3b) lies
strictly between 0 and 1. Also u>2.5e/1.74>1.4e since b≤0.08.
Thus

    D wᵢ = u²+uz − [(1−Dλ)b + Dλ qᵢ] > 0:

the first two terms sum to more than 1.4(1.4+0.98)e², whereas
b≤2e² and qᵢ≤a<4e²/√3 by t=e(2+r)/c<4e.
Therefore the distance is h/√D, approximately 0.4604968374 at e=1/6.
This explicit improved lower bound is not an optimality claim.
The same argument works for every 0<k≤min(2e,8/25), so even
arbitrarily small such tilts improve the one-axis shift at fixed e.

## Replay

Run `node projection/planar-shifted-corners-check.cjs` from the repo root.
The grid stops at 0.2324, inside the feasible interval, rather than
using a rounded endpoint as a certified lower bound. The numerical
checks exercise both shifts and cover both directions of projection, support, weights, foot
and improvement. The inequalities above, not sampling, prove the claim.
