"""Exact integer checks for the range-sum results, using Python 3.10+."""

from dataclasses import dataclass
from functools import lru_cache
from math import isqrt
from typing import Mapping, Sequence


def _character(p: int) -> tuple[int, ...]:
    if type(p) is not int or p < 3:
        raise ValueError("p must be an odd prime")
    return _prime_character(p)


@lru_cache(maxsize=8)
def _prime_character(p: int) -> tuple[int, ...]:
    if any(p % n == 0 for n in range(2, isqrt(p) + 1)):
        raise ValueError("p must be an odd prime")
    chi = [0] + [-1] * (p - 1)
    for x in range(1, (p + 1) // 2):
        chi[x * x % p] = 1
    return tuple(chi)


@dataclass(frozen=True)
class RoundedRepresentation:
    """The integer identity 2 f(x) = p b(x) + 2 K + sum_a d(a) chi(x-a)."""

    b: tuple[int, ...]
    twice_constant: int
    d: tuple[int, ...]
    residue: int

    def reconstruct(self) -> tuple[int, ...]:
        p = len(self.b)
        chi = _character(p)
        terms = [(a, d) for a, d in enumerate(self.d) if d]
        values = []
        for x, b in enumerate(self.b):
            twice_f = p * b + self.twice_constant + sum(d * chi[x - a] for a, d in terms)
            if twice_f % 2 or not 0 <= twice_f < 2 * p:
                raise ValueError("reconstruction must give least integer representatives")
            values.append(twice_f // 2)
        return tuple(values)


def canonical_representation(values: Sequence[int]) -> RoundedRepresentation:
    """Recover and verify the rounded expansion for reduced degree at most (p-1)/2.

    Entries are least residues in input order 0,...,p-1. All arithmetic, including
    nearest-integer rounding, is exact. The direct correlation takes O(p^2) steps.
    """
    p = len(values)
    chi = _character(p)
    m = p // 2
    if any(type(v) is not int or not 0 <= v < p for v in values):
        raise ValueError("values must be integers in [0,p-1]")
    if sum(values) % p:
        raise ValueError("range sum must be divisible by p")
    b = tuple((2 * v + m) // p for v in values)
    twice_g = [2 * v - p * shift for v, shift in zip(values, b)]
    correlations = [sum(g * chi[x - a] for x, g in enumerate(twice_g)) for a in range(p)]
    # Modulo p these correlations evaluate sum_x 2 P(x) (x-a)^m.
    # Constancy is equivalent to vanishing of moments of orders 0,...,m-1.
    residue = (correlations[0] + m) % p - m
    if any((c - residue) % p for c in correlations):
        raise ValueError("reduced degree exceeds (p-1)/2")
    d = tuple((c - residue) // p for c in correlations)
    result = RoundedRepresentation(b, sum(twice_g) // p, d, residue)
    if result.reconstruct() != tuple(values):
        raise ArithmeticError("rounded expansion failed reconstruction")
    return result


def wronskian_bound(p: int, signs: Mapping[int, int], L: int) -> tuple[int, int]:
    """Return sum_x (L-r_x)_+ (t-L-r_x)_+ and its upper bound L(m+t-2L).

    The error count r_x uses whichever of the two common signs fits better.
    """
    chi = _character(p)
    t = len(signs)
    m = p // 2
    if type(L) is not int or not 1 <= L <= t // 2 or t > m:
        raise ValueError("require 1 <= L <= t/2 and t <= (p-1)/2")
    for a, sign in signs.items():
        if type(a) is not int or not 0 <= a < p or type(sign) is not int or sign not in (-1, 1):
            raise ValueError("expected a mapping from distinct least residues to signs")
    total = 0
    for x in range(p):
        # A diagonal zero disagrees with both possible signs.
        row = [sign * chi[x - a] for a, sign in signs.items()]
        errors = t - max(row.count(1), row.count(-1))
        if errors < L:
            total += (L - errors) * (t - L - errors)
    return total, L * (m + t - 2 * L)


def weighted_wronskian_bound(p: int, coefficients: Mapping[int, int], L: int) -> tuple[int, int]:
    """Return four times both sides of the weighted inequality, exactly.

    Map each distinct node to a nonzero signed integer weight. The strict
    condition 2L < D gives v >= 1 in the local pole estimate.
    """
    chi = _character(p)
    for a, d in coefficients.items():
        if type(a) is not int or not 0 <= a < p or type(d) is not int or d == 0:
            raise ValueError("expected least residues and nonzero integer weights")
    D = sum(abs(d) for d in coefficients.values())
    if type(L) is not int or not 1 <= L or 2 * L >= D or D > p // 2:
        raise ValueError("require L >= 1 and 2L < D <= (p-1)/2")
    v = D - 2 * L
    total = 0
    for x in range(p):
        value = sum(d * chi[x - a] for a, d in coefficients.items())
        # A shift evaluated at its own node contributes zero to the sum,
        # but its entire weight is an error against each common sign.
        diagonal = abs(coefficients.get(x, 0))
        agreement = max(0, abs(value) - diagonal)
        total += max(0, agreement**2 - v**2)
    Q = sum(d * d for d in coefficients.values())
    return total, 4 * L * (p // 2 + v) + p * (Q - D)
