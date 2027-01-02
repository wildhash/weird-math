# How low can the degree go at range sum $kp$?

Let $p$ be an odd prime, $m=(p-1)/2$, and $[a]$ the representative of $a\in\mathbb F_p$ in $\{0,\ldots,p-1\}$. The **range sum** counts every input, with multiplicity, in the integers:

$$
R(P)=\sum_{x\in\mathbb F_p}[P(x)].
$$

[Problem 5.2 of Kiss, Markó, Nagy and Somlai](https://arxiv.org/pdf/2311.06136v3#page=27) asks whether for fixed $k>1$ and all sufficiently large primes, every polynomial with $R(P)=kp$ and degree at most $m$ has the form $c((aX+b)^m+1)+d$, with $a\ne0$. The same question appears on [page 27 of the accepted manuscript](https://unipub.lib.uni-corvinus.hu/13630/1/amc_3884.pdf#page=27).

## A counterexample for every fixed k greater than one

For every integer $k\ge2$ and every prime $p>k+2$, take

$$
\boxed{P(X)=k+X^m-(X-1)^m.}
$$

Write $\chi$ for the quadratic character, with integer values $-1,0,1$ and $\chi(0)=0$. Euler's criterion gives $x^m=\chi(x)$ in the field. The integer $k+\chi(x)-\chi(x-1)$ lies between $0$ and $p-1$, so it is already $[P(x)]$. Translation permutes the inputs. The two character sums cancel **as integers**, giving $R(P)=kp$.

The leading terms cancel too. The coefficient of $X^{m-1}$ is $m\ne0$, so the degree is exactly $m-1=(p-3)/2$. Since $p\ge5$, this is positive. Every nonconstant member of the proposed family has degree $m$. All degrees here are below $p$, so equality as functions gives the same contradiction.

For $p=7$ and $k=2$, the polynomial is $3X^2-3X+3$. Its values in input order are $3,3,2,0,4,0,2$, with sum $14$. The argument applies to infinitely many primes for each fixed $k$. The paper's main theorem concerns $k=1$, where the lower endpoint $k-2$ in this construction would be negative.

For $k=2,3$ the minimum degrees for sufficiently large primes are exactly $m-1,m-2$, respectively. The [unrestricted argument](range-sums-unrestricted.md) recovers shifts directly from the values, then applies the next theorem.

## A replacement bound for a bounded number of shifts

How much cancellation can one obtain by combining more shifted powers? Allow arbitrary field coefficients. Fix integers $s\ge1$ and $k\ge2$. Consider a nonconstant polynomial

$$
P(X)=C+\sum_{i=1}^r c_i(X-a_i)^m,\qquad
1\le r\le s,
$$

where the $a_i$ are distinct and $c_i\ne0$. Assume

$$
p>\max\left\{(s\,2^{s+1})^2,\ k\,2^{s+2}\right\}.
\tag{1}
$$

This explicit bound is sufficient. Its size comes from forcing all sign patterns to occur often.

**Theorem.** If $R(P)=kp$, then $r\le k$ and

$$
\deg P\ \ge\ m-r+1\ \ge\ m-\min(k,s)+1.
$$

For $s\ge k\ge3$, equality at $m-k+1$ is possible exactly when $p\equiv 1$ or $-1\pmod{2(k-1)}$. The equality cases are described below. For $k=2$ and $s\ge2$, the opening example already attains $m-1$.

### Step 1. Recover small integer coefficients

For a sign vector $\varepsilon\in\{-1,1\}^r$, let $N_\varepsilon$ count $x$ outside the shifts with $\chi(x-a_i)=\varepsilon_i$ for all $i$. Sum the product

$$
2^{-r}\prod_i(1+\varepsilon_i\chi(x-a_i))
$$

over the field. Outside the shifts this is the indicator for the pattern. Each excluded point contributes at most $1/2$. Every nonempty subset of $j$ factors in the expansion gives the quadratic character of a squarefree polynomial with $j$ distinct roots. The [Weil bound, Theorem 4.3](https://people.cs.uchicago.edu/~laci/HANDOUTS/weil.pdf) bounds that sum in absolute value by $(j-1)\sqrt p$. Consequently

$$
N_\varepsilon\ \ge\ \frac{p}{2^r}
 -\left(\frac r2-1+2^{-r}\right)\sqrt p-\frac r2
\ \ge\ \frac{p}{2^s}-s\sqrt p
\ >\ \frac{p}{2^{s+1}}.
$$

Every input with pattern $\varepsilon$ has the same integer output $v_\varepsilon=[C+\sum_i c_i\varepsilon_i]$. Nonnegativity and the range sum give $0\le v_\varepsilon\le B=k2^{s+1}<p/2$.

Along any edge of the sign cube that flips coordinate $i$ from minus to plus, the integer difference is congruent to $2c_i$ modulo $p$. All those differences lie in $[-B,B]$, an interval shorter than $p$. They are therefore the same nonzero integer $d_i$. Integrating along cube edges gives

$$
v_\varepsilon=K+\tfrac12\sum_i d_i\varepsilon_i,
\qquad K\in\tfrac12\mathbb Z,\qquad K\ge\tfrac12\sum_i|d_i|.
$$

Indeed, take $K$ to be the midpoint of opposite outputs and use the minimizing sign pattern. Reducing the identity in the field gives $C=K$ and $c_i=d_i/2$ there.

### Step 2. Account for the shifts themselves

At $x=a_i$, the expression $K+\tfrac12\sum_j d_j\chi(x-a_j)$ is the midpoint of the two cube values with the other signs fixed. It belongs to $[0,B]$. For even $d_i$ it is already an integer. For odd $d_i$ it is a half-integer and its least representative is obtained by **adding $p/2$**. This gives an integer below $p$ with the correct reduction in the field.

Let $o$ count the odd $d_i$. Each shifted character sums to zero. Summing over ordinary inputs and all exceptional points gives

$$
k=K+\frac o2\ \ge\ \sum_i\left\lceil\frac{|d_i|}{2}\right\rceil\ \ge\ r.
\tag{2}
$$

This explains why keeping track of the zeros of the characters matters.

### Step 3. Bound cancellation

For $0\le j<r$, the coefficient of $X^{m-j}$ is

$$
\frac{(-1)^j}{2}\binom mj\sum_i d_i a_i^j.
$$

Here $m\ge r$ by (1), so the constant term is separate and each binomial coefficient is nonzero in the field. If all $r$ coefficients vanished, the Vandermonde matrix on the distinct shifts would annihilate the nonzero vector $(d_i)$. This proves the bound.

## When equality forces Chebyshev nodes

Suppose $s\ge k\ge3$ and (1) holds. Put $n=k-1$. Up to relabeling and an invertible affine change of the **nodes**, the complete list attaining degree $m-n$ is

$$
u_j=\frac{z^j+z^{-j}}2,\quad
d_j=\sigma(-1)^j
\begin{cases}
1 & j=0,n,\\
2 & 0<j<n,
\end{cases}
\qquad
P(X)=k-1+\frac12\sum_{j=0}^n d_j(X-u_j)^m,
$$

where $\sigma\in\{1,-1\}$ and $z$ has order $2n$ in the algebraic closure. The nodes lie in the prime field exactly when $p\equiv\pm1\pmod{2n}$.

**Why only two endpoint weights can be odd.** Equality forces $r=k$, each $|d_i|$ equal to $1$ or $2$ by (2), and the moments of orders $0,\ldots,k-2$ to vanish. The zeroth moment gives $\sum_i d_i=0$ in the integers because $\sum_i|d_i|\le2k<p$. Thus $o$ is even. Make two multisets of nodes, one for each sign, giving node $a_i$ multiplicity $|d_i|$. Both have size $k-o/2$. Their first $k-2$ positive power sums agree.

If $o\ge4$, their common size is at most $k-2$. Newton's identities would then give identical monic root polynomials, impossible for disjoint nonempty supports. If $o=0$, halve all multiplicities. This forces $k$ even and the new size $k/2\le k-2$ gives the same contradiction. All divisions are valid since $p>2k$. Hence $o=2$ and $K=k-1$.

**Why the nodes are forced.** Normalize the two simple nodes to $1,-1$ by an invertible affine map. Vanishing of the initial moments is preserved by the binomial theorem. Let $A,B$ be the positive and negative monic root polynomials after normalization. Both have degree $n$ and their first $n-1$ power sums agree. By Newton's identities, $A-B$ is a nonzero constant. The product $AB$ has two simple roots and all its other roots double. Thus, for $F=(A+B)/(A-B)$,

$$
F^2-1=\frac{4AB}{(A-B)^2}=(X^2-1)G^2
$$

with $G$ a polynomial over the field. Substitute $X=(U+U^{-1})/2$. The Laurent polynomials $F(X)\pm (U-U^{-1})G(X)/2$ multiply to one and are exchanged by $U\mapsto U^{-1}$. A unit in a Laurent polynomial ring over a field has only one term, since the spans of the exponent ranges add under multiplication. The factors must therefore be $\lambda U^a,\lambda U^{-a}$ with $\lambda^2=1$. Taking their half-sum and comparing highest exponents gives

$$
F((U+U^{-1})/2)=\pm (U^n+U^{-n})/2.
$$

This is the Chebyshev identity. At $U=z^j$ the values alternate between $1$ and $-1$. The $n+1$ nodes are distinct because $U+U^{-1}$ determines the pair $\{U,U^{-1}\}$. They exhaust the $n+1$ roots of $AB$ without multiplicity. At roots of $A$ the value of $F$ is $-1$ and at roots of $B$ it is $1$, which forces the alternating signs. Frobenius fixes $u_1$ exactly when $z^p=z^{\pm1}$, equivalently $p\equiv\pm1\pmod{2n}$. This condition fixes every node.

**Conversely.** For the displayed nodes and weights, the rational lift with $K=k-1$ is between $0$ and $2k-2<p/2$. At each of the two endpoints it is strictly half-integral, so each adds $p/2$ to its sum, giving $R(P)=kp$. To check the degree, fold the terms indexed by $j$ and $2n-j$ together. For $0\le\ell\le n$ this gives

$$
\sum_{j=0}^n d_j u_j^\ell
=\frac{\sigma}{2^\ell}\sum_{h=0}^\ell \binom{\ell}{h}
  \sum_{j=0}^{2n-1} z^{j(n+\ell-2h)}.
$$

For $\ell<n$ every inner geometric sum vanishes. At $\ell=n$ only $h=0,n$ survive, giving $\sigma\,4n/2^n\ne0$. Thus the degree is exactly $m-n$. An affine change of nodes preserves both this first nonzero moment and the range-sum calculation, with the moment scaled by a nonzero factor. The construction itself only requires $p>4k$ and the congruence.

## Checks and limits

- **An equality example.** With $k=3$, $p=13$, the nodes $1,0,-1$ and weights $1,-2,1$ give $3+2X^2+2X^4$. Its degree is $4$ and its integer range sum is $39$.
- **A small-prime exception to the lower bound.** Also at $p=13$, take $k=2$ and $1+(X^6-2(X-1)^6+(X-2)^6)/2$. Its values are $6,2,6,3,0,0,2,1,1,2,0,0,3$. It has sum $26$ and degree $4<5$. Dropping the size hypothesis from the lower bound would be wrong.
- **What remains open here.** For fixed $k\ge4$, can a nonconstant polynomial with $R(P)=kp$ have degree below $m-k+1$ for arbitrarily large primes? The [new bound](range-sums-unrestricted.md) forces the minimum number of shifts in any such family to be of order $\sqrt p$.

The alternating half-weights are familiar from [Chebyshev interpolation, §5](https://people.maths.ox.ac.uk/trefethen/ATAP/first6.pdf#page=43). The proof above derives their necessity in this restricted range-sum problem. No priority claim is made. See [echo-ring dynamics](echo-transients.md) for an application and [the reproducible checks](test_range_sums.py) for finite examples.
