---
title: Hash Functions, Digital Signatures and MAC
description: Exam-focused IT 3122 Computer Security theory notes on hash functions,
  digital signatures and mac.
sidebar:
  order: 12
---

**Lecture source:** `CS 9.pdf`

## Hash functions

A **hash function** maps arbitrary-length data M to a fixed-length digest h=H(M), a digital fingerprint. It is easy to compute and intended to be one-way. Unlike encryption, there is no decryption operation. Applications: file integrity, passwords, signatures, MACs and key derivation.

| Security property | Given | Difficult task |
|---|---|---|
| Preimage resistance | h | Find M with H(M)=h |
| Second preimage resistance | M | Find different M′ with same hash |
| Collision resistance | No fixed message | Find any two distinct messages with same hash |

For ideal n-bit hashes, preimage and second preimage search require about 2ⁿ work, collision search about 2ⁿ/² (birthday effect). MD5 and SHA-1 appear as historical examples; not suitable for collision-resistant modern applications. Verify a file by comparing its computed digest against a trusted reference.

## Digital signatures

Bob signs message x using his private key; Alice verifies using Bob's public key. Provides integrity, origin authentication and supports non-repudiation, not confidentiality.

Textbook RSA signature: s=xᵈ mod n; verify x=sᵉ mod n. For long messages, hash first, then sign digest (actual RSA signature schemes require proper encoding/padding).

```text
Sender: message → H(message) → sign with private key → signature
Receiver: message → H(message); verify signature with public key → compare/check
```

## Message Authentication Code (MAC)

MAC uses a shared secret key K to produce a fixed-length authentication tag t=MAC(K,M). Receiver recomputes the tag and checks it. Provides integrity and authentication between shared-key holders but not non-repudiation. HMAC is a hash-based MAC; it is not an ordinary unkeyed hash.

| Mechanism | Key | Integrity | Origin authentication | Non-repudiation |
|---|---|---|---|---|
| Hash | None | With trusted digest | No | No |
| MAC | Shared secret | Yes | Shared-key holders | No |
| Digital signature | Private/public pair | Yes | Yes | Supports it |

## Digital certificates

A digital certificate binds an identity to a public key. A **Certificate Authority (CA)** signs certificates. X.509 certificates contain subject, issuer, public key, validity period, serial number and signature information. TLS/SSL certificates support server identity verification and secure communication; verify issuer chain, hostname and validity. A certificate alone does not encrypt all data; TLS uses it as part of authentication and key establishment.

## Possible examination questions

1. Define the three hash resistance properties.
2. Compare hashing, encryption, MAC and digital signatures.
3. Draw a hash-based signature workflow.
4. Explain CA and X.509 certificates.

## Quick revision summary

- Hash is keyless and one-way.
- MAC uses a shared key; signatures use a private/public pair.
- Certificates bind public keys to identities.
