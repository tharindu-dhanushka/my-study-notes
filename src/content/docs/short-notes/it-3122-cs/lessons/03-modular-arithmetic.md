---
title: Modular Arithmetic
description: Modulo, congruence, divisibility, arithmetic properties and modular inverses.
sidebar:
  order: 3
---

## 1. Introduction

**Modular arithmetic** is a central mathematical concept in cryptography. It uses remainders and is used to encode information with modulo operations.

For integers A and positive B:

`A = BQ + R`, where `0 ≤ R < B`.

| Symbol | Meaning |
| --- | --- |
| A | Dividend |
| B | Divisor / modulus |
| Q | Quotient |
| R | Remainder |

`A mod B = R`.

Example: `17 = 5 × 3 + 2`, so `17 mod 5 = 2`.

## 2. Clock visualization

For modulus n, label a circle from 0 to n−1. Start at 0, move clockwise for positive numbers and counter-clockwise for negative numbers. The final position is the remainder.

```text
       0
   3       1     (mod 4)
       2
```

- `8 mod 4 = 0` (two complete rounds).
- `7 mod 2 = 1`.
- `−5 mod 3 = 1` because `−5 = (−2 × 3) + 1`.

### Worked lecture exercises (slide 11)

| Expression | Result |
| --- | ---: |
| 17 mod 5 | 2 |
| 343 mod 2 | 1 |
| 0 mod 77 | 0 |
| 97 mod 98 | 97 |
| 98 mod 97 | 1 |
| −4 mod 6 | 2 |
| −27 mod 4 | 1 |
| −345 mod 7 | 5 |

For a negative number, add multiples of the positive modulus until the result is in the range 0 to n−1. Example: `−345 + 350 = 5`.

## 3. Divisibility and congruence

**a divides b** (`a | b`) when an integer k exists such that `b = ka`. Example: 3 divides 15.

**Congruence:** `a ≡ b (mod m)` if a and b have the same remainder modulo m. Equivalently, `a = km + b` for an integer k, or m divides a−b.

Example: `15 ≡ 3 (mod 12)`, because 15−3=12. Congruence is not ordinary equality.

| Lecture exercise (slide 12) | Difference | Valid? |
| --- | ---: | --- |
| 38 ≡ 2 (mod 12) | 36 | Yes |
| 38 ≡ 14 (mod 12) | 24 | Yes |
| 5 ≡ 0 (mod 5) | 5 | Yes |
| 10 ≡ 2 (mod 6) | 8 | No |
| 13 ≡ 3 (mod 13) | 10 | No |
| 2 ≡ −3 (mod 5) | 5 | Yes |

## 4. Modular arithmetic properties

```text
Addition:       [(a mod n) + (b mod n)] mod n = (a+b) mod n
Subtraction:    [(a mod n) − (b mod n)] mod n = (a−b) mod n
Multiplication: [(a mod n) × (b mod n)] mod n = (a×b) mod n
```

Lecture example: `[(15 mod 8) + (11 mod 8)] mod 8 = (7+3) mod 8 = 2`. Directly, `26 mod 8 = 2`.

## 5. Modular multiplicative inverse

In ordinary arithmetic, A × (1/A) = 1 for nonzero A. Modular arithmetic does not have ordinary division; use a modular inverse when one exists.

**Modular inverse** A⁻¹ modulo C is an integer B such that:

`A × B ≡ 1 (mod C)`.

An inverse exists exactly when A and C are **coprime**, meaning `gcd(A,C) = 1` (for C > 1).

### Trial method (slides 16–18)

1. Try B from 0 to C−1.
2. Calculate `(A × B) mod C`.
3. The B giving remainder 1 is the inverse.

Find inverse of 3 modulo 7:

| B | 3 × B | mod 7 |
| ---: | ---: | ---: |
| 0 | 0 | 0 |
| 1 | 3 | 3 |
| 2 | 6 | 6 |
| 3 | 9 | 2 |
| 4 | 12 | 5 |
| 5 | 15 | **1** |
| 6 | 18 | 4 |

Therefore `3⁻¹ ≡ 5 (mod 7)`.

The lecture mentions the Euclidean Algorithm as a faster approach; the extended Euclidean algorithm is used to obtain inverses. Its detailed procedure is not covered in this PDF.

### Inverses modulo 26 (slide 19)

| A | A⁻¹ |
| ---: | ---: |
| 1 | 1 |
| 3 | 9 |
| 5 | 21 |
| 7 | 15 |
| 9 | 3 |
| 11 | 19 |
| 15 | 7 |
| 17 | 23 |
| 19 | 11 |
| 21 | 5 |
| 23 | 17 |
| 25 | 25 |

No inverses: 0, 2, 4, 6, 8, 10, 12, 13, 14, 16, 18, 20, 22, 24. They share a factor with 26.

## 6. Possible examination questions

1. Explain the modulus operator using a clock.
2. Calculate `−27 mod 4` and `−345 mod 7`.
3. Define congruence and determine whether `38 ≡ 14 (mod 12)` is valid.
4. State the addition, subtraction and multiplication properties.
5. Find the modular inverse of 3 modulo 7 using trial values.
6. Find the inverse of 5 modulo 26 and explain why 13 has no inverse modulo 26.

## 7. Quick revision summary

- `A mod B` gives a remainder between 0 and B−1.
- Congruence means equal remainders, or a difference divisible by the modulus.
- Reduce before or after addition, subtraction and multiplication.
- Inverse exists only for coprime numbers.
- Important for Affine cipher: `5⁻¹ mod 26 = 21`.

*Source: CS 3.pdf, slides 1–19; exercise answers calculated from lecture rules.*
