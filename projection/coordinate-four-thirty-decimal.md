# Four-view transition: thirty decimal places and a symmetric-slice reduction

Use the same known unit eight-cube, Euclidean error on five-coordinate
shadows, ambient max-coordinate error, and four-view schedule as
[the earlier billionth-wide result](coordinate-four-boundary.md). The
minimum schedule size is exactly **five** at the lower tolerance and
**four** at the upper tolerance:

    lower = 0.704500633239812212275712325090
    upper = 0.704500633239812212275712325091

Thus the monotone transition is localized to width 10^(-30), without
claiming an exact algebraic endpoint for the full five-mass simplex.

## A one-dimensional analytic slice

The previous section groups masses by shared view membership as
(a,b,c,d,e) = (123,4,5,6,78). Consider the slice (a,0,x,x,x),
x=(1−a)/3. The first three view allowances are equal:

    F(a) = 2x + ε sqrt(a²+x²).

The remaining one is

    G(a) = a + ε sqrt(3) x.

At a=1, F=G=ε or larger as appropriate (F(1)=ε and G(1)=1).
G increases strictly in a for 0<ε<1; its intersection with ε is
a₀=1−3x₀, where

    x₀=(1−ε)/(3−sqrt(3) ε).

To defeat the four-view bound, every allowance must exceed ε.
If F(a₀)>ε, continuity supplies a just larger than a₀ with
F(a)>ε and G(a)>ε. If F(a₀)≤ε, then for a≤a₀ we have G(a)≤ε;
for a≥a₀ convexity of F and F(1)=ε imply F(a)≤ε. Therefore
the exact criterion for this slice is F(a₀)>ε.

Its putative endpoint satisfies

    5ε − sqrt(3) ε² − 2
      = ε sqrt( (3−sqrt(3))² ε² + (1−ε)² ).

This unsquared equation is obtained by substituting x₀ and multiplying
by 3−sqrt(3) ε, which is positive. It provides the heuristic location of
the new bracket. The slice calculation does not establish that arbitrary
five-mass vectors outside the slice have the same threshold.

## Exact lower and upper witnesses

For the lower endpoint choose integer masses with sum 10^36:

    501902749257703204949067720063794083
    0
    166032416914098931683644093312068639
    166032416914098931683644093312068639
    166032416914098931683644093312068639

The retained squared norms and omit sums make all four allowances
strictly greater than the lower endpoint, checked by exact integer
comparisons (including the sign before squaring). Previous five-view
sufficiency and the failure of three views follow from
[the high-noise classification](coordinate-high-noise.md).

For the upper endpoint, the same finite, exact simplex certificate as
the previous note closes with an increased common dyadic scale 2^512.
Here the tolerance is represented by BigInt numerator and denominator
10^30; no floating-point operation is used for the certificates.
The all-56 error is ε in this entire interval. The axis-neighborhood
and common passing-view tests cover the whole simplex after:

    75,739 cells
    37,870 terminal simplices
    7,069 distinct vertices
    maximum depth 399

Run:

    node projection/coordinate-four-thirty-decimal-check.cjs

The new lower witness and upper certificate are both checked in the
same run. The exact bounds apply to the stated retained norm and ambient
norm only; no uniqueness, unbounded inverse problem, subjective
awareness, or novelty claim follows.
