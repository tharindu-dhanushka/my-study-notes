---
title: Feistel Cipher
description: Exam-focused IT 3122 Computer Security theory notes on feistel cipher.
sidebar:
  order: 5
---

**Lecture source:** `CS 5 - FIESTEL.pdf`

## Definition and structure

A **Feistel cipher** is a structure for symmetric block ciphers. Divide the plaintext into equal halves L₀ and R₀. Each round uses a round key and a function F, which may include substitution, permutation and key mixing.

```text
Lᵢ₋₁                 Rᵢ₋₁
  |                  |  \
  |                F(R,Kᵢ) \
  +------- XOR ------+      |
           |                |
           Rᵢ              Lᵢ
```

- Lᵢ = Rᵢ₋₁
- Rᵢ = Lᵢ₋₁ ⊕ F(Rᵢ₋₁, Kᵢ)
- ⊕ means XOR: equal bits give 0, different bits give 1.
- A ⊕ B ⊕ B = A.

## Worked example (slides 8–9)

Use F(R,K) = R ⊕ K, L₀ = 1010, R₀ = 1100.

| Round | Key | F | New L | New R |
|---|---|---|---|---|
| 1 | 0110 | 1010 | 1100 | 0000 |
| 2 | 1011 | 1011 | 0000 | 0111 |

Ciphertext (lecture convention L₂ followed by R₂): `00000111`.

## Decryption

Recover Rᵢ₋₁ = Lᵢ and Lᵢ₋₁ = Rᵢ ⊕ F(Lᵢ,Kᵢ). Use keys in reverse order. F itself does not need to be invertible. If using the identical forward round circuit, account for the interchange of halves at its boundaries.

## Classroom exercise (slide 15)

L₀ = 1011, R₀ = 1101, K₁ = 0110. F = 1011, L₁ = 1101, R₁ = 0000. With K₂ = 1001, F = 1001, L₂ = 0000, R₂ = 0100. Final result: `00000100`.

## Possible examination questions

1. Define a Feistel cipher and draw one round.
2. Calculate two rounds using XOR.
3. Explain why F need not be reversible.

## Quick revision summary

- Split into equal halves.
- Copy old R to new L; XOR old L with F to get new R.
- Reverse key order for decryption.
