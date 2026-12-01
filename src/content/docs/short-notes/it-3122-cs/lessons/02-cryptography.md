---
title: Cryptography
description: Cryptology, encryption and decryption, symmetric and asymmetric cryptography.
sidebar:
  order: 2
---

## 1. Basic terms

| Term | Meaning |
| --- | --- |
| **Cryptology** | Study of encryption and decryption; includes cryptography and cryptanalysis |
| **Cryptography** | Science of secret writing and mathematical transformation of data to protect messages |
| **Cryptanalysis** | Science or art of breaking cryptosystems |
| Cryptographer | Person who develops or uses cryptographic methods |
| Cryptanalyst | Person who studies breaking cryptosystems |

Cryptography supports secure storage, transmission and interaction. Cryptanalysis helps determine whether cryptographic methods are actually secure.

## 2. Cryptographic algorithm categories

| Category | Keys | Examples from slide 4 |
| --- | --- | --- |
| Keyless | No key used in transformation | Cryptographic hash function, pseudorandom number generator (lecture classification) |
| Single-key | One secret key | Symmetric block and stream ciphers, message authentication code (MAC) |
| Two-key | Two related keys: public and private | Asymmetric encryption, digital signature, key exchange, user authentication |

Clarification: the examples in the diagram are broad categories; pseudorandom generators may take a seed and not all authentication or key exchange mechanisms are two-key mechanisms.

## 3. Encryption terminology

- **Plaintext (x):** original message.
- **Ciphertext (y):** encrypted message.
- **Encryption / enciphering:** transform plaintext into ciphertext to prevent unauthorized reading.
- **Decryption / deciphering:** recover plaintext from ciphertext.
- **Cryptosystem:** system for encryption and decryption.
- **Encryption/decryption algorithm:** mathematical procedure or rules for the transformation.

### Mathematical notation

- Encryption: `y = e(x, k) = eₖ(x)`
- Decryption: `x = d(y, k) = dₖ(y)`
- Correctness: `dₖ(eₖ(x)) = x`

Here k is the shared key, e the encryption rule and d the decryption rule.

## 4. Symmetric cryptography

Also called symmetric-key, secret-key or single-key cryptography (the lecture also uses private-key scheme, not to be confused with the private key of an asymmetric pair).

**The same shared secret key is used for encryption and decryption.**

```text
Alice --> Encrypt(x,k) --> ciphertext y --> Decrypt(y,k) --> Bob
                ^                                ^
                +--------- shared key k ---------+
                       secure distribution
```

The ciphertext travels through a potentially insecure channel (e.g. Internet). Oscar, the intruder, may observe it. The key must be distributed securely. A sound cryptosystem does not rely on keeping its algorithm secret; the key is secret.

A shared key may protect multiple communications when used according to the cipher's security requirements. This does not mean all keys, pads or nonces can safely be reused.

### Lecture example (slide 6)

Alice's age = 24, shared key = 42.

- Encryption: `24 + 42 = 66`.
- Ciphertext: 66.
- Decryption: `66 − 42 = 24`.

This is a simplified teaching example, not a secure real-world cipher.

## 5. Transmission threats

S = sender (Alice), R = recipient (Bob), T = transmission medium, O = opponent/interceptor (Oscar).

| Threat | Action | Security property affected |
| --- | --- | --- |
| Interruption | Block the message before it reaches recipient | Availability |
| Interception | Read or listen to message without permission | Confidentiality |
| Modification | Change the message | Integrity |

Encryption aims to conceal the message. A strong cipher should not reveal useful plaintext information to an unauthorized observer. Encryption alone does not necessarily guarantee integrity or authentication.

## 6. Symmetric versus asymmetric cryptography

| Feature | Symmetric | Asymmetric |
| --- | --- | --- |
| Keys | One shared secret | Related public/private pair |
| Confidentiality operation | Encrypt and decrypt with shared key | Encrypt with recipient's public key, decrypt with recipient's private key |
| Key handling | Securely share secret key | Keep private key secret; authenticate public key |
| Examples | AES, DES, Blowfish, Camellia, Serpent | RSA, ElGamal, elliptic curve techniques |

The lecture also lists stream ciphers FISH, RC4, QUAD, Py and SNOW, and mentions PGP and SSH in the asymmetric context. PGP and SSH are systems/protocols using cryptography rather than individual encryption algorithms. Historical examples such as DES and RC4 are not recommendations for modern security.

## 7. Possible examination questions

1. Distinguish cryptology, cryptography and cryptanalysis.
2. Explain keyless, single-key and two-key algorithms with examples.
3. Draw and explain symmetric encryption over an insecure channel.
4. Define plaintext, ciphertext, encryption and decryption.
5. Explain interruption, interception and modification using CIA.
6. Compare symmetric and asymmetric cryptography.
7. Explain why an encryption algorithm can be public while its key must remain secret.

## 8. Quick revision summary

- Cryptology = cryptography + cryptanalysis.
- Plaintext → encryption → ciphertext → decryption → plaintext.
- Symmetric = shared secret; asymmetric = public/private pair.
- Interruption = availability; interception = confidentiality; modification = integrity.
- `dₖ(eₖ(x)) = x`.

*Source: CS 2.pdf, slides 1–16. Technical clarifications are explicitly distinguished from lecture classifications.*
