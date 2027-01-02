"""Exact checks of the weighted character bound, using only the standard library."""

import unittest
from itertools import combinations, permutations, product
from math import comb

from range_sums import canonical_representation, weighted_wronskian_bound


def multiply(left, right, p):
    """Polynomial coefficients in ascending degree order over F_p."""
    result = [0] * (len(left) + len(right) - 1)
    for i, a in enumerate(left):
        if a:
            for j, b in enumerate(right):
                result[i + j] = (result[i + j] + a * b) % p
    return result


def linear_power(root, degree, p):
    return [comb(degree, i) * pow(-root, degree - i, p) % p for i in range(degree + 1)]


def add_multiple(result, term, factor, p):
    result.extend([0] * max(0, len(term) - len(result)))
    for i, value in enumerate(term):
        result[i] = (result[i] + factor * value) % p


def cleared_function(p, weights, n, degree):
    """Expand B F_q for q(T)=T^degree, B=product (X-a)^(p(w_a-1))."""
    m = p // 2
    result = []
    for a, d in weights.items():
        w = abs(d)
        jets = linear_power(-a, degree, p)[:w]
        other_factors = [1]
        for b, e in weights.items():
            if a == b:
                continue
            # Series for (a-b+z)^(-|e|) at z=0.
            inverse = [(-1)**j * comb(abs(e) + j - 1, j) * pow(a - b, -abs(e) - j, p) % p
                       for j in range(w)]
            jets = multiply(jets, inverse, p)[:w]
            other_factors = multiply(other_factors, linear_power(b, p * (abs(e) - 1), p), p)
        local = []
        for j, coefficient in enumerate(jets):
            for h in range(w - j):
                correction = w - 1 - j - h
                scalar = coefficient * (-1)**h * comb(n, h) * comb(m + correction - 1, correction)
                exponent = n - h + p * (w - 1 - correction)
                add_multiple(local, linear_power(a, exponent, p), scalar, p)
        add_multiple(result, multiply(local, other_factors, p), 1 if d > 0 else -1, p)
    return result


def cleared_wronskian(p, weights, L):
    """Compute the full determinant after clearing all denominators."""
    n = p // 2 + sum(map(abs, weights.values())) - L - 1
    rows = [[cleared_function(p, weights, n, j) for j in range(L)]]
    for _ in range(1, L):
        rows.append([[(i * poly[i]) % p for i in range(1, len(poly))] for poly in rows[-1]])
    determinant = []
    for perm in permutations(range(L)):
        inversions = sum(a > b for i, a in enumerate(perm) for b in perm[i + 1:])
        term = [1]
        for row, column in enumerate(perm):
            term = multiply(term, rows[row][column], p)
        add_multiple(determinant, term, (-1)**inversions, p)
    while determinant and determinant[-1] == 0:
        determinant.pop()
    return determinant


def order_at(poly, x, p):
    """Multiplicity by synthetic division, for a nonzero polynomial."""
    order = 0
    while len(poly) > 1:
        row = poly.copy()
        for i in range(len(row) - 1, 0, -1):
            row[i - 1] = (row[i - 1] + x * row[i]) % p
        if row[0]:
            break
        poly = row[1:]
        order += 1
    return order


def error_count(p, weights, x):
    powers = {a: pow(x - a, p // 2, p) for a in weights}
    return min(sum(abs(d) for a, d in weights.items()
                   if powers[a] != (sign if d > 0 else -sign) % p)
               for sign in (-1, 1))


class WeightedCharacters(unittest.TestCase):
    def test_multiple_nodes(self):
        """All signed integer weights with 2L < D <= m and some |d| > 1."""
        cases = 0
        for p in (7, 11):
            for D in range(3, p // 2 + 1):
                for count in range(1, D):
                    for nodes in combinations(range(p), count):
                        for cuts in combinations(range(1, D), count - 1):
                            edges = (0, *cuts, D)
                            sizes = [b - a for a, b in zip(edges, edges[1:])]
                            for signs in product((-1, 1), repeat=count):
                                weights = dict(zip(nodes, (w * s for w, s in zip(sizes, signs))))
                                errors = [error_count(p, weights, x) for x in range(p)]
                                for L in range(1, (D - 1) // 2 + 1):
                                    lhs, rhs = weighted_wronskian_bound(p, weights, L)
                                    direct = sum((L - r) * (D - L - r) for r in errors if r < L)
                                    self.assertEqual(lhs, 4 * direct)
                                    self.assertLessEqual(lhs, rhs, (p, weights, L))
                                    cases += 1
        self.assertEqual(cases, 65170)

    def test_local_orders(self):
        """Check zeros and poles together, including high-order repeated nodes."""
        cases = [
            (7, {1: -3}, 1),
            (11, {0: 2, 1: -1, 3: 2}, 2),
            (17, {0: 2, 1: 5}, 3),
            (19, {0: 3, 1: 2, 2: -4}, 4),
            (23, {1: 2, 4: -3, 5: 1, 7: 4}, 4),
        ]
        mixed_pole = False
        for p, weights, L in cases:
            v = sum(map(abs, weights.values())) - 2 * L
            polynomial = cleared_wronskian(p, weights, L)
            self.assertTrue(polynomial)
            # W(B F_1,...,B F_L) = B^L W(F_1,...,F_L).
            cleared_degree = L * p * sum(abs(d) - 1 for d in weights.values())
            self.assertLessEqual(len(polynomial) - 1 - cleared_degree, L * (p // 2 + v))
            for x in range(p):
                w = abs(weights.get(x, 0))
                order = order_at(polynomial, x, p) - L * p * max(0, w - 1)
                g = max(0, L - error_count(p, weights, x))
                self.assertGreaterEqual(4 * order, 4 * g * (v + g) - p * w * (w - 1),
                                        (p, weights, L, x))
                if g and order < 0:
                    mixed_pole = True
        self.assertTrue(mixed_pole, "exercise a forced zero at a genuine pole")

    def test_four_shift_minimizers(self):
        """All affine images of the four nodes, with both signs."""
        for p in (17, 19, 23, 29):
            for beta in range(p):
                for h in range(1, p):
                    nodes = [(beta + j * h) % p for j in (2, 1, -1, -2)]
                    for sign in (-1, 1):
                        weights = dict(zip(nodes, (sign, -2 * sign, 2 * sign, -sign)))
                        values = []
                        for x in range(p):
                            delta = sum(d * pow(x - a, p // 2, p) for a, d in weights.items())
                            values.append((3 + pow(2, -1, p) * delta) % p)
                        self.assertEqual(sum(values), 4 * p)
                        row = values
                        while len(set(row)) > 1:
                            row = [(b - a) % p for a, b in zip(row, row[1:])]
                        self.assertEqual(p - len(row), (p - 7) // 2)
                        if p > 24:
                            self.assertEqual(canonical_representation(values).twice_constant, 6)

    def test_invalid_weighted_cases(self):
        for args in [(7, {1: 0}, 1), (7, {1: 4}, 1), (11, {1: 4}, 2),
                     (11, {-1: 3}, 1), (11, {1: 3.0}, 1), (11, {1: 3}, 0)]:
            with self.assertRaises(ValueError):
                weighted_wronskian_bound(*args)


if __name__ == "__main__":
    unittest.main()
