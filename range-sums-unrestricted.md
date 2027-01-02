# Minimum degrees at range sums 2p and 3p

Let $p$ be an odd prime, $m=(p-1)/2$, $f(x)=[P(x)]\in\{0,\ldots,p-1\}$ and $R(P)=\sum_x f(x)$. Degrees are reduced. Write $\chi$ for the quadratic character with integer values $0,\pm1$.

**Result.** For all sufficiently large primes the minimum nonconstant degree at $R(P)=2p$ is $m-1$. At $R(P)=3p$ it is $m-2$. The argument starts from the values of an arbitrary polynomial. For every fixed $k\ge2$ it gives the unrestricted lower bound $m-O_k(\sqrt p)$ at $R(P)=kp$.

The minimizers, with distinct nodes and parameters in the prime field, are

- $k=2$ — $2+(X-a)^m-(X-b)^m$ and $1+((X-a)^m-(X-b)^m)/2$, allowing $a,b$ to swap.
- $k=3$ — $2\pm((X-a-h)^m-2(X-a)^m+(X-a+h)^m)/2$ with $h\ne0$.

These are asymptotic statements. At $p=13$ there is a degree-four polynomial of sum $26$, below $m-1=5$. See the [example and bounded-shift theorem](range-sums.md).

## Recover a short expansion

Assume $\deg P\le m$ and $R(P)=kp$. All implicit constants can depend on fixed $k$. Let $M_{xa}=\chi(x-a)$ and $J$ be the all-ones matrix. Both row and column sums of $M$ vanish, and

$$
MM^\top=M^\top M=pI-J.
$$

The diagonal products sum to $p-1$. Off the diagonal the substitution $(x-a)/(x-b)$ takes all values except $1$, giving $-1$.

Set $h=M^\top f/p$. Every $p h(a)$ is congruent to the negative of the coefficient of $X^m$ in $P$. Indeed, the sum of $P(x)(x-a)^m$ in the field picks out minus its coefficient of degree $p-1$. Thus $\exp(2\pi i h(a))$ is constant, even at degree $m$.

Put $\theta_x=2\pi f(x)/p$ and $T=\sum_x\theta_x=2\pi k$. For each $a$, replace the exponential by the product of $\cos\theta_x+i\chi(x-a)\sin\theta_x$ over $x$. Only the factor at $x=a$ changes, with error $1-\cos\theta_a\le\theta_a$. Every nonconstant term in the product expansion has a character average at most $(j-1)/\sqrt p$ in absolute value by Weil, where $j$ is the number of sine factors. The absolute coefficients weighted by $j$ sum to at most $\sum_x|\sin\theta_x|\prod_{y\ne x}(1+|\sin\theta_y|)\le Te^T$. Averaging gives

$$
\left|\prod_x\cos\theta_x\right|\ge1-T/p-Te^T/\sqrt p.
$$

Let $b_x$ be the nearest integer to $2f(x)/p$ and $u_x=f(x)/p-b_x/2$. Then $b_x\in\{0,1,2\}$, $\sum b_x\le4k$, and $|u_x|\le\min(1/4,f(x)/p)$. The bound $|\cos(2\pi u)|\le\exp(-8u^2)$ for $|u|\le1/4$ gives $\sum u_x^2=O_k(p^{-1/2})$.

The coordinates of $D=2M^\top u=2h-M^\top b$ have a common fractional part. Subtract its representative in $(-1/2,1/2)$ from every entry to get integers $d_a$. There are no ties since the denominator divides $p$. We have $|d_a|\le2|D_a|\le4k$ and

$$
t=\#\{a:d_a\ne0\}\le\sum_a d_a^2\le16p\sum_x u_x^2=O_k(\sqrt p).
$$

Writing $A_a=d_a/2$, $K=k-\sum b_x/2$, $S=MA$, the matrix identity gives the exact real equality

$$
f(x)=p b_x/2+K+S(x).
$$

