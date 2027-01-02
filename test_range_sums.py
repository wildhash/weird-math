"""Finite checks for the range-sum and echo-ring notes. Run with Python 3.10+."""

import unittest
from collections import Counter, defaultdict
from itertools import combinations, combinations_with_replacement, product
from math import isqrt

from range_sums import canonical_representation, wronskian_bound


def is_prime(n):
    return n >= 2 and all(n % d for d in range(2, isqrt(n) + 1))


def interpolation_degree(p, values):
    """Degree on 0,...,p-1 from repeated forward differences."""
    row = [v % p for v in values]
    degree = -1
    for order in range(p):
        if row[0]:
            degree = order
        row = [(b - a) % p for a, b in zip(row, row[1:])]
    return degree


def chebyshev(n, x, p):
    previous, current = 1, x
    for _ in range(1, n):
        previous, current = current, (2 * x * current - previous) % p
    return current


def folded_shifts(n, p):
    """Locate the nodes directly in the prime field, including the -1 case."""
    weights = {}
    for x in range(p):
        value = chebyshev(n, x, p)
        if value in (1, p - 1):
            sign = 1 if value == 1 else -1
            weights[x] = sign if x in (1, p - 1) else 2 * sign
    return weights


def echo_ranks(p, reciprocals):
    """Measure image dimensions by elimination, with b_i = -a_i."""
    n = len(reciprocals)
    weights = [pow(u, -1, p) for u in reciprocals]
    basis = [[int(i == j) for j in range(n)] for i in range(n)]
    ranks = [n]
    while True:
        pivots = {}
        for x in basis:
            y = [a * (x[i] - x[(i + 1) % n]) % p for i, a in enumerate(weights)]
            for i in range(n):
                if not y[i]:
                    continue
                if i not in pivots:
                    scale = pow(y[i], -1, p)
                    pivots[i] = [v * scale % p for v in y]
                    break
                factor = y[i]
                y = [(v - factor * w) % p for v, w in zip(y, pivots[i])]
        ranks.append(len(pivots))
        if ranks[-1] == ranks[-2]:
            return ranks
        basis = pivots.values()


class RangeSums(unittest.TestCase):
    def test_problem_5_2(self):
        """Check every admissible k at each prime through 251."""
        for p in range(5, 252):
            if not is_prime(p):
                continue
            m = (p - 1) // 2
            powers = [pow(x, m, p) for x in range(p)]
            differences = [powers[x] - powers[x - 1] for x in range(p)]
            # Adding a constant preserves this positive degree.
            self.assertEqual(interpolation_degree(p, differences), m - 1)
            for k in range(2, p - 2):
                values = [(k + delta) % p for delta in differences]
                self.assertEqual(sum(values), k * p, (p, k))

    def test_folded_extremizers(self):
        """Check both Frobenius classes and a missing-node class above (1)."""
        cases = [(k, p) for p in range(11, 128) if is_prime(p)
                 for k in range(3, 9) if p > 4 * k]
        cases.extend([(3, 2309), (3, 2311), (4, 16411), (4, 16421),
                      (5, 102409), (5, 102407), (5, 102451)])
        for k, p in cases:
            self.assertTrue(is_prime(p))
            n = k - 1
            m = (p - 1) // 2
            weights = folded_shifts(n, p)
            expected = p % (2 * n) in (1, 2 * n - 1)
            self.assertEqual(len(weights) == k, expected, (p, k))
            if not expected:
                continue
            # Test the first nonzero moment before evaluating the polynomial.
            for j in range(n + 1):
                moment = sum(d * pow(a, j, p) for a, d in weights.items()) % p
                self.assertEqual(moment == 0, j < n, (p, k, j))
            powers = [pow(x, m, p) for x in range(p)]
            half = pow(2, -1, p)
            delta = [sum(d * powers[x - a] for a, d in weights.items())
                     for x in range(p)]
            for sign in (-1, 1):
                values = [(k - 1 + sign * half * v) % p for v in delta]
                self.assertEqual(sum(values), k * p, (p, k, sign))
                if p < 128:
                    self.assertEqual(interpolation_degree(p, values), m - n)

    def test_small_prime_exception(self):
        values = [(1 + 7 * (x**6 - 2 * (x - 1)**6 + (x - 2)**6)) % 13
                  for x in range(13)]
        self.assertEqual(sum(values), 26)
        self.assertEqual(interpolation_degree(13, values), 4)


