---
title: Access Control and User Authentication
description: Exam-focused IT 3122 Computer Security theory notes on access control
  and user authentication.
sidebar:
  order: 13
---

**Lecture source:** `CS 10.pdf`

## Access control and three A’s

**Access control** regulates interactions with resources to prevent unauthorized access. Authentication answers who you are; authorization answers what you may do. Auditing records actions for investigation and recovery. The lecturer's three A’s are authentication, access control and auditing.

## Authentication factors

| Factor | Example |
|---|---|
| Something you know | Password, PIN, passphrase |
| Something you have | Smart card, token |
| Something you are | Biometrics |

Use different factors for multi-factor authentication. Authentication occurs at local computers, remote computers, networks and websites; weaknesses may occur at client, server or communication channel.

## Password threats and defenses

| Threat | Meaning |
|---|---|
| Eavesdropping / MITM | Intercepts communication |
| Login spoofing / phishing | Tricks user into revealing credentials |
| Shoulder surfing / keylogger | Observes or records input |
| Brute force / dictionary | Guesses passwords systematically or from common words |
| Credential stuffing | Reuses leaked credentials |
| Password spraying | Tries common passwords across accounts |
| Social engineering / pretexting | Invented scenario to manipulate user |
| Rainbow tables | Precomputed hash-based password lookup |

Guessing depends on password distribution and number/rate of guesses. Avoid default passwords, dictionary words, predictable substitutions, keyboard sequences and personal information. Permit long passphrases, random passwords and quality checks. Limit attempts and protect communication.

## Password storage

Never store plaintext passwords. **Salt** is a unique random value combined with each password before hashing; store salt and derived hash. Salting prevents reusable precomputed tables. Iterative, purpose-built password hashing makes guessing more expensive. The slide mentions a salt of 32 or more characters; the important property is sufficient randomness and uniqueness, not a universal character count.

## Access control models

| Model | Permission decision | Example |
|---|---|---|
| MAC (Mandatory) | Centrally enforced policy | Sensitive classified information |
| DAC (Discretionary) | Resource owner or delegated decision maker | File owner grants access |
| RBAC (Role-based) | Role or job responsibility | Lecturer versus student |
| Rule-based (RB-RBAC in lecture) | Administrator-defined rules | Deny access under specified conditions |

Subject requests access to object; model determines allowed actions. MAC here means Mandatory Access Control, not Message Authentication Code.

## Possible examination questions

1. Differentiate authentication and authorization.
2. List three authentication factors.
3. Explain password salting and rainbow tables.
4. Compare four access control models.

## Quick revision summary

- Authentication, access control, auditing.
- Use secure password storage and multiple factors.
- MAC/DAC/RBAC/rule-based differ in who or what determines access.
