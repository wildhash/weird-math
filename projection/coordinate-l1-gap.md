# Absolute-coordinate noise changes the worst whole-cube shape

Let K be a nonempty compact convex subset of the known C=[0,1]^d, and suppose every k-coordinate shadow has Hausdorff error at most ε in ℓ₁. Measure the ambient error in ℓ_s, 1≤s≤∞. Unlike the [ordered-exponent law](coordinate-whole-gap.md), the sharp shape need not be diagonal.

For example d=4, k=3, ε=1 gives exact Euclidean error **√(4/3)**. The weighted cut x₁+(x₂+x₃+x₄)/3≥4/3 attains it, with closest point (1,1/3,1/3,1/3) to the origin. The ordinary diagonal cut attains only 1 at this tolerance. Indeed, a diagonal cut of higher threshold would already exceed the retained absolute-coordinate budget at the origin in a projected cube.

## Sharp formula

For ε≥k the answer is d^(1/s) by the opposite-corner singleton. For 0≤ε<k, put n=floor(ε), θ=ε−n, r=d−k, and h=d−n−1. Let β=r/h if h>0, else β=0. Form a vector u with n leading ones and then:

- if θ≥β: one θ and h copies of β;
- if θ<β: h+1 copies of (r+θ)/(h+1).

The exact error is ||u||_s. At integer ε=n<k the Euclidean formula becomes √[n+r²/(d−n)].

## Sorting, then pooling

The support-form argument works for any retained ℓ_p tolerance and ambient ℓ_s. To bound a missing distance, reflect a minimizing cube corner for the unit dual normal w to zero and sort the nonnegative weights w₁≥⋯≥w_d (all k-views are tested). The score allowance for view S is the omitted-weight sum plus the maximum of w_S·z over 0≤z≤1, ||z||_p≤ε. Swapping a larger omitted coefficient into the view cannot increase the allowance, since the retained maximum is monotone and changes by at most the coefficient increment (each z_j≤1). Therefore the smallest allowance is the top-k view. The missing distance is at most this least allowance, after discarding the nonnegative reflected query score.

In ℓ₁ every retained optimum can be replaced by filling the top n entries with ones and the next with θ; this exhausts the budget and is optimal by moving mass from smaller weights to larger available ones. Thus the least allowance is c·w for c=(n ones, θ, k−n−1 zeros, r ones). Average the suffix of zeros followed by ones into a constant block; merge θ into it if θ is smaller than the block mean. This gives u. Each averaging step moves mass from later to earlier indices and cannot decrease the score against any sorted w. So c·w≤u·w≤||u||_s. Select a dual unit normal giving equality in Hölder: proportional to u^(s−1) for 1<s<∞ and u≠0, all ones if s=1, or uniform on all max-value entries of u if s=∞. This w is constant across every averaged block, so c·w=u·w. If u=0 the zero bound already settles the problem.

For this normal take the cut w·x≥c·w in C. For any desired projected point y and any view, use a maximizing visible budget vector z for that view, set visible coordinates to min(1,y+z), and omitted ones to 1. The visible move stays within budget and dominates z; the score is at least the allowance of that view, hence at least c·w. The cut is admissible. The origin has distance at least c·w by duality and the general bound gives equality. In the 4D example the stated nearest point lies on the cutting plane and parallel to its normal. In the ℓ₁ ambient case the sum of u is r+ε, consistent with the ordered-exponent result.

## Exact reduction for the remaining exponents

For any 1≤p,s≤∞, form c(z)=(z₁,…,z_k,1,…,1) with r trailing ones, where z is nonincreasing, 0≤z≤1, ||z||_p≤ε. Pool adjacent increasing blocks: repeatedly merge a pair whose left mean is smaller than its right mean and replace it by their combined mean. Let U(z) denote the resulting nonincreasing vector. As above, every merge increases the score against sorted normals. A Hölder equality normal of U(z) is constant on each final block and therefore on each block merged earlier. It preserves the score across all the merges. Hence the exact optimized allowance for that z is ||U(z)||_s. Maximizing over feasible sorted z gives the exact worst whole-cube error: for the upper bound choose an optimal top-view budget vector (it can be sorted because its feasible region is permutation-invariant); for the lower bound the corresponding support cut works because its actual least allowance is at least c(z)·w. Compactness also follows directly by maximizing c(z)·w over the compact pair of feasible sorted vectors. This is a reduction, not an evaluated formula for 1<p<s.

Run `node projection/coordinate-l1-gap-check.cjs` for 9,216 all-view support checks, 128,434 lifted targets, and 9,138 general pooling checks. See [isotonic pooling background](https://pmc.ncbi.nlm.nih.gov/articles/PMC4226185/) for the adjacent-averaging method. These controls accompany an analytic proof; no priority claim.
