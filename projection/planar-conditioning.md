# Better planar views without adding a view

In the [4D cube example](planar-cube.md), two planar views already suffice for exact reconstruction. Their angles are not optimal for noisy measurements. Replace the original columns (1,i) by
~~~text
a_i = (cos(iπ/4), sin(iπ/4))/√2,  i=0,1,2,3.
~~~
For the other view, negate columns 1 and 3 in one-based indexing. Each map has orthonormal rows; they have the same partition of the corners as before. If each planar Hausdorff error is at most ε, the cube-to-object gap is at most csc(π/8) ε, about 2.613126 ε instead of 4.352502 ε for the original pair orthogonally normalized. This is the **optimal linear coefficient over all two-plane designs**. Sharpness refers to the limit of small positive errors, not the exact worst distance at a specified positive tolerance.

For d≥2 a power of two, using the minimum number of views, the optimal coefficient is
~~~text
(√d/2) csc(π/(2d)).
~~~
The equal-angle prescription is a_i=√(2/d)(cos(iπ/d),sin(iπ/d)) for i=0,…,d−1, with the reflection tiling from the exact result.

## A fixed view's coefficient

Use a 2-by-d matrix A with orthonormal rows, so Euclidean distances in the planar image are actual orthogonal shadow distances. Let σ(A) be the smallest singular value over all two-column submatrices. At a corner with a singleton fiber, reflect inward coordinates to x≥0; column signs change but σ(A) does not. A planar functional strictly positive on every reflected column exists by the singleton-fiber criterion. It bounds every fiber {x≥0: Ax=y} that is nonempty. A vertex of this bounded fiber has at most two nonzero coordinates: otherwise a linear dependence among active columns allows a nonzero perturbation in both signs. The convex Euclidean norm attains its maximum at some vertex of the fiber. On that support its norm is at most ||y||/σ(A), also true for a one-entry support by considering any pair containing it. Thus the inequality holds for every inward displacement.

At each cube corner choose a certifying view and lift a point of K's shadow within ε of the projected corner. The bound implies that the corner is within ε/σ(A) of K. Convexity of distance extends the worst corner bound to the entire cube.

## Why the coefficient is sharp for a corner partition

Suppose the views partition the singleton corners and each has distinct nonzero column lines. In a view with smallest σ(A), choose a unit right singular vector q on its worst pair. Pick a certified corner whose inward reflection agrees with the two nonzero signs of q: because the two columns are independent, a planar functional can have either prescribed pair of strict signs, and can be perturbed away from the other zero lines. Write u=|q| in reflected coordinates. Choose a positive unit normal w approaching u and a cut w·x≥D with 0<D<min_i w_i. The only removed vertex is the origin, which lies at distance D from the cut; its nearest point D w fits in the cube. Every other view is unchanged because the omitted corner has a nontrivial fiber there.

In the certifying view, the origin's projected point is the only projected cube vertex that might move. The lift x=D u/(w·u) is within the cut cube: its coordinates are nonnegative and at most one since w·u≥min_i w_i. The projected move is at most D σ(A)/(w·u). Taking D→0 and w→u proves that the linear coefficient cannot be smaller than 1/σ(A). For a design that fails exact certification, no finite uniform coefficient works at all.

## Why equal angles and equal lengths are optimal

Let a_i now denote the squared lengths of the columns (so Σa_i=2), and enumerate their cyclic line gaps θ_i modulo π (so Σθ_i=π). Put λ=σ(A)². For two adjacent columns the Gram matrix minus λI is positive semidefinite, so
~~~text
|cos θ_i| ≤ √[(1−λ/a_i)(1−λ/a_(i+1))]
           ≤ 1−2λ/(a_i+a_(i+1)).
~~~
The second step follows from arithmetic ≥ geometric mean and the inequality 1/a_i+1/a_(i+1)≥4/(a_i+a_(i+1)). Therefore θ_i≥2 arcsin √[λ/(a_i+a_(i+1))]. This lower bound is convex in the adjacent length sum (inverse square root is convex, and arcsin is convex increasing on [0,1]). Jensen's inequality with mean adjacent length sum 4/d gives
~~~text
π/d ≥ 2 arcsin √(dλ/4),   hence λ≤(4/d) sin²(π/(2d)).
~~~
Equal angles and squared lengths 2/d attain this by inspecting each pair's two eigenvalues. They form orthonormal rows and preserve the prefix/complement corner order of the exact construction. At the minimum view count in power-of-two dimensions, every exact design must partition the corners, since each view contributes at most 2d. The sharp partition result therefore applies to every competing minimum-size design. The coefficient grows as d^(3/2)/π. Optimality with redundant or overlapping views is not established here.

## Reproduction

Run `node planar-conditioning-check.cjs`. It independently constructs 4D corner cuts, projects the cut vertices, and measures their planar hull distances. It checks 512 cuts and sequences approaching both sharp coefficients, plus the dimension factor for equal-angle maps in dimensions 2 through 32. It is numerical corroboration, not a priority or finite-error-optimum claim.

[Bodmann and Paulsen, *Frames, Graphs and Erasures*](https://arxiv.org/abs/math/0406134) gives related frame-theoretic context; its erasure problem does not itself assert the cube-noise theorem.
