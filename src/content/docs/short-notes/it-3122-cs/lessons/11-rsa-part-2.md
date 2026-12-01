---
title: "RSA \u2013 Part 2"
description: "Exam-focused IT 3122 Computer Security theory notes on rsa \u2013 part\
  \ 2."
sidebar:
  order: 11
---

**Lecture source:** `CS 8 - RSA 2.pdf`

## Essential number theory

Prime factorization: every integer n>1 is uniquely a product of prime powers. Examples: 91=7×13; 3600=2⁴×3²×5². GCD by common prime factors: gcd(84,180)=2²×3=12. Factorization is inefficient for large integers.

### Euclidean algorithm

```text
831 = 2×366 + 99
366 = 3×99 + 69
99 = 1×69 + 30
69 = 2×30 + 9
30 = 3×9 + 3
9 = 3×3 + 0
GCD = 3
```

### Extended Euclidean algorithm

Find inverse of 12 modulo 67:

```text
67 = 5×12 + 7
12 = 1×7 + 5
7 = 1×5 + 2
5 = 2×2 + 1
```

Correct back substitution: 1=5−2×2=3×5−2×7=3×12−5×7=28×12−5×67. Hence inverse = 28. Check: 12×28 mod 67=1.

Euler phi: φ(p)=p−1; φ(pᵏ)=pᵏ−pᵏ⁻¹; for coprime a,b, φ(ab)=φ(a)φ(b). General φ(n)=n × product of (1−1/p) over distinct prime factors p.

## RSA worked example

p=7, q=13, n=91, φ=72, e=5, d=29 (145 mod 72=1). Public (91,5); private (91,29). For any valid message x, y=xᵉ mod n; x=yᵈ mod n. Correctness follows from modular exponentiation and ed≡1 mod φ(n).

## Lecture exercise answers

| p,q | n | φ | e | d | x | Ciphertext |
|---|---:|---:|---:|---:|---:|---:|
| 3,11 | 33 | 20 | 3 | 7 | 5 | 26 |
| 5,11 | 55 | 40 | 3 | 27 | 9 | 14 |

Decrypt using d to recover 5 and 9 respectively.

## Attacks and countermeasures

| Attack | Meaning | Protection |
|---|---|---|
| Mathematical | Factoring n to find φ(n) | Sufficiently large modulus |
| Protocol | Exploits textbook RSA malleability | Appropriate padding |
| Side-channel | Physical leakage (power, EM) | Harden implementation |
| Fault injection | Faults during CRT may leak private key | Fault-resistant implementation |

The lecturer's historical key-size and factoring-record figures are not current recommendations. Small values are for calculations, not production.

## Possible examination questions

1. Compute gcd(831,366).
2. Find modular inverse using EEA.
3. Solve both RSA exercise questions.
4. Compare analytical and implementation attacks.

## Quick revision summary

- EEA calculates modular inverses.
- RSA uses public exponent e and private exponent d.
- Factoring, protocol and implementation attacks require different protections.
