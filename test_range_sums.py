"""Finite checks for the range-sum and echo-ring notes. Run with Python 3.10+."""

import unittest
from collections import Counter, defaultdict
from itertools import combinations_with_replacement
from math import isqrt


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
