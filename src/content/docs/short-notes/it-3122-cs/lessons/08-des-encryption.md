---
title: "DES \u2013 Encryption"
description: "Exam-focused IT 3122 Computer Security theory notes on des \u2013 encryption."
sidebar:
  order: 8
---

**Lecture source:** `CS 6 - Encryption.pdf`

## Worked test vector

Plaintext `123456ABCD132536`; key `AABB09182736CCDD`; ciphertext `C0B7A8D05F3A829C`.

1. Convert 16 hexadecimal digits to 64 bits (4 bits per digit).
2. Apply initial permutation (IP). Output bit 1 copies input bit 58.
3. Split into L₀ = `14A7D678`, R₀ = `18CA18AD`.
4. Expand R₀, XOR K₁, use eight S-boxes and apply P.
5. XOR with L₀ to get R₁; L₁ = R₀.
6. Repeat 16 rounds, swap halves, apply inverse IP.

## Round 1 checkpoints

| Operation | Hex result |
|---|---|
| Expansion E(R₀) | 8F16540F155A |
| K₁ | 194CD072DE8C |
| XOR | 965A847DCBD6 |
| S-boxes | 8AFE657E |
| P = F | 4EDF35EC |
| L₁ | 18CA18AD |
| R₁ | 5A78E394 |

Example: S1 input `100101`: outer bits `11` = row 3, inner bits `0010` = column 2; value 8 → `1000`. S3 input `101010` yields 15 → `1111`.

## All eight S-box lookups

| S-box | Input | Row | Column | Output |
|---|---|---:|---:|---|
| S1 | 100101 | 3 | 2 | 1000 |
| S2 | 100101 | 3 | 2 | 1010 |
| S3 | 101010 | 2 | 5 | 1111 |
| S4 | 000100 | 0 | 2 | 1110 |
| S5 | 011111 | 1 | 15 | 0110 |
| S6 | 011100 | 0 | 14 | 0101 |
| S7 | 101111 | 3 | 7 | 0111 |
| S8 | 010110 | 0 | 11 | 1110 |

## Round 2

K₂ = `4568581ABCCE`; F = `52D8085B`; L₂ = `5A78E394`; R₂ = `18CA18AD XOR 52D8085B = 4A1210F6`.

## Reference tables from the lecture

The following tables are included to practise bit selection. Read each row left to right.
```text
STEP 2 · INITIAL PERMUTATION



The IP table: rearrange the 64 bits
    58         50        42        34   26       18       10      2   How to read it
    60         52        44        36   28       20       12      4   •   Read left to right, top to bottom: that is output
                                                                          bit 1, 2, 3 … 64.
    62         54        46        38   30       22       14      6
                                                                      •   Each number says which input bit to copy.
    64         56        48        40   32       24       16      8       Output bit 1 = input bit 58, output bit 2 = input
                                                                          bit 50, …
    57         49        41        33   25       17       9       1
                                                                      •   IP only moves bits — it never changes a value.
    59         51        43        35   27       19       11      3
                                                                      •   The first 32 outputs become L0, the last 32
    61         53        45        37   29       21       13      5       become R0.
    63         55        47        39   31       23       15      7

          outputs 1–32 → L0                  outputs 33–64 → R0



5 / 35
```

```text
STEP 4 · EXPANSION



Expansion E: 32 bits → 48 bits
                                                             Group         Bits copied from R0   6-bit result
    R0 (32 bits)
                                                               S1          32 1 2 3 4 5          100011
              1–8              00011000
                                                               S2          4 5 6 7 8 9           110001
             9–16              11001010                        S3        8 9 10 11 12 13         011001
            17–24              00011000                        S4       12 13 14 15 16 17        010100
                                                               S5       16 17 18 19 20 21        000011
            25–32              10101101
                                                               S6       20 21 22 23 24 25        110001
    Each 4-bit block borrows the edge bit of its left and
    right neighbour. Bit 32 and bit 1 wrap around.             S7       24 25 26 27 28 29        010101
                                                               S8        28 29 30 31 32 1        011010

                                                            E(R0) in hex: 8F16 540F 155A

10 / 35
```

