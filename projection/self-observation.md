# Claim-relative self-observation: a bounded measurement agent

A system report is a projection of internal state. Two distinct states that
produce the same observations may require different answers to a question.
The relevant question is not whether all state is recoverable, but whether
the particular claim is constant on the set of states compatible with the
available evidence.

This is a finite mathematical experiment, not a consciousness test or an
autonomous deployment. The executable has only a synthetic measurement
surface. It does not access the network, models, a real SIS instance, finances,
credentials, real user data, or any tools beyond its finite read fixture.

## Model

Eight possible workers, three direct selector bits, and eight independent
binary verification-receipt bits. Each bit represents explicit positive or
negative evidence in the same request, generation and verifier contract.
Missing or stale evidence is not a negative receipt. The claim is **the
active worker has a positive receipt matching the current snapshot**;
the worker's identity is a distinct claim. All transcripts are identical.

The rule selects the three available selector bits first; then it retains
all compatible worker IDs under the declared selector-error bound. It asks
only for their matching receipts. It stops at a conflict, budget exhaustion,
or complete agreement. A current generation/request/contract check gates
the synthetic release. Scope and error assumptions come from the fixture;
the observer never infers its own authority or alters the evaluation rules.

For noiseless reads, four adaptive coordinate readings resolve all 2,048
possible states. Any fixed universally resolving coordinate set needs all
11 coordinates: omitting a receipt loses the case where its worker is
active; omitting an address bit can hide two workers with opposite receipts.
Enumeration of every one of the 330 four-coordinate fixed masks verifies
that the best resolves just 256 of 2,048 states. No claim is made about
unrestricted measurement functions.

If e selector bits are known missing and at most f of the remaining
selector bits are wrong, the compatible-worker count for k selector bits is

    M = 2^e sum_{j=0}^{min(f,k-e)} binom(k-e,j).

With all corresponding receipts independently available, the claim is
determinate exactly when all M bits agree, which happens in a fraction
2^(1-M) of equally weighted receipt vectors. For k=3, a known erasure
allows coverage 1/2; one unflagged possible error allows 1/8; both allow
1/32. This is not a measured error rate or a general fault-probability model.

## Run

From the repository root:

    node projection/self-observation-check.cjs

The standalone executable prints deterministic JSON with coverage, read
counts, wrong claims, identity errors, release controls, and one actual
probe journal. The replay deliberately fails fast: the first violated
assertion exits unsuccessfully with a `[replay]` diagnostic, and no normal
JSON success report is emitted. The comparison independently enumerates fixed masks;
the ground-truth label is read only by the harness, never the observer.

| Fixture | Cases | Determinate | Max reads |
|---|---:|---:|---:|
| Exact | 2,048 | 2,048 | 4 |
| One known selector loss (every position) | 6,144 | 3,072 | 4 |
| One known receipt loss (every position) | 16,384 | 14,336 | 4 |
| One stale receipt (every position) | 16,384 | 14,336 | 4 |
| One mismatched receipt coordinate (every position) | 16,384 | 14,336 | 4 |
| Declared one possibly wrong selector bit | 8,192 | 1,024 | 7 |
| Known selector erasure plus possible wrong reported bit | 6,144 | 192 | 8 |

All 71,680 suite cases were executed in an isolated Node process with
zero wrong determinate claim reports or identities. An additional 10,240
release-time scope controls and 2,048 zero-budget controls passed. Seven
additional controls exercise the valid and invalid coordinate/budget edges.
Counts
are exhaustive finite cases under the declared model, not execution time
or an estimate of real SIS reliability. Same-source replica receipts and
general fault-domain validation are outside this fixture.

For example, if the low selector bit is missing and workers 0 and 1 both
have current positive receipts, the observer reports a positive claim
without asserting which worker is active. If they disagree or either
current receipt is unavailable, it reports unknown.

## Boundaries and next review

The release guard is an atomic operation in the synthetic model, not
evidence of atomicity in a distributed or real database. Real integration
would first require a permissioned, read-only typed measurement adapter,
independently verified snapshot/lineage semantics, and a separate test
of an actual runtime restart. The fixture makes no production changes,
schedules no tasks, and contains no live runtime hooks. Its choice of
next measurement is agent-like bounded control, not evidence of learned
model introspection or subjective experience.

Related concepts: Kalman, [On the General Theory of Control Systems
(1960)](https://www.control.utoronto.ca/~broucke/ece557f/kalman.pdf);
[Emergent Introspective Awareness in Large Language Models](https://arxiv.org/abs/2601.01828).
The latter studies model activations and self-reports; this experiment
instead tests deterministic functional self-observation. No novelty,
P versus NP, or cryptographic claim.
