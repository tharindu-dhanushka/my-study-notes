---
title: Public Key Cryptography
description: Exam-focused IT 3122 Computer Security theory notes on public key cryptography.
sidebar:
  order: 9
---

**Lecture source:** `CS 7.pdf`

## Why asymmetric cryptography?

Symmetric systems use the same secret key. Problems: secure key distribution, large number of pairwise keys and inability to prove which shared-key holder generated a message (non-repudiation).

For n users, pairwise keys = n(n−1)/2; each stores n−1. Six users require 15 keys.

Public-key cryptography (Diffie and Hellman, 1976) uses a related key pair. The **public key** can be shared; the **private key** stays secret. Deriving a properly generated private key from the public key must be computationally infeasible.

| Feature | Symmetric | Asymmetric |
|---|---|---|
| Keys | Shared secret | Public/private pair |
| Speed | Fast | Slower |
| Distribution | Secure secret sharing | Authentic public key distribution |
| Examples | AES, DES | RSA, ElGamal |

## Security mechanisms

- Encryption: encrypt with recipient's public key; decrypt with recipient's private key.
- Key distribution: RSA or Diffie–Hellman without a pre-shared secret.
- Digital signatures: sign using sender's private key; verify with public key. Supports integrity and non-repudiation.
- Identification: challenge-response with signatures.

## Hybrid protocol

```text
Generate symmetric session key → protect it using public-key mechanism
→ recipient obtains session key → encrypt bulk data using AES
```

Combines convenient key establishment with fast symmetric encryption. Public keys must be authenticated to prevent impersonation.

## One-way trapdoor functions

Computing y=f(x) is easy; finding x from y is difficult without the trapdoor. Hard mathematical problems used in public-key systems include integer factorization (RSA), discrete logarithm (DH, ElGamal, DSA), and elliptic curve discrete logarithm (ECDH, ECDSA). The lecture notes that these problems are believed hard, not proven impossible.

## Possible examination questions

1. Calculate pairwise keys for 10 users.
2. Compare symmetric and asymmetric cryptography.
3. Explain hybrid encryption and non-repudiation.

## Quick revision summary

- Public key encrypts; private key decrypts.
- Sign with private key; verify with public key.
- Hybrid systems use asymmetric key establishment and symmetric bulk encryption.