```text
STEP 8 · P PERMUTATION



P permutation: rearrange the 32 bits

    S-box output: 1000 1010 1111 1110 0110 0101 0111 1110              = 8AFE657E

P table (read row by row)                                   Worked example: first row of P

    16            7        20      21   29   12   28   17      Take bit #   16     7     20      21     29      12     28        17

     1           15        23      26   5    18   31   10      Its value     0     1      0       0      1      1       1        0
     2            8        24      14   32   27   3    9
                                                            first 8 bits of F = 01001110 = 4E
    19           13        30      6    22   11   4    25

                                                                                                S-box changes the values.
    F(R0, K1) = 0100 1110 1101 1111 0011 0101 1110 1100 = 4EDF35EC                              P-box changes their positions.




18 / 35
```

```text
ROUNDS 1 – 8



All 16 rounds — rounds 1 to 8
   Round                Li−1                      Ri−1                           Ki                         F(Ri−1, Ki)   Ri = Li−1 ⊕ F

      1             14A7D678                 18CA18AD                    194CD072DE8C                       4EDF35EC      5A78E394
      2             18CA18AD                  5A78E394                   4568581ABCCE                       52D8085B      4A1210F6
      3             5A78E394                  4A1210F6                   06EDA4ACF5B5                       E2707605      B8089591
      4             4A1210F6                  B8089591                   DA2D032B6EE3                       69756934      236779C2
      5             B8089591                  236779C2                   69A629FEC913                       1952DE16      A15A4B87
      6             236779C2                 A15A4B87                    C1948E87475E                       0DE8E5A7      2E8F9C65
      7             A15A4B87                  2E8F9C65                   708AD2DDB3C0                       08A66B24      A9FC20A3
      8             2E8F9C65                 A9FC20A3                    34F822F0C66D                       1E0472F2      308BEE97

Read down: the next row’s L is this row’s R, and the next row’s R is this row’s last column (L i = Ri−1).


24 / 35
```

```text
ROUNDS 9 – 16



All 16 rounds — rounds 9 to 16
   Round                Li−1                      Ri−1                           Ki                         F(Ri−1, Ki)   Ri = Li−1 ⊕ F

      9              A9FC20A3                 308BEE97                   84BB4473DCCC                       B953BD94      10AF9D37
     10              308BEE97                10AF9D37                    02765708B5BF                       5C2D25B7      6CA6CB20
     11              10AF9D37                6CA6CB20                    6D5560AF7CA5                       EF93D568      FF3C485F
     12              6CA6CB20                 FF3C485F                   C2C1E96A4BF3                       4E035D1B      22A5963B
     13              FF3C485F                22A5963B                    99C31397C91F                       C74085F5      387CCDAA
     14              22A5963B                387CCDAA                    251B8BC717D0                       9F884490      BD2DD2AB
     15              387CCDAA                BD2DD2AB                    3330C5D9A36D                       F75A79D8      CF26B472
     16              BD2DD2AB                 CF26B472                   181C5D75C66D                       A49740B9      19BA9212

Read down: the next row’s L is this row’s R, and the next row’s R is this row’s last column (L i = Ri−1).


25 / 35
```

```text
FINAL STEPS



After Round 16: swap, then IP−1
                                                    IP−1 table (inverse of IP)
    After Round 16
                                                      40         8       48       16       56        24          64   32
    L16 = CF26B472                 R16 = 19BA9212
                                                      39         7       47       15       55        23          63   31
                                                      38         6       46       14       54        22          62   30
    Swap the halves (last step!)
                                                      37         5       45       13       53        21          61   29
    R16 | L16 = 19BA9212 CF26B472
    Not L16 | R16                                     36         4       44       12       52        20          60   28
                                                      35         3       43       11       51        19          59   27
    Pre-output block in bytes                         34         2       42       10       50        18          58   26
    00011001 10111010 10010010 00010010
    11001111 00100110 10110100 01110010               33         1       41        9       49        17          57   25
                                                    Output bit 1 = input bit 40, output bit 2 = input bit 8, …


28 / 35
```

