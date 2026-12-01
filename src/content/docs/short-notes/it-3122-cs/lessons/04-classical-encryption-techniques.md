---
title: Classical Encryption Techniques
description: Classical substitution and transposition ciphers, one-time pads and cryptanalysis.
sidebar:
  order: 4
---

## 1. Classical encryption categories

| Substitution | Transposition |
| --- | --- |
| Replaces letters with other letters/symbols | Rearranges existing letters |
| Example: BAG → XMA | Example: ALICE → LICEA |
| Caesar, monoalphabetic, Playfair, Hill, polyalphabetic and one-time pad | Rail fence, row-column transposition |

Playfair and Hill are listed in the lecture overview but their algorithms are not developed in this PDF.

## 2. Shift cipher and Caesar cipher

A shift cipher replaces each letter by a letter a fixed number of positions away. Caesar's original shift is 3. Use A=0, B=1, …, Z=25.

```text
Letter: A B C D E F G H I J K L M N O P Q R S T U V W X Y Z
Number: 0 1 2 3 4 5 6 7 8 9 ...                         25
```

- Encryption: `C = E(k,p) = (p+k) mod 26`.
- Decryption: `p = D(k,C) = (C−k) mod 26`.
- Nontrivial shift keys: 1–25.

### Worked example: BURGER, key 3

| Plaintext | B | U | R | G | E | R |
| --- | --- | --- | --- | --- | --- | --- |
| p | 1 | 20 | 17 | 6 | 4 | 17 |
| (p+3) mod 26 | 4 | 23 | 20 | 9 | 7 | 20 |
| Ciphertext | E | X | U | J | H | U |

Answer: **EXUJHU**.

Other lecture examples:

- `MEET ME AT THE USUAL PLACE`, key 7 → `TLLA TL HA AOL BZBHS WSHJL`.
- `LOKEDSPEV`, key 10 → `BEAUTIFUL`. For E=4, `(4−10) mod 26 = 20`, which is U.

### Weakness of Caesar cipher

Brute force can try all 25 nontrivial keys. It is easy because the algorithms are known, keyspace is small and plaintext language is recognizable.

## 3. Monoalphabetic cipher

**Monoalphabetic substitution** uses one fixed substitution mapping for the message. An arbitrary permutation increases the keyspace to 26! possible mappings (including identity). A **permutation** is an ordered arrangement in which each element appears once. For a,b,c there are six permutations: abc, acb, bac, bca, cab, cba.

Repeated letters retain their patterns, making frequency analysis useful.

## 4. Affine cipher

A monoalphabetic cipher using a key pair (a,b):

- Encryption: `E(x) = (ax+b) mod 26 = y`.
- Decryption: `D(y) = a⁻¹(y−b) mod 26`.
- a must have a modular inverse: `gcd(a,26)=1`.

### Encryption example: CRYPTO, key (5,3) (slide 16)

| Plaintext | C | R | Y | P | T | O |
| --- | --- | --- | --- | --- | --- | --- |
| x | 2 | 17 | 24 | 15 | 19 | 14 |
| 5x+3 | 13 | 88 | 123 | 78 | 98 | 73 |
| mod 26 | 13 | 10 | 19 | 0 | 20 | 21 |
| Ciphertext | N | K | T | A | U | V |

Answer: **NKTAUV**.

### Decryption example

`5 × 21 mod 26 = 1`, hence `5⁻¹ = 21 mod 26`.

Use `x = 21(y−3) mod 26`.

| Cipher | N | K | T | A | U | V |
| --- | --- | --- | --- | --- | --- | --- |
| y | 13 | 10 | 19 | 0 | 20 | 21 |
| 21(y−3) | 210 | 147 | 336 | −63 | 357 | 378 |
| mod 26 | 2 | 17 | 24 | 15 | 19 | 14 |
| Plaintext | C | R | Y | P | T | O |

Answer: **CRYPTO**.

## 5. Vigenère cipher

A **polyalphabetic substitution cipher** based on Caesar shifts. Different positions use shifts determined by a repeated shared keyword.

- Repeat keyword until its length matches the plaintext (ignore spaces in these examples).
- Encryption: `Cᵢ = (Pᵢ + Kᵢ) mod 26`.
- Decryption: `Pᵢ = (Cᵢ − Kᵢ) mod 26`.
- Alternatively use the Vigenère table: intersect key row with plaintext column to encrypt; find ciphertext in key row and read column to decrypt.

Lecture example (slides 19–21):

```text
Plaintext : FLANKEASTATTACKATDAWN
Key       : SECRETKEYSECRETKEYSEC
Ciphertext: XPCEOXKWRSXVRGDKXBSAP
```

First letter: F=5, S=18, `(5+18) mod 26=23` → X. For decryption `(23−18) mod 26=5` → F.

Slide 22 exercise: `VECIHXEJZXMA`, repeating key `TCPIP`, decrypts to `CCNASECURITY`.

Historical notes: the lecture discusses Charles Babbage's work breaking Vigenère and the Enigma machine developed by Arthur Scherbius, used by Germany during World War II. Large keyspaces alone do not guarantee security.

