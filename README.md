# Weird Math

Mathematical explorations and solved problems. Novelty is not established; these results make no claim about P versus NP or cryptographic security.

## Two shifted powers and a small range sum

What happens when you add up a polynomial's values as ordinary integers, choosing representatives from 0 through p−1? For every fixed integer k ≥ 2 and every prime p > k+2, the polynomial

$$
k+X^{(p-1)/2}-(X-1)^{(p-1)/2}
$$

has sum kp and degree (p−3)/2. This gives a negative answer to [Problem 5.2 in *On polynomials of small range sum*](https://arxiv.org/pdf/2311.06136v3#page=27).

- [Counterexample and the bounded-shift theorem](range-sums.md). Chebyshev nodes characterize equality for k ≥ 3 in the stated range.
- [Small range sums over prime fields](range-sums-unrestricted.md). The draft proves that for $k\ge2$ and $p>\exp(64k)$, nonconstant polynomials of range sum $kp$ have degree at least $(p-1)/2-k+1$. For $k\ge3$ the bound is attained exactly when $p\equiv\pm1\pmod{2(k-1)}$. In particular, the minimum at $4p$ is $(p-7)/2$ for sufficiently large primes.
- [Exact integer reconstruction](range_sums.py) recovers the shifted powers from a table of values. The [weighted tests](test_weighted.py) check character sums and compute local orders of rational Wronskians.
- [Iterating an uneven echo ring](echo-transients.md). The same polynomials determine how long a ring can take to enter a cycle. For six sites over the field of seven elements, the possible positive maximum times are 1, 2, 3 and 6.

Run `python -m unittest -v` from the repository root with Python 3.10 or newer. The [finite checks](test_range_sums.py) use only the standard library.

## Weighted echo rings

Let p be prime, n >= 1, and a, b in F_p with b != 0. Put x_1, ..., x_n on a ring, with x_(n+1) = x_1.

Define the echo e_i = a x_i + b x_(i+1). Given the echoes, how many rings produce them?

Set q = -a/b and c_i = e_i/b. The recurrence x_(i+1) = q x_i + c_i gives x_1 = q^n x_1 + C after one lap.

Here C = sum from i=1 to n of q^(n-i)c_i, so closure is (1 - q^n)x_1 = C.

If q^n != 1, there is exactly one ring: x_1 = C/(1 - q^n), and the recurrence determines the rest. If q^n = 1 and C = 0, every choice of x_1 works, giving p rings. If q^n = 1 and C != 0, no ring works. The convention q^0 = 1 includes q = 0.

Thus the echo map has either p^n possible outputs, each with one preimage, or p^(n-1) possible outputs, each with p preimages. The latter case occurs exactly when q^n = 1; its compatibility condition is C = 0.

Example: over F_5 with n = 3 and a = b = 1, q = 4 and q^3 = 4. The ring (1, 2, 3) gives echoes (3, 0, 4). Here C = 3 + 4 = 2, and (1 - 4)x_1 = 2 gives x_1 = 1.

For a resonant example, take F_5, n = 4 and a = b = 1. Then q^4 = 1, and the echoes are possible precisely when -e_1 + e_2 - e_3 + e_4 = 0 in F_5. Each possible echo vector comes from five rings.

## Uneven weights around the ring

Allow a different pair of weights at each position: e_i = a_i x_i + b_i x_(i+1), with each b_i nonzero. Put q_i = -a_i/b_i and c_i = e_i/b_i. Define Q as the product of all q_i, and C as the sum over i of c_i times the product of q_j for j > i. An empty product is 1.

Composing the n affine steps gives x_1 = Q x_1 + C. Hence Q != 1 gives a unique ring; Q = 1 gives p rings if C = 0 and none otherwise. This also works when some q_i are zero. The same output counts as above follow because the coefficient of c_n in C is 1.

Example over F_5: q = (2, 3, 1), c = (1, 2, 0). Then Q = 1 and C = 3 + 2 + 0 = 0. Starting with x_1 = 0 produces (x_1, x_2, x_3) = (0, 1, 0); all five starting values close.

## Fibonacci walks in finite fields

Over F_p, iterate T(u, v) = (v, u + v). Its inverse is T^(-1)(u, v) = (v - u, u), so the walk is a permutation of the p^2 states. Every orbit is periodic from its first step, with no transient tail. The zero state is fixed, and any nonzero orbit has length at most p^2 - 1.

A sign-flipping quantity is I(u, v) = v^2 - u v - u^2. Direct expansion gives I(T(u, v)) = -I(u, v), so I^2 is conserved. For odd p, any orbit with I != 0 has even period: an odd return would require I = -I.

In F_2, (1, 0) cycles through (0, 1) and (1, 1) back to (1, 0), with period 3. This does not contradict the even-period conclusion, which assumes odd p.
