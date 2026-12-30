# One missing coordinate view in dimension eight

In the setup of [balanced view schedules](coordinate-view-balance.md), take a known enclosing cube, dimension 8, five retained coordinates in every view and a shared error tolerance, in the norm range `1 < s ≤ p ≤ ∞`. Five distinct views are necessary and sufficient to match all 56 views' **worst whole-cube error bound** at any presaturation tolerance. If the match must survive losing any one view, at least **nine** distinct views are needed and **ten** suffice. This does not assert pointwise equivalence or reconstruction.

## Reduction and the ten-view design

Encode each view by its three omitted coordinates. Balance means nonnegative triple weights giving the same marginal on all eight coordinates. Scale the weights so that each coordinate has marginal 3. The five triples `123,456,478,578,678` have weights `3,2,1,1,1`; a disjoint second group of triples is `234,567,158,168,178` with the same weights. One group stays intact after any deletion.

For an incidence matrix A with m columns, let b be the size of the smallest positive balance support in the schedule. A support of smallest size has independent columns: a dependence permits motion preserving Aλ while maintaining nonnegativity until a coefficient vanishes. The same argument gives an independent support inside any feasible survivor. Rank is at least b, and the bounded balance polytope has dimension at most m minus rank. If it is a point or segment, its at most two vertices together omit at most 2(m−b) columns. A column that can vanish anywhere must vanish at a vertex. Thus such a polytope cannot tolerate every deletion if 2(m−b) < m.

## Excluding eight views

It is enough to rule out size eight: adding views cannot destroy one-loss robustness. A balanced five-triple support is unique up to coordinate permutation. It has a coordinate of degree one (15 incidences across eight vertices), and that triple has weight 3 and is disjoint from the other triples. Complement the remaining four triples on the other five coordinates to edges. Every vertex in this graph sees edge weight 2. A leaf forces an isolated edge, and the remaining three edges form a triangle. This gives exactly the five-triple group above. The checker tries all 20,825 extensions of that representative by three new triples; none preserves balance after losing each original triple.

If no five-triple support is present, b≥6 and a robust eight-view schedule must have rank exactly six. Indeed rank ≥7 gives a point or segment and at most four columns can be omitted across its vertices. Therefore b=6 and both extra triples must lie in the column span of a six-triple support.

Every independent positive six-triple support is covered by the following enumeration:
- If there is a coordinate of degree one, its triple is isolated as before. Complement the other five triples to edges on the other five vertices. The graph has positive equal weighted degrees and independent edge columns (a dependence of the complemented columns also has coefficient sum zero). A leaf would force an isolated edge, leaving four distinct edges on three vertices, impossible. So the graph has minimum degree two and, with five edges, is a 5-cycle.
- Otherwise all eight row degrees of its 0–1 incidence matrix are at least two. Their sum is 18, so there are either six rows of degree two and two of degree three, or seven rows of degree two and one of degree four. List the degree-two rows as multisets of pairs of the six column labels. Complete with the remaining rows so that every column has degree three. Row permutations do not affect the result. Keep just distinct columns with a strictly positive independent balance.

The checker retains 135 representative supports (not claimed pairwise nonisomorphic), tests 1,082 two-column span extensions, and finds no robust eight-view family. The exclusion is finite and computer-assisted. All pivot operations are exact on checked safe integers; consistency and positivity are tested on the resulting rows, without tolerance. The ten-view control also checks every marginal of its surviving weight certificates.

Run `node projection/coordinate-dropout-eight-check.cjs` from the repository root. The [nine-view exclusion](coordinate-dropout-nine.md) closes the remaining gap: ten is the exact minimum.

For terminology, the balance feasibility problem is a fractional perfect matching after normalizing the common marginal to one; see [Kühn, Osthus and Townsend](https://web.mat.bham.ac.uk/D.Kuehn/HypergraphMatchings3.pdf). The conclusion here concerns deletion of views and a particular whole-cube error guarantee.