```text
REFERENCE



S-boxes S1 – S4
  S1      0    1    2    3    4    5    6    7    8    9    10 11 12 13 14 15           S2   0    1    2    3    4    5    6    7    8    9   10 11 12 13 14 15

   0      14   4    13   1    2    15 11     8    3    10   6   12   5    9    0   7    0    15   1    8    14   6    11   3    4    9    7   2    13 12    0   5    10

   1      0    15   7    4    14   2    13   1    10   6    12 11    9    5    3   8    1    3    13   4    7    15   2    8    14 12     0   1    10   6   9   11   5

   2      4    1    14   8    13   6    2    11 15 12       9   7    3    10   5   0    2    0    14   7    11 10     4    13   1    5    8   12   6    9   3   2    15

   3      15 12     8    2    4    9    1    7    5    11   3   14 10     0    6   13   3    13   8    10   1    3    15   4    2    11   6   7    12   0   5   14   9



  S3      0    1    2    3    4    5    6    7    8    9    10 11 12 13 14 15           S4   0    1    2    3    4    5    6    7    8    9   10 11 12 13 14 15

   0      10   0    9    14   6    3    15   5    1    13 12    7    11   4    2   8    0    7    13 14     3    0    6    9    10   1    2   8    5    11 12   4    15

   1      13   7    0    9    3    4    6    10   2    8    5   14 12 11 15        1    1    13   8    11   5    6    15   0    3    4    7   2    12   1   10 14    9

   2      13   6    4    9    8    15   3    0    11   1    2   12   5    10 14    7    2    10   6    9    0    12 11     7    13 15     1   3    14   5   2   8    4

   3      1    10 13     0    6    9    8    7    4    15 14    3    11   5    2   12   3    3    15   0    6    10   1    13   8    9    4   5    11 12    7   2    14



34 / 35
```

```text
REFERENCE



S-boxes S5 – S8
  S5      0    1    2    3    4   5    6    7    8    9    10 11 12 13 14 15             S6   0    1    2    3    4    5    6    7   8    9    10 11 12 13 14 15

   0      2    12   4    1    7   10 11     6    8    5    3    15 13     0    14   9    0    12   1    10 15     9    2    6    8   0    13   3   4    14   7    5    11

   1      14 11     2    12   4   7    13   1    5    0    15 10     3    9    8    6    1    10 15     4    2    7    12   9    5   6    1    13 14    0    11   3    8

   2      4    2    1    11 10 13      7    8    15   9    12   5    6    3    0    14   2    9    14 15     5    2    8    12   3   7    0    4   10   1    13 11     6

   3      11   8    12   7    1   14   2    13   6    15   0    9    10   4    5    3    3    4    3    2    12   9    5    15 10 11 14        1   7    6    0    8    13



  S7      0    1    2    3    4   5    6    7    8    9    10 11 12 13 14 15             S8   0    1    2    3    4    5    6    7   8    9    10 11 12 13 14 15

   0      4    11   2    14 15    0    8    13   3    12   9    7    5    10   6    1    0    13   2    8    4    6    15 11     1   10   9    3   14   5    0    12   7

   1      13   0    11   7    4   9    1    10 14     3    5    12   2    15   8    6    1    1    15 13     8    10   3    7    4   12   5    6   11   0    14   9    2

   2      1    4    11 13 12      3    7    14 10 15       6    8    0    5    9    2    2    7    11   4    1    9    12 14     2   0    6    10 13 15      3    5    8

   3      6    11 13     8    1   4    10   7    9    5    0    15 14     2    3    12   3    2    1    14   7    4    10   8    13 15 12      9   0    3    5    6    11



35 / 35
```

## Possible examination questions

1. Calculate R₁ from the given L₀ and F.
2. Explain how the S-box row and column are selected.
3. What is the input of inverse IP?

## Quick revision summary

- IP → split → 16 rounds → swap → inverse IP.
- S-box changes values; P changes positions.
- One S-box maps 6 bits to 4 bits.
