# How long does an echo ring remember its start?

Feed each output of the [uneven echo ring](README.md#uneven-weights-around-the-ring) back into the ring. For example, over $\mathbb F_7$, two resonant rings of length six can both have seven preimages per possible output, yet one settles after one step and the other takes six. No ring of length six takes exactly four or five steps in the worst case.

The update is $E(x)_i=a_i x_i+b_i x_{i+1}$ with cyclic indices, prime $p$ and all $b_i\ne0$. Write $H$ for the maximum, over starting states, of the number of steps before the first periodic state. A permutation has $H=0$. By the one-lap calculation, this happens unless $\prod_i(-a_i)=\prod_i b_i$. Assume equality from now on. In particular all $a_i$ are nonzero.

## Read the transient from a histogram

Count the reciprocal weights $M_u=\#\{i:a_i^{-1}=u\}$ for $u\in\mathbb F_p^\times$. Let $D$ be the largest power of $p$ dividing all the counts, ignoring zero entries. Interpolate the unique polynomial $f$ of degree at most $p-2$ with

$$
f(u)=M_u/D\bmod p\qquad(u\ne0).
$$

At least one value is nonzero. Then the exact maximum transient is

$$
\boxed{H=D(p-1-\deg f).}
$$

In particular, permuting the $a_i$ and changing any of the $b_i$ while keeping resonance preserves this statistic. Each feasible output after $j$ updates has exactly $p^{\min(j,H)}$ initial states.

**Proof.** The characteristic polynomial is

$$
\det(TI-E)=\prod_i(T-a_i)-\prod_i b_i
=\left(\prod_i(-a_i)\right)\left(\prod_{u\ne0}(1-uT)^{M_u}-1\right).
$$

For length at least two, only the identity and the cyclic shift contribute to the determinant. At length one the single matrix entry is $a_1+b_1$ and the formula still holds.

Resonance gives a one-dimensional kernel by the recurrence. The images of successive powers form a descending chain. Each strict drop in dimension is exactly one, since restricting $E$ to an image cannot enlarge its kernel. After the first equality the map permutes the stable image, which contains precisely the periodic states. The number of drops is therefore $H$, proving the preimage count by rank-nullity. On the quotient by that image, $E$ is nilpotent on a space of dimension $H$. The characteristic polynomial factors into that of the restriction and that of the quotient, so the multiplicity of zero is exactly $H$.

Put $G(T)=\prod_{u\ne0}(1-uT)^{M_u/D}$. Frobenius gives $G(T)^D-1=(G(T)-1)^D$. To find the first nonconstant term of $G$, use the formal series

$$
-\frac{TG'(T)}{G(T)}
=\sum_{j\ge1}\left(\sum_{u\ne0}f(u)u^j\right)T^j.
$$

For $1\le j\le p-1$, the inner sum is minus the coefficient of $X^{p-1-j}$ in $f$: the sum of a positive power over the nonzero elements vanishes unless its exponent is divisible by $p-1$, and the only such exponent in the expansion is $p-1$. Hence the first nonzero index is $q=p-1-\deg f$. Since $q<p$ and $G(0)=1$, differentiation cannot hide any term of degree $1$ through $q$. The first nonconstant term of $G$ has degree $q$, giving the formula.

## Construct a ring of a prescribed height

Conversely, choose any nonzero polynomial $f$ of degree at most $p-2$, take $[f(u)]$ copies of $a=u^{-1}$ for each $u\ne0$, and set $b_i=-a_i$. Here brackets mean the least nonnegative representative. This is a resonant ring with $D=1$. Its length is

$$
N=R(f)-[f(0)],\qquad R(f)=\sum_{u\in\mathbb F_p}[f(u)].
$$

Adding $p$ copies of any one reciprocal weight preserves $f$ and $D$. Repeating every site $p^e$ times then multiplies the length and the maximum transient by $p^e$.

The [two-shift counterexample](range-sums.md#a-counterexample-for-every-fixed-k-greater-than-one) with $k=2$ gives $H=(p+1)/2$ for every prime $p\ge5$. At $p=7$ the multiplicities for reciprocal weights $1,\ldots,6$ are $(3,2,0,4,0,2)$. The ring has length eleven and $H=4$. Its ranks after zero through five steps are $11,10,9,8,7,7$.

The equality construction with $k=3$, $p=13$ gives $f=3+2X^2+2X^4$, length $39-3=36$ and $H=8$. Using the same polynomial on all nonzero inputs links an integer sum of field representatives to an orbit statistic.

## A sharp threshold for filling all intermediate heights

Fix an odd prime $p$, reduced length $N=n/D$, and let $c=[-N]$ in $\mathbb F_p$. In the following statements each height may use its own ring, always with this reduced length. The height is measured in units of $D$.

- **All** heights $1,\ldots,p-2$ occur if and only if $N\ge p(p-1)/2-c$.
- Height $p-1$ occurs if and only if $c\ne0$ and $N\ge(p-1)c$.

**Proof.** The histogram forces $f(0)=c$ because the sum of $f$ over the whole field vanishes modulo $p$. Conversely, for any nonzero $f$ of degree at most $p-2$ with this constant coefficient, the base length $\sum_{u\ne0}[f(u)]$ is congruent to $N$ modulo $p$. Thus it suffices that this length be at most $N$: add groups of $p$ sites to fill the gap.

Height $p-1$ requires the nonzero constant $c$, proving the second claim. Height $p-2$ requires a nonconstant linear polynomial. Its values over the whole field permute the residues, so the base length is exactly $p(p-1)/2-c$. This proves necessity in the first claim.

For sufficiency fix any degree $1\le d\le p-2$. Average the base length of $c+AX^d$ over all $A\ne0$. At each nonzero input the values run exactly through the field except $c$. The $p-1$ inputs therefore give mean total length $p(p-1)/2-c$. Some choice of $A$ meets or beats that mean. Filling the gap realizes the desired height $p-1-d$.

**The opening example.** At $p=7$, $n=6$, necessarily $D=1$. The constant histogram $1$ gives $H=6$, and six copies of the same reciprocal give $H=1$ by the first power sum. To see the gap directly, any histogram with $H\ge4$ has degree at most two. If it is nonconstant it has at most two zeros on the six nonzero inputs. In fact a linear histogram costs $20$ sites. For a quadratic, each value occurs at most twice on the whole field. The sum of its seven least representatives is at least $0+0+1+1+2+2+3=9$, whereas length six and $c=1$ require a sum of seven. So only the constant histogram survives. At lengths $6,13,20$, all with $c=1$, height six is possible throughout, while height five first appears at twenty.

The link between the stable image and transients is classical. See [Rohde and Zerz, Lemmas 4–5](https://publications.rwth-aachen.de/record/997085/files/997085.pdf#page=3) and [Kiss, Markó, Nagy and Somlai, Lemma 2.1](https://arxiv.org/pdf/2311.06136v3#page=4) for the power-sum identity. The arguments here specialize these facts to spatially varying weights and give inverse constructions. See [the executable checks](test_range_sums.py).
