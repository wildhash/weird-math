# How many exact hyperplane shadows are enough?

Let K be a nonempty compact subset of a known unit d-cube, d≥2, without a convexity assumption. Given exact orthographic shadows on selected hyperplanes, we compare them with all viewing directions. Opposite vectors name the same view. The minimum counts depend on the goal:

| Match the all-direction result for… | Minimum | 3D | 8D |
| --- | ---: | ---: | ---: |
| Worst ambient Euclidean error anywhere in the cube | 2 | 2 | 2 |
| Set of individually forced points | 1+ceil(log₂ d) | 3 | 4 |
| Sharp ambient Euclidean error at every query point | d(d−1) | 6 | 56 |

These are different designs. The 56 in the last row are hyperplane shadows along pair diagonals, not the five-coordinate shadows of the separate convex problem.

## Chord criterion

A hyperplane view in direction v requires K to meet every parallel chord of the cube, including singleton chords. The [fibre formula](nonconvex-blind-holes.md) says the sharp gap at q is the minimum, over supplied directions and chords, of the farther endpoint's distance to q. The minimum for a fixed direction is attained: parameterize chords by the base point in the orthogonal hyperplane. Each nonzero component of v gives affine upper and lower parameter bounds; the endpoint parameters are their finite minima and maxima. Zero components only restrict feasible base points. Thus the endpoint distances are continuous even at a singleton chord, and the projection of the cube is compact. With all directions the sharp gap is the second-smallest facet distance.

## Two views bound the error everywhere

Fix axes i,j and choose the directions e_i+e_j and e_i−e_j. For any q, reflect its nearer faces on these axes to zero, and write a,b for the reflected coordinates. Keep every other coordinate fixed. With s=min(a,b), the segment from (0,s) to (s,0) in the two coordinates is a cube chord in one of the chosen directions. Both endpoints are within max(a,b): for a≤b the squared distances are a²+(b−a)² and b², each at most b². When s=0 the chord is a singleton. Since a,b≤1/2, the uniform error bound is 1/2, the same as with all directions.

One view cannot do this. Reflect its coordinates to make v nonnegative; each chord's forward endpoint then has some coordinate equal to one. Removing the open radius-1 ball at the reflected origin therefore preserves that view. The all-direction worst gap is only 1/2.

## Binary sign codes force the ridge skeleton

The all-direction forced set is the ridge skeleton (points on at least two facets). At a relative-interior point of a ridge on different axes i,j, a view forces that point exactly when the two components of its direction are nonzero and have opposite signs as inward velocities. Then the line through the point is a singleton chord. In any other case one sign of the direction gives a feasible small move at the point. A finite schedule forces a point exactly if it has a singleton chord there, by the attained chord criterion at radius zero.

For each pair of axes, covering all choices of faces therefore requires at least one sign row with equal nonzero signs and one with opposite nonzero signs. Fill zero entries with arbitrary signs; existing witnesses are preserved. For m views, the d columns must be distinct even after identifying each sign column with its negative. There are 2^(m−1) such pairs. Conversely, use an all-plus row and ceil(log₂ d) rows recording the signs of distinct binary axis labels. This forces every ridge's relative interior and hence its closure, since compatible bodies are closed. It cannot force points not forced by all directions.

## The full pointwise curve needs every pair diagonal

The two closest facets can be chosen on distinct axes, since the nearer facet on each axis is at distance at most 1/2 and its opposite is at least 1/2. Include both diagonals e_i+e_j and e_i−e_j for every pair. The chord construction from the first proof for the chosen axes then attains the all-direction radius at q.

For necessity, choose any pair of nonopposite facets, put q exactly a∈(0,1/2) from both, and put its other coordinates at midpoints. The closed ball of radius a touches the cube boundary at exactly the two facet feet. Achieving the all-direction bound a requires some chord in the closed ball because the finite minimum is attained. A singleton chord at either foot is impossible: the foot is in the relative interior of just one facet. Thus the chord must connect the two feet, and its direction is the corresponding pair diagonal. Choosing all pairs and both relative signs makes each of the d(d−1) directions necessary.

Run `node projection/nonconvex-finite-directions-check.cjs` for 5,320 sign demands, 16,641 integer chord inequalities, and 5,320 tangent orientations. The proofs are analytic. The idea of forced points is related to classical silhouette “hard points” ([1993 CVPR paper](https://cgvg.polito.it/Articles/cvpr93.pdf)); no priority claim for the counts. This result assumes exact shadows and makes no noise-stability or reconstruction claim.
