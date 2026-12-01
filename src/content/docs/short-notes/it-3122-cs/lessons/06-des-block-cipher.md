---
title: "Block Cipher \u2013 DES"
description: "Exam-focused IT 3122 Computer Security theory notes on block cipher\
  \ \u2013 des."
sidebar:
  order: 6
---

**Lecture source:** `CS 5 - DES.pdf`

## Block cipher primitives

**Confusion:** obscure the relationship between key and ciphertext (substitution). **Diffusion:** spread the effect of plaintext bits across ciphertext (permutation). Neither alone is sufficient. A **product cipher** combines them over repeated rounds. Good diffusion means changing one input bit changes about half the output bits on average (avalanche effect).

## Data Encryption Standard (DES)

IBM developed DES from Lucifer; standardized in 1977 by NBS (now NIST). It is a symmetric Feistel cipher with 64-bit blocks, 56 effective key bits (64 including parity), 16 rounds and 48-bit round keys.

```text
64-bit plaintext → IP → L₀ | R₀ → 16 rounds → R₁₆ | L₁₆ → inverse IP → ciphertext
```

## Round function

| Stage | Input | Output | Purpose |
|---|---:|---:|---|
| Expansion E | 32 | 48 | Repeat boundary bits |
| XOR with key | 48 | 48 | Key mixing |
| Eight S-boxes | 48 | 32 | Nonlinear substitution |
| P permutation | 32 | 32 | Diffusion |

Each S-box uses six input bits: outer two select row, inner four select column. Its output is four bits. Lᵢ = Rᵢ₋₁; Rᵢ = Lᵢ₋₁ ⊕ F(Rᵢ₋₁,Kᵢ).

## Key schedule and decryption

PC-1 selects 56 bits, split into C and D (28 each). Rotate each left by 1 bit in rounds 1, 2, 9, 16; otherwise by 2. PC-2 selects 48 bits. Decrypt using K₁₆ through K₁. Total rotation is 28, so C₁₆=C₀ and D₁₆=D₀.

## Security and alternatives

- DES key space: 2⁵⁶; exhaustive key search is its major weakness. Test candidate keys against a known plaintext/ciphertext pair.
- Lecture discusses resistance to differential and linear cryptanalysis and historical concern over secret S-box design criteria.
- **Triple DES (3DES):** three DES operations, commonly encrypt–decrypt–encrypt (EDE). With all three keys equal, EDE reduces to single DES. Lecture cites effective security of 112 bits and legacy banking use.
- AES replaced DES. Historical statements in slides about 3DES being secure should not be interpreted as a recommendation for new systems; DES and 3DES are legacy algorithms.

## Possible examination questions

1. Compare confusion and diffusion.
2. Draw DES structure and state all bit lengths.
3. Explain S-box lookup and DES decryption.
4. Why is DES insecure?

## Quick revision summary

- 64-bit blocks; 56-bit effective key; 16 rounds.
- E → XOR → S-box → P.
- Reverse round keys to decrypt.
