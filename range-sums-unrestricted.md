# Small range sums over prime fields

**Will Wild, independent researcher** · Research draft for review

Evaluate a polynomial $P$ at all $p$ inputs of a prime field, represent each output by its least integer in $[0,p-1]$, and add with multiplicity. Write $f(x)=[P(x)]$, $R(P)=\sum_x f(x)$ and $m=(p-1)/2$. We use the reduced degree and the quadratic character $\chi$ with integer values $0,\pm1$.

**Claim.** Let $k\ge2$ be an integer and $p>\exp(64k)$ prime. If $P$ is nonconstant and $R(P)=kp$, then

$$
\deg P\ge m-k+1.
$$

In degree at most $m$ we derive a representation by at most $k$ shifted powers. The [coefficient criterion and equality proof](range-sums.md) then apply. At $k=2$ both families below attain the bound. For $k\ge3$ equality is possible precisely for $p\equiv\pm1\pmod{2(k-1)}$. The size condition is sufficient and very conservative. The [exception at 13](range-sums.md#checks-and-limits) shows why a size hypothesis matters.

## The four-shift case

For $k=4$ every prime above three is $\pm1$ modulo six. Thus the minimum for sufficiently large primes is $(p-7)/2$. Write $H_c=(X-c)^m$. All minimizers are

$$
3+\frac{\sigma}{2}\big(H_{\beta+2h}-2H_{\beta+h}+2H_{\beta-h}-H_{\beta-2h}\big),
\qquad h\ne0,\quad \sigma=\pm1.
$$

For nodes $2,1,-1,-2$ and weights $1,-2,2,-1$ the first three moments vanish and the cubic moment is $12$. The two odd weights each add $p/2$ to the integer sum of the rational lift. This construction works for $p>16$. The lower bound for arbitrary polynomials takes more work.

For comparison, the earlier cases have the following minimizers for sufficiently large primes.

- $k=2$ — $2+(X-a)^m-(X-b)^m$ and $1+((X-a)^m-(X-b)^m)/2$, with distinct $a,b$ in either order.
- $k=3$ — $2\pm((X-a-h)^m-2(X-a)^m+(X-a+h)^m)/2$ with $h\ne0$.

## Recover a short expansion

Assume $\deg P\le m$ and $R(P)=kp$. Write $\mathbb E$ for a uniform mean. Let $M_{xa}=\chi(x-a)$ and $J$ be the all-ones matrix. Both row and column sums of $M$ vanish, and

$$
MM^\top=M^\top M=pI-J.
$$

The diagonal products sum to $p-1$. Off the diagonal the substitution $(x-a)/(x-b)$ takes all values except $1$, giving $-1$.

Set $h=M^\top f/p$. Every $p h(a)$ is congruent to the negative of the coefficient of $X^m$ in $P$. Indeed, the sum of $P(x)(x-a)^m$ in the field picks out minus its coefficient of degree $p-1$. Thus $\exp(2\pi i h(a))$ is constant, even at degree $m$.

Put $\theta_x=2\pi f(x)/p$ and $T=\sum_x\theta_x=2\pi k$. For each $a$, replace the exponential by the product of $\cos\theta_x+i\chi(x-a)\sin\theta_x$ over $x$. Only the factor at $x=a$ changes, with error $1-\cos\theta_a\le\theta_a$. Every nonconstant term in the product expansion has a character average at most $(j-1)/\sqrt p$ in absolute value by Weil, where $j$ is the number of sine factors. The absolute coefficients weighted by $j$ sum to at most $\sum_x|\sin\theta_x|\prod_{y\ne x}(1+|\sin\theta_y|)\le Te^T$. Averaging gives

$$
\left|\prod_x\cos\theta_x\right|\ge1-T/p-Te^T/\sqrt p.
$$

Let $b_x$ be the nearest integer to $2f(x)/p$ and $u_x=f(x)/p-b_x/2$. Then $b_x\in\{0,1,2\}$, $\sum b_x\le4k$, and $|u_x|\le\min(1/4,f(x)/p)$. The bound $|\cos(2\pi u)|\le\exp(-8u^2)$ for $|u|\le1/4$ gives $8\sum u_x^2\le-\log(1-\epsilon)\le2\epsilon$ for $\epsilon=T/p+Te^T/\sqrt p<1/2$.

The coordinates of $Z=2M^\top u=2h-M^\top b$ have a common fractional part. Subtract its representative in $(-1/2,1/2)$ from every entry to get integers $d_a$. There are no ties since the denominator divides $p$. We have $|d_a|\le2|Z_a|\le4k$ and

$$
D=\sum_a|d_a|\le\sum_a d_a^2\le16p\sum_x u_x^2\le4p\epsilon\le e^{10k}\sqrt p.
$$

Here $4(T+Te^T)\le56k e^{7k}\le e^{10k}$ and $D/p<e^{-22k}$. Writing $A_a=d_a/2$, $K=k-\sum b_x/2$, $S=MA$, the matrix identity gives the exact real equality

$$
f(x)=p b_x/2+K+S(x).
$$

Twice this identity modulo two shows $d_x-b_x$ has constant parity, since $\chi(x-a)$ is odd except at $x=a$. Both vanish somewhere because $D+4k<p$. Hence $d_x\equiv b_x\pmod 2$. Reduction gives $P=K+\sum_a A_a(X-a)^m$. This is already the shortest representation. Any other representation of at most this length differs on at most $2D\le m$ nodes and the [Vandermonde argument](range-sums.md#step-3-bound-cancellation) forces equality of all coefficients.

## The weighted estimate

Let $U$ be a nonempty subset of the field, with signs $\sigma_a$ and positive integer weights $w_a$. Set $w_x=0$ off $U$. Define

$$
D=\sum_a w_a,\qquad Q=\sum_a w_a^2,\qquad Y(x)=\sum_{a\in U}\sigma_aw_a\chi(x-a).
$$

Write $r_x$ for the minimum total weight of disagreements between $\sigma_a\chi(x-a)$ and a common sign $\eta=\pm1$, counting a zero against either choice. Write $z_+=\max(z,0)$.

**Lemma 5.1.** If $D\le m$ and $1\le L<D/2$ is an integer, put $v=D-2L$. Then

$$
\sum_x(L-r_x)_+(D-L-r_x)_+\le L(m+v)+\frac p4(Q-D).
$$

**Proof.** Take $N=D-L-1$, $n=m+N$ and $G(T)=\prod_a(T-a)^{w_a}$. For $\deg q<L$ form a rational function by taking the coefficient of $(T-a)^{-1}$ in the entire product inside each residue.

$$
F_q(X)=\sum_a\sigma_a\operatorname{Res}_{T=a}
\left[\frac{q(T)(X-T)^n}{G(T)}
\left(1-\frac{T-a}{X^p-a}\right)^{-m}\right].
$$

**At infinity.** Since $D-1\le n<p$, only the constant term of the last factor contributes to the polynomial part in $X$. Its leading $D$ coefficient slots give, up to nonzero binomial factors, the sums of the signed residues of $T^j q(T)/G(T)$ for $0\le j<D$. If $q\ne0$, take a node with $h=\operatorname{ord}_a q<w_a$. A polynomial of degree below $D$ congruent to $(T-a)^{w_a-1-h}$ modulo $(T-a)^{w_a}$ and to zero modulo the other node powers exists by the Chinese remainder theorem. In place of $T^j$ it gives one nonzero residue. Thus the polynomial parts are independent for a basis of $q$'s.

Let $W$ be the Wronskian of that basis of functions, with ordinary derivative orders $0,\ldots,L-1$. A constant basis change only rescales it. Choose distinct leading degrees $e_i\le n<p$. Their falling factorials give a nonzero Vandermonde determinant. Hence $W\ne0$ and

$$
-\operatorname{ord}_\infty W=\sum_i e_i-\binom L2\le Ln-2\binom L2=L(m+v).
$$

**Forced zeros.** Fix $x$ and a minimizing sign. Require $q$ to vanish to order at least $w_a$ at each bad node. This leaves dimension $g=(L-r_x)_+$. All bad summands then vanish identically, including the one at $a=x$ if present. At a good node substitute $X=x+Z$. Through order $N<p$ we may replace $X^p-a$ by $x-a$. At order $0\le j\le N$, the factor $(x-T)^m$ cancels against the correction factor, leaving $(x-a)^m=\chi(x-a)$. Consequently

$$
[Z^j]F_q(x+Z)=\eta\binom nj\sum_a\operatorname{Res}_{T=a}
\frac{q(T)(x-T)^{N-j}}{G(T)}=0.
$$

The numerator has degree at most $D-2$, so the sum is zero by partial fractions at infinity. Thus these $g$ functions have order at least $D-L$.

### Zeros and poles at the same input

We need the following inequality even when $x$ is a node.

$$
\operatorname{ord}_x W\ge g(v+g)-\frac p4w_x(w_x-1).
$$

Start the basis with the $g$ functions just obtained. At $x=a\in U$ write $w=w_a$ and $G_a=G/(T-a)^w$. Split each column into the local $a$ term and the remaining regular part. The local term is $\sigma_a\sum_{i=0}^{w-1} c_i(q)B_i(X)$ where

$$
c_i(q)=[z^{w-1-i}]\frac{q(a+z)}{G_a(a+z)},\qquad
B_i(X)=\sum_{h=0}^i(-1)^h\binom nh\binom{m+i-h-1}{i-h}(X-a)^{n-h-p(i-h)}.
$$

This uses $X^p-a=(X-a)^p$. Expand the determinant by columns. Choose $s$ local columns among the last $L-g$, then one $B_i$ in each. Repeated $i$ give proportional columns and vanish. **Only then** expand each $B_i$ in $h$. Repeated $h$ also give proportional derivative columns, because the powers differ by a multiple of $p$ and their ratio has derivative zero. The sum of the selected exponents is therefore at least

$$
sn-p\sum i+(p-1)\sum h\ \ge\ sn-ps(w-s)-\binom s2.
$$

Here $\sum i\le s(w-1)-\binom s2$ and $\sum h\ge\binom s2$. The $L-s$ regular columns include the $g$ high-order functions. In a nonzero term, elimination among the regular functions over the ground field gives distinct orders, at least $g$ of them at least $D-L$. Their total is at least

$$
\binom{L-s-g}{2}+g(D-L)+\binom g2.
$$

Off the support take $w=s=0$. Derivatives lose at most $\binom L2$ in total. Adding the estimates and subtracting that loss gives

$$
g(v+s+g)+s(m+v)-ps(w-s)\ge g(v+g)-\frac p4w(w-1).
$$

Indeed $v\ge1$ and $(w-2s)(w-2s-1)\ge0$ for integers. Summing the resulting local bounds proves Lemma 5.1 by the bound at infinity, since there are no other finite poles.

### A lower bound for the mean absolute value

The diagonal correction matters. We have $2r_x=D+w_x-|Y(x)|$. Four times the summand in Lemma 5.1 equals $((|Y(x)|-w_x)_+^2-v^2)_+$. Replacing this by $(Y(x)^2-v^2)_+$ costs at most $2D\sum_x w_x=2D^2$ in total. Since $\sum_x Y(x)^2=pQ-(\sum_a\sigma_aw_a)^2$,

$$
\sum_x\min(Y(x)^2,v^2)\ge pQ-3D^2-4L(m+v)-p(Q-D)\ge pv-5D^2.
$$

Let $A=5D^2/p$. Choose the first integer $v_0\ge1+A$ of the parity of $D$. Divide by $pv^2$ and sum for $v=v_0,v_0+2,\ldots,D-2$. The right side sums to at least $\frac12\log(D/v_0)-1$ by integral comparison since $A\sum_{j\ge v_0}j^{-2}\le1$. For integer $y$, splitting at $|y|$ gives $\sum_{j\ge1}\min(y^2/j^2,1)\le 2|y|$. Thus

$$
\log\frac D{3+5D^2/p}\le 4\mathbb E|Y|+2.
$$

This also holds trivially if $v_0\ge D$.

## Why at most k shifts survive

Apply the estimate with $w_a=|d_a|$ on the nonzero support and $\sigma_a=\operatorname{sgn}(d_a)$. Then $Y=2S$. Since $S=pu-K$, $K=\sum_xu_x$ and $\sum_x|u_x|\le k$, we have $\mathbb E|Y|\le4k$. Thus

$$
D\le e^{16k+2}(3+5D^2/p).
$$

We already know $D/p<e^{-22k}$. The quadratic term is less than $D/2$, so $D\le6e^{16k+2}\le e^{18k}$.

If there are at least $s=k+1$ shifts, choose $s$ of them in $B$, put $E=\{x:b_x\ne0\}$, and set

$$
I(x)=\mathbf1_{x\notin B\cup E}\prod_{a\in B}\frac{1-\operatorname{sgn}(d_a)\chi(x-a)}2.
$$

Put $\Delta=s/\sqrt p+(4k+s)/p\le2s/\sqrt p$. Expanding the product and using Weil gives $\mathbb E I\ge2^{-s}-\Delta$ and $|\mathbb E(I\chi(x-c))|\le\Delta$ for every $c\notin B$. Each nonconstant product has at most $s+1$ distinct factors, and deleting the excluded sites costs at most $(4k+s)/p$.

On $I=1$ the selected signs minimize their contributions. By parity,

$$
K-\frac12\sum_{a\in B}|d_a|
\le k-\sum_{a\in B}\left\lceil\frac{|d_a|}{2}\right\rceil\le-1.
$$

Hence $0\le\mathbb E(If)\le-2^{-s}+(1+D/2)\Delta<0$, since $(2+e^{18k})(k+1)e^{-32k}<2^{-k-1}$. This contradiction gives at most $k$ shifts. The [bounded-shift theorem](range-sums.md) applies with $s=k$. Larger degrees already satisfy the degree inequality.

**Open questions.** How small can the sufficient threshold be? When the congruence fails, the bound improves to $m-k+2$ by integrality. Determining the minimum in all these classes remains open here.

## Checks and references

Run `python -m unittest -v` in the repository root with Python 3.10+. The [weighted tests](test_weighted.py) compare 65,170 cases with repeated weights to direct disagreement counts, compute five Wronskians over finite fields after clearing denominators and check 3,864 affine parameter choices at $k=4$. For $p=17$, weights $2,5$ at $0,1$ and $L=3$, the determinant has order $-2$ at zero even though one column is forced to vanish there. The [other tests](test_range_sums.py) cover reconstruction, unit weights, bounded examples and echo rings.

For context see [Kiss, Markó, Nagy and Somlai, Problem 5.2](https://arxiv.org/pdf/2311.06136v3#page=27), [Hanson and Petridis](https://doi.org/10.1112/plms.12322), [Guruswami and Kopparty](https://doi.org/10.1007/s00493-014-3169-1) and [Cochrane](https://arxiv.org/abs/2612.36673v1). The weighted estimate is proved here. This AI-assisted draft awaits independent human review.
