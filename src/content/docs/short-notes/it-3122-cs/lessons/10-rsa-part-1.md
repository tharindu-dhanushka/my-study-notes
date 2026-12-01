---
title: "RSA \u2013 Part 1"
description: "Exam-focused IT 3122 Computer Security theory notes on rsa \u2013 part\
  \ 1."
sidebar:
  order: 10
---

**Lecture source:** `CS 7 - RSA 1.pdf`

## Number theory

- **Prime:** greater than 1 with exactly two positive factors. 23, 29, 41 are prime; 33 = 3×11 is composite.
- **GCD:** largest common divisor; gcd(24,36)=12. Coprime means gcd=1.
- Euclidean algorithm: gcd(a,b)=gcd(b,a mod b); repeat until remainder zero.
- Extended Euclidean algorithm finds s,t such that as+bt=gcd(a,b). When gcd=1, it finds a modular inverse.
- Euler's totient φ(n) counts positive integers up to n that are coprime to n. For distinct primes p,q, φ(pq)=(p−1)(q−1).

## RSA key generation

RSA = Rivest, Shamir, Adleman (1977). Security relies on difficulty of factoring a large modulus.

1. Select distinct primes p,q.
2. n=pq; φ(n)=(p−1)(q−1).
3. Choose e with 1<e<φ(n) and gcd(e,φ(n))=1.
4. Compute d=e⁻¹ mod φ(n), i.e. ed mod φ(n)=1.
5. Public key (n,e); private key (n,d).

Encryption: C=Mᵉ mod n. Decryption: M=Cᵈ mod n. Require 0≤M<n.

## Worked example: HELLO

p=11, q=13, n=143, φ(n)=120, e=7, d=103 because 7×103=721=6×120+1.

| Letter | M (A=0) | C=M⁷ mod 143 |
|---|---:|---:|
| H | 7 | 6 |
| E | 4 | 82 |
| L | 11 | 132 |
| L | 11 | 132 |
| O | 14 | 53 |

Repeated squaring for H: 7² mod 143=49; 7⁴ mod 143=113; 7⁷ mod 143=(113×49×7) mod 143=6.

Decrypt C=6: exponent 103=64+32+4+2+1. Residues for powers 1,2,4,8,16,32,64 are 6,36,9,81,126,3,9. Multiply selected residues: (9×3×9×36×6) mod 143=7 → H. Remaining values decrypt to 4,11,11,14.

Textbook RSA is deterministic: repeated L gives same ciphertext. Real encryption uses appropriate padding such as OAEP. Small primes here are for teaching only.

## Possible examination questions

1. Find GCD using Euclidean algorithm.
2. Generate RSA key pair for given primes.
3. Encrypt HELLO and decrypt one letter by repeated squaring.

## Quick revision summary

- n=pq; φ=(p−1)(q−1).
- ed≡1 mod φ(n).
- C=Mᵉ mod n; M=Cᵈ mod n.
