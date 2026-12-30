# Reverse-norm whole-cube error reduces to one variable

Let a nonempty compact convex K lie inside the known unit cube in d dimensions. Every k-coordinate shadow (1≤k<d) has Hausdorff error at most ε in ℓ_p, and we measure ambient error in ℓ_s. For **1<p<s<∞**, the [earlier exact pooling reduction](coordinate-l1-gap.md) is a maximization over k sorted retained entries. The sharp error can instead be found by at most k **one-dimensional** maximizations. For ambient ℓ∞ there is a closed formula.

## At most one exceptional retained entry

Write r=d−k and B=ε^p. If B≥k the sharp error is d^(1/s), the maximum possible. Otherwise, for each integer 0≤a≤min(k−1,⌊B⌋) and 0≤x≤min(1,(B−a)^(1/p)), put L=k−a−1. If L>0 set y=min(x,((B−a−x^p)/L)^(1/p)); for L=0 use y=0. The retained vector to test is

    z=(1 repeated a times, x, y repeated L times).

Pool its trailing coefficients after appending r ones. With q=(r+Ly)/(r+L), the sharp error to the s-th power is the maximum, over these a,x, of

    a + x^s + (r+L)q^s                       if x≥q,
    a + (r+L+1)((x+r+Ly)/(r+L+1))^s         if x<q.

This is an exact scalar reduction, not an assertion that each maximum is at a scalar endpoint.

**Why the reduced family is enough.** Start with any sorted retained z from the pooling reduction. Appending r ones can only create a pooled suffix, with mean t. Keep that mean fixed momentarily and work on the retained entries strictly above t. Write their p-th powers as u_i, which range between t^p and 1. Their part of the objective is Σu_i^(s/p), a convex function. With their sum fixed, transfer between pairs within this interval until all but at most one are endpoints, without decreasing that sum of powers of exponent s/p. Reordering the entries does not affect the sum. Move entries now equal to t into the pooled suffix; its mean remains t. Replace all retained entries in the suffix by their common arithmetic mean. These entries were at most t, so this leaves the pooled vector unchanged and, by convexity of the p-th power, uses no more budget. The resulting retained entries are leading ones, at most one exceptional retained value, and a constant tail. If there is no exceptional value, take x to be the first entry in the constant tail. Increasing the common tail under the box, order and p-budget constraints cannot lower the pooled score: the support representation from the prior reduction maximizes z paired with nonnegative coefficients. This gives exactly the y above. All tested vectors are feasible, so the prior sharp cut construction establishes equality, not just an upper bound.

## Ambient ℓ∞: two competing shapes

For any 1≤p≤∞, the exact worst whole-cube error in ambient ℓ∞ is

    max( min(ε,1), (r + min(k, ε k^(1−1/p)))/d ).

The largest pooled entry is the maximum prefix mean of the original coefficient list. Prefixes contained in z have maximum z₁, and after appending ones the prefix mean increases up to the full-list mean. Maximizing z₁ gives the concentrated retained vector (min(ε,1),0,…,0); maximizing the full-list mean gives the uniform retained vector with entries min(1,ε/k^(1/p)). The conventions also give the correct ℓ∞ retained formula by taking 1/p=0. For instance, 8D with k=5, p=2 and ε=0.8 gives exact ℓ∞ ambient error 0.8, versus roughly 0.599 from the diagonal cut. Even though the score is worst-case rather than pointwise, the sharp shape can switch with the tolerances and exponents.

Run `node projection/coordinate-reverse-norm-check.cjs` for 85,696 numerical power-concentration checks and 21,840 matching closed-form upper/witness checks. The proof is analytic; the numerical replay is not a certificate for a specific scalar maximizer. For pooling background, see [Bach, Appendix A.3](https://www.di.ens.fr/~fbach/2200000039-Bach-Vol6-MAL-039.pdf#page=210). No priority claim.
