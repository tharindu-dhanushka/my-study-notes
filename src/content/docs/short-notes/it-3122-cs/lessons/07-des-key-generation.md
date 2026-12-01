---
title: "DES \u2013 Key Generation"
description: "Exam-focused IT 3122 Computer Security theory notes on des \u2013 key\
  \ generation."
sidebar:
  order: 7
---

**Lecture source:** `CS 6 - Key Generation.pdf`

## Pipeline

64-bit original key → PC-1 → 56 bits → C₀ and D₀ (28 each) → circular left shift → PC-2 → 48-bit round key. Repeat for 16 rounds.

## Permutation tables

Read left to right, top to bottom. Each entry is a 1-based input bit index.

**PC-1 (64 → 56):**

```text
57 49 41 33 25 17 9
1 58 50 42 34 26 18
10 2 59 51 43 35 27
19 11 3 60 52 44 36
63 55 47 39 31 23 15
7 62 54 46 38 30 22
14 6 61 53 45 37 29
21 13 5 28 20 12 4
```

**PC-2 (56 → 48):**

```text
14 17 11 24 1 5
3 28 15 6 21 10
23 19 12 4 26 8
16 7 27 20 13 2
41 52 31 37 47 55
30 40 51 45 33 48
44 49 39 56 34 53
46 42 50 36 29 32
```

## Worked calculation

Original key: `AABB09182736CCDD`.

```text
Binary: 10101010101110110000100100011000 00100111001101101100110011011101
C₀ = 1100001111000000001100111010
D₀ = 0011001111110000110011111010
C₁ = 1000011110000000011001110101
D₁ = 0110011111100001100111110100
K₁ = 000110010100110011010000011100101101111010001100
K₁ hex = 194CD072DE8C
```

Circular shift moves the first bit to the end; no bit is lost. K₂ starts from C₁ and D₁, not from the original key.

| Round | Shift | Round key (hex) |
|---|---:|---|
| 1 | 1 | `194CD072DE8C` |
| 2 | 1 | `4568581ABCCE` |
| 3 | 2 | `06EDA4ACF5B5` |
| 4 | 2 | `DA2D032B6EE3` |
| 5 | 2 | `69A629FEC913` |
| 6 | 2 | `C1948E87475E` |
| 7 | 2 | `708AD2DDB3C0` |
| 8 | 2 | `34F822F0C66D` |
| 9 | 1 | `84BB4473DCCC` |
| 10 | 2 | `02765708B5BF` |
| 11 | 2 | `6D5560AF7CA5` |
| 12 | 2 | `C2C1E96A4BF3` |
| 13 | 2 | `99C31397C91F` |
| 14 | 2 | `251B8BC717D0` |
| 15 | 2 | `3330C5D9A36D` |
| 16 | 1 | `181C5D75C66D` |

:::caution[Lecture discrepancy]
Slides 9–20 of the key-generation PDF show C₀/D₀ and K₁ = `1B02EFFC7072`, which actually correspond to a different standard example key (`133457799BBCDFF1`). The values above are recalculated using the stated `AABB09182736CCDD` key and match the encryption PDF round keys. Do not mix the two examples.
:::

## Possible examination questions

1. Calculate PC-1, C₁, D₁ and K₁.
2. Explain why parity bits are excluded.
3. List rounds with one-bit rotation.

## Quick revision summary

- 64 → 56 → 48 bits.
- Rotate cumulatively; PC-2 selects each key.
- K₁ for the stated key is 194CD072DE8C.