class RoundedRangeSums(unittest.TestCase):
    def test_character_reuse_and_validation(self):
        from range_sums import _character

        table = _character(7)
        self.assertIsInstance(table, tuple)
        self.assertEqual(table, (0, 1, 1, -1, 1, -1, -1))
        self.assertIs(_character(7), table)
        for invalid in (7.0, True, [7], 9):
            with self.assertRaises(ValueError):
                _character(invalid)

    def test_all_small_polynomials(self):
        """All 2,535 reduced polynomials of degree at most m over F_3, F_5 and F_7."""
        for p in (3, 5, 7):
            m = p // 2
            for coefficients in product(range(p), repeat=m + 1):
                values = tuple(sum(c * x**i for i, c in enumerate(coefficients)) % p
                               for x in range(p))
                rep = canonical_representation(values)
                self.assertEqual(rep.reconstruct(), values)
                self.assertEqual(rep.residue, (m - 2 * coefficients[m]) % p - m)
                self.assertEqual(sum(rep.d), -rep.residue)
                self.assertEqual(rep.twice_constant + sum(rep.b), 2 * (sum(values) // p))
                self.assertTrue(all(abs(2 * v - p * b) <= m for v, b in zip(values, rep.b)))

    def test_known_families(self):
        """Canonical weights for both k=2 families and several k=3 cases."""
        for p in (23, 101):
            for k, weights in [
                (2, {0: 2, 1: -2}),
                (2, {0: 1, 1: -1}),
                (3, {0: 2, 1: -2}),
                (3, {0: 1, 1: -1}),
                (3, {1: 1, 0: -2, p - 1: 1}),
                (3, {2: 1}),
            ]:
                odd = tuple(weights.get(x, 0) % 2 for x in range(p))
                constant = 2 * k - sum(odd)
                for sign in (-1, 1):
                    values = []
                    for x in range(p):
                        delta = sum(d * pow(x - a, p // 2, p) for a, d in weights.items())
                        values.append((constant + sign * delta) * pow(2, -1, p) % p)
                    self.assertEqual(sum(values), k * p)
                    rep = canonical_representation(values)
                    self.assertEqual(rep.b, odd)
                    self.assertEqual(rep.twice_constant, constant)
                    self.assertEqual(rep.d, tuple(sign * weights.get(a, 0) for a in range(p)))

    def test_exception_and_invalid_inputs(self):
        values = [6, 2, 6, 3, 0, 0, 2, 1, 1, 2, 0, 0, 3]
        self.assertEqual(interpolation_degree(13, values), 4)
        rep = canonical_representation(values)
        self.assertEqual(sum(values), 2 * 13)
        self.assertEqual(rep.d, (1, -2, 1) + (0,) * 10)
        self.assertEqual(rep.twice_constant, 2)
        for bad in ([0] * 2, [0] * 9, [-1, 0, 1], [3, 0, 0], [0.0] * 3,
                    [1, 0, 0], [x**3 % 5 for x in range(5)]):
            with self.assertRaises(ValueError):
                canonical_representation(bad)

    def test_signed_supports(self):
        """All signed supports and admissible L over F_5, F_7 and F_11."""
        # At p=5 only row 3 is perfect. At p=11 rows 0,1,7 have one error and row 4 none.
        self.assertEqual(wronskian_bound(5, {0: 1, 1: 1}, 1), (1, 2))
        self.assertEqual(wronskian_bound(11, {0: 1, 1: 1, 2: -1, 3: 1}, 2), (7, 10))
        for p in (5, 7, 11):
            for t in range(2, p // 2 + 1):
                for nodes in combinations(range(p), t):
                    for signs in product((-1, 1), repeat=t):
                        support = dict(zip(nodes, signs))
                        for L in range(1, t // 2 + 1):
                            lhs, rhs = wronskian_bound(p, support, L)
                            self.assertLessEqual(lhs, rhs, (p, support, L))
        for bad in [(5, {0: 1, 1: 1}, 0), (5, {0: 1, 1: 1, 2: 1}, 1),
                    (7, {0: 1, 7: -1}, 1), (7, {0: 1, 1: 0}, 1)]:
            with self.assertRaises(ValueError):
                wronskian_bound(*bad)


class EchoRings(unittest.TestCase):
    def test_examples(self):
        for p, values, n, height in [
            (7, [(2 + x**3 - (x - 1)**3) % 7 for x in range(7)], 11, 4),
            (13, [(3 + 2 * x**2 + 2 * x**4) % 13 for x in range(13)], 36, 8),
        ]:
            sites = [u for u in range(1, p) for _ in range(values[u])]
            self.assertEqual(len(sites), n)
            expected = list(range(n, n - height - 1, -1)) + [n - height]
            self.assertEqual(echo_ranks(p, sites), expected)

    def test_histograms_and_threshold(self):
        """Compare direct ranks to interpolation and exact sets of heights."""
        for p, max_length in [(2, 8), (3, 10), (5, 10), (7, 6)]:
            observed = defaultdict(set)
            for length in range(1, max_length + 1):
                for sites in combinations_with_replacement(range(1, p), length):
                    counts = Counter(sites)
                    scale = 1
                    while all(count % (scale * p) == 0 for count in counts.values()):
                        scale *= p
                    reduced = length // scale
                    values = [(-reduced) % p]
                    values.extend(counts[u] // scale % p for u in range(1, p))
                    predicted = scale * (p - 1 - interpolation_degree(p, values))
                    height = len(echo_ranks(p, sites)) - 2
                    self.assertEqual(height, predicted, (p, sites))
                    if scale == 1:
                        observed[length].add(height)
            if p == 2:
                continue
            for length in range(1, max_length + 1):
                c = -length % p
                self.assertEqual(set(range(1, p - 1)) <= observed[length],
                                 length >= p * (p - 1) // 2 - c, (p, length))
                self.assertEqual(p - 1 in observed[length],
                                 c != 0 and length >= (p - 1) * c, (p, length))
            if p == 7:
                self.assertEqual(observed[6], {1, 2, 3, 6})


if __name__ == "__main__":
    unittest.main()