Twice this identity modulo two shows $d_x-b_x$ has constant parity. It is even since both vanish somewhere for large $p$. Thus only $O_k(1)$ nonzero $A_a$ can be strictly half-integral. Reducing in the field gives $P=K+\sum_a A_a(X-a)^m$. The [Vandermonde argument](range-sums.md#step-3-bound-cancellation) gives $\deg P\ge m-t+1$ for nonconstant $P$. Any competing expansion with at most $t$ shifts differs on at most $2t\le m$ nodes, so the same argument forces equality of the field coefficients. This proves the general bound since higher degrees already satisfy it.

## A gap in the number of shifts

Write $\mathbb E$ for the uniform mean, $H=\sum|A_a|\asymp_k t$, $V=\mathbb E S^2$. Then

$$
V=\sum_a A_a^2-(\sum_a A_a)^2/p\ge(1-t/p)\sum_a A_a^2\gg t.
$$

Since $S=pu-K$, $\mathbb E|S|\le2k$. Outside $E=\{x:b_x\ne0\}$, $S\ge-k$. Globally $|S|\le H$. The mean of a product of three shifts has magnitude at most $2/\sqrt p$ by Weil for distinct shifts. With a repeated shift the absolute sum is at most one. Hence $|\mathbb E S^3|\le2H^3/\sqrt p$. Cauchy–Schwarz gives

$$
V^2\le\mathbb E|S|\ \mathbb E|S|^3
\le2k(2H^3/\sqrt p+2k^3+8kH^3/p).
$$

It follows that $t^2\ll_k1+t^3/\sqrt p$. Either $t$ stays bounded in terms of $k$, in which case the [bounded-shift theorem](range-sums.md) forces $t\le k$, or $t\asymp_k\sqrt p$.

## A Wronskian estimate allowing errors

Let $U$ have $2\le t\le m$ distinct elements and prescribe signs $\sigma_a=\pm1$. For each $x$ let $r_x$ be the smaller of the two disagreement counts between $\sigma_a\chi(x-a)$ and a common sign $\eta=\pm1$. A zero disagrees with both. For every integer $1\le L\le t/2$, writing $z_+=\max(z,0)$,

$$
\sum_x (L-r_x)_+(t-L-r_x)_+\le L(m+t-2L).
$$

**Proof.** Put $N=t-L-1$ and $\lambda_a=1/\prod_{b\in U\setminus\{a\}}(a-b)$. Lagrange interpolation gives $\sum_a\lambda_a R(a)=0$ for $\deg R\le t-2$. Consider the space of polynomials

$$
F_q(X)=\sum_{a\in U}\lambda_a\sigma_a q(a)(X-a)^{m+N},\qquad \deg q<L.
$$

It has dimension $L$. The top $t$ coefficients determine the weights by Vandermonde since $t-1\le m+N<p$, and the values of $q$ determine $q$.

Fix $x$, choose the better sign $\eta$ and impose $q(a)=0$ at the $r_x$ bad nodes. This leaves dimension at least $s=(L-r_x)_+$. For $0\le j\le N$ the coefficient of $Z^j$ in $F_q(x+Z)$ equals

$$
\eta\binom{m+N}{j}\sum_{a\in U}\lambda_a q(a)(x-a)^{N-j}=0.
$$

Indeed the exponent $m$ supplies the prescribed sign at good nodes, and $L-1+N=t-2$.

Take the Wronskian of a basis using derivative orders $0,\ldots,L-1$. Changing basis only rescales it. Choose distinct leading degrees below $p$. Their falling-factorial determinant is a nonzero Vandermonde determinant, so the Wronskian is nonzero and has degree at most $L(m+N)-2\binom L2=L(m+t-2L)$. At each $x$, choose a basis with distinct local vanishing orders. At least $s$ of them are at least $N+1=t-L$. Their sum together with the remaining orders is at least $\binom{L-s}2+s(t-L)+\binom s2$. The derivatives lose at most $\binom L2$ in each term. The local order is therefore at least $s(t-2L+s)$. Summation proves the estimate.

### Signed sums have growing mean absolute value

For $t\le C\sqrt p$, $Y(x)=\sum_{a\in U}\sigma_a\chi(x-a)$ satisfies $\mathbb E|Y|\gg_C\log(2t)$ for sufficiently large $p$. To see this, set $v=t-2L$. Off $U$ four times the Wronskian summand equals $(Y^2-v^2)_+$. At nodes replace $|Y|$ by $(|Y|-1)_+$, costing at most $2t^2$ in total. Since $\sum Y^2=pt-(\sum\sigma_a)^2$,

$$
\sum_x\min(Y(x)^2,v^2)\ge pt-3t^2-4L(m+v)\ge pv-5t^2 .
$$

Take $v=2^j+(t\bmod 2)$ for $j\ge1$ and $10(C^2+1)\le v\le t/2$. Each such scale contributes at least $1/2$ to the mean after dividing by $v$. At each $x$, $\sum_v\min(Y^2/v,v)=O(|Y|)$ by geometric summation on either side of $|Y|$. For bounded $t$ use $\mathbb E|Y|\ge\mathbb E Y^2/t\ge1-t/p$.

Consequently in the large branch at least two integer magnitudes of $A_a$ occur on a positive fraction of the support each. Indeed, let $\lambda$ be the most frequent magnitude and $h$ count the other nonzero weights. If $h\le t/2$, write $S=\lambda Y+Z$ with $Y$ the signed sum on $t-h$ nodes. Orthogonality gives $\mathbb E Z^2=O_k(h)$. Thus at the above scales for $t-h$ nodes,

$$
v/2\le\mathbb E\min(Y^2,v^2)\ll_k\mathbb E\min(S^2,v^2)+h .
$$

At $v\ge C_k(1+h)$ for large enough $C_k$, each scale contributes $\gg_k1$ to $\mathbb E\min(S^2/v,v)$. The bounded mean of $|S|$ forces $t/(1+h)$ bounded. Hence $h\gg_k t$, which also holds when $h>t/2$. There are only boundedly many magnitudes and boundedly many strictly half-integral sites.

## Ruling out the large branch

We prove $t\le2$ for $k=2$ through degree $m$, and $t\le3$ for $k=3$ below degree $m$. Suppose otherwise along primes tending to infinity. Then $t\asymp\sqrt p$. Let $U$ be the support of $A$. Off $E\cup U$ put $v_x=\min(f(x),3)$ and elsewhere set $v_x=0$.

**Baseline.** We claim $\sum v_x\ge(K-1)p-O(\sqrt p)$. This is immediate for $K\le1$. If $\deg P<m$ then $\sum d_a=0$ in the field and hence in the integers by the support bound. Thus $\sum b_x$ is even and $K$ integral in that case.

- For $k=2$, $K=2$ gives integer weights and constant parity off $U$. Odd parity gives at least one per site. Even parity gives at least two on $p-m-O(\sqrt p)$ sites by the root bound for $P$. For $K=3/2$ there is one odd $d_a$. Its character switches the parity, giving at least one on $p/2-O(\sqrt p)$ sites.
- For $k=3$ and degree below $m$, $K=3$ gives odd parity off $U$ since $\sum A_a=0$. At most $m$ sites have $f=1$ by the root bound for $P-1$, so $\sum v_x\ge2p-O(\sqrt p)$.
- For $k=3$, $K=2$ gives one $b_x=2$ or two equal to one. The former has even parity off $E\cup U$. In the latter case subtract $1/2$ from each of the two half-integral weights at $a,b$. The remaining integer weights sum to $-1$, so off the excluded sites $f$ has the parity of $Q=1+(\chi(x-a)+\chi(x-b))/2$. The frequencies of $0,1,2$ for $Q$ away from the nodes are $1/4,1/2,1/4$ up to $O(1/p)$ by character orthogonality. The parity minimum contributes $p/2-O(\sqrt p)$. Among the $3p/4-O(\sqrt p)$ sites with $Q=0,1$, at most $m$ can have $f=Q$ since $Q$ has leading coefficient one in degree $m$. Each remaining site adds at least two beyond parity, proving the claim.

**Forced magnitudes.** Put $w_x=f(x)-v_x$ off $E$ and zero on $E$. Then $w_x\ge0$ and $\sum w_x\le p+O(\sqrt p)$ by the baseline and $\sum(K+S)=Kp$. The $O(1)$ omitted sites have $|S|=O(\sqrt p)$. Since $v$ is bounded and $\sum |S|\le2kp$,

$$
p\sum A_a^2+O(p)=\sum S^2+O(p)=\sum w_x S(x)
\le H(p+O(\sqrt p)).
$$

Only boundedly many weights are strictly half-integral, so their total contribution to $\sum_a(A_a^2-|A_a|)$ is bounded. The last display bounds this sum from above, and every integer magnitude above one contributes at least two. All but boundedly many nonzero weights therefore have magnitude one, contradicting the requirement of two frequent magnitudes. This proves the claimed shift bounds.

The [bounded-shift classification](range-sums.md) now gives both minima. At $k=2$, vanishing of the top coefficient forces opposite weights $d=\pm1$ or $\pm2$. At $k=3$ every odd prime is $\pm1$ modulo four, so the three equally spaced Chebyshev nodes are available.

## What remains

For fixed $k\ge4$, could degree below $m-k+1$ occur for arbitrarily large primes? Such a family would give sets $B,D$ of size $\asymp_k\sqrt p$ with $|\sum_{x\in B,a\in D}\chi(x-a)|\gg_k p$. Indeed $\mathbb E S^2\gg_k\sqrt p$ and $\mathbb E|S|\le2k$, so a fixed fraction of the squared mass lies on sites with $|S|\ge c_k\sqrt p$. Since $\max|S|\ll_k\sqrt p$ there are $\asymp_k\sqrt p$ such sites. Take $B$ to be the larger sign class there. Partition the support by its boundedly many nonzero values of $A_a$. At least one class $D$ gives the asserted bias, forcing $|D|\gg_k\sqrt p$.

The general step would follow from uniform cancellation at this scale. It remains conditional. See [Shkredov, Conjectures C and D](https://www.impan.pl/shop/en/publication/transaction/download/product/82083#page=2). For the polynomial methods compare [Hanson and Petridis](https://doi.org/10.1112/plms.12322), [Guruswami and Kopparty](https://doi.org/10.1007/s00493-014-3169-1) and [Cochrane](https://arxiv.org/abs/2612.36673v1). The Wronskian estimate above is proved directly.

Run `python -m unittest -v` with Python 3.10+ for the [finite checks](test_range_sums.py). They include all 2,535 polynomials of degree at most $m$ at $p=3,5,7$ and 42,072 signed support and parameter choices at $p=5,7,11$. The [reconstruction code](range_sums.py) uses exact integer arithmetic. This is an AI-assisted research draft.