## 6. Transposition ciphers

No letters are replaced; their positions change. The lecture notes that modern block cipher designs such as DES and 3DES also use permutations as components.

### Columnar transposition (slide 26)

Write plaintext in rows, then read columns from top to bottom. Pad incomplete rows using an infrequent character such as X or Z if required by the chosen method.

Example (small practice illustration): `MEETATNOON`, using five columns:

```text
M E E T A
T N O O N
```

Read columns: MT EN EO TO AN → **MTENEOTOAN**. To decrypt, fill columns using the same dimensions and read rows.

### Rail fence cipher (slide 27)

Write letters in a zigzag across the specified number of rails; read each rail in order.

Lecture example: `FLANKEASTATTACKATDAWN`, key 3.

```text
F . . . K . . . T . . . A . . . T . . . N
. L . N . E . S . A . T . C . A . D . W .
. . A . . . A . . . T . . . K . . . A . .
```

Read top, middle, bottom: **FKTATNLNESATCADWAATKA**.

To decrypt, recreate the zigzag pattern, count slots in each rail, fill ciphertext by rail and read zigzag order.

## 7. One-time pad and Vernam cipher

The lecture describes Gilbert Vernam's 1917 work using a nonrepeating key tape combined character-by-character with plaintext. **One-time pad (OTP)** requires a truly random, secret key as long as the message, used only once. Under those conditions it provides perfect secrecy.

### Important inconsistency in lecture slides 29–31

Slide 29 describes bitwise XOR and reducing values above 25. Slides 30–31 instead demonstrate addition and subtraction modulo 26. XOR followed by modulo 26 is not generally reversible. For the supplied worked example, use the addition/subtraction method shown in slides 30–31. A binary Vernam cipher uses XOR for both encryption and decryption without modulo 26 reduction.

Alphabetic worked method:

- `Cᵢ = (Pᵢ + Kᵢ) mod 26`.
- `Pᵢ = (Cᵢ − Kᵢ) mod 26`.

| Plaintext | V | E | R | N | A | M | C | I | P | H | E | R |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| P | 21 | 4 | 17 | 13 | 0 | 12 | 2 | 8 | 15 | 7 | 4 | 17 |
| Key | 76 | 48 | 16 | 82 | 44 | 3 | 58 | 11 | 60 | 5 | 47 | 88 |
| P+K | 97 | 52 | 33 | 95 | 44 | 15 | 60 | 19 | 75 | 12 | 51 | 105 |
| mod 26 | 19 | 0 | 7 | 17 | 18 | 15 | 8 | 19 | 23 | 12 | 25 | 1 |
| Ciphertext | T | A | H | R | S | P | I | T | X | M | Z | B |

Answer: **TAHRSPITXMZB**. Example decryption: `(19−76) mod 26 = 21` → V.

## 8. Cryptanalysis

**Cryptanalysis** is the study of determining the meaning of encrypted information without access to the key.

| Method listed in lecture | Brief meaning (revision clarification) |
| --- | --- |
| Brute-force | Try possible keys |
| Ciphertext-only | Analyze available ciphertext |
| Known-plaintext | Use known plaintext/ciphertext pairs |
| Chosen-plaintext | Analyze ciphertexts for selected plaintexts |
| Chosen-ciphertext | Analyze decryptions of selected ciphertexts |
| Meet-in-the-middle | Match intermediate results from opposite directions, e.g. in multiple encryption |

Brute force is made impractical by sufficiently large effective keyspaces. Frequency analysis uses relative letter frequencies; in English, E, T and A are common, while J, Q, X and Z are uncommon (lecture slides 35–36). In the lecture's Caesar example, D occurs six times and W four times; D maps to A and W to T. Frequency guesses are not guaranteed, especially for short messages.

## 9. Possible examination questions

1. Compare substitution and transposition with examples.
2. Encrypt BURGER with Caesar key 3; decrypt LOKEDSPEV with key 10.
3. Explain why Caesar is vulnerable to brute force.
4. Encrypt CRYPTO using Affine key (5,3) and decrypt the result.
5. Explain why a must be coprime to 26 in Affine cipher.
6. Encrypt/decrypt using Vigenère and a repeating keyword.
7. Demonstrate rail fence and columnar transposition.
8. State the conditions for one-time pad perfect secrecy and calculate an example.
9. Explain brute force and frequency analysis; list the other cryptanalysis methods.

## 10. Quick revision summary

- Shift: `C=(P+k) mod 26`; `P=(C−k) mod 26`.
- Affine: `C=(aP+b) mod 26`; `P=a⁻¹(C−b) mod 26`.
- Vigenère: repeated key shifts; add to encrypt, subtract to decrypt.
- Transposition changes positions, not letters.
- OTP requires random secret one-use key of message length.
- Classical ciphers are educational and unsuitable for modern sensitive data.

*Source: CS 4.pdf, slides 1–36. Calculations and practice illustrations are based on lecture methods; the Vernam inconsistency is flagged above.*
