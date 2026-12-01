---
title: Network, OS, Program, Application and Database Security
description: Exam-focused IT 3122 Computer Security theory notes on network, os, program,
  application and database security.
sidebar:
  order: 14
---

**Lecture source:** `CS 11.pdf`

## Network security (slides 2–10)

Protects information transmitted between connected devices.

| Threat | Security problem | Prevention |
|---|---|---|
| Packet sniffing | Reads unencrypted traffic | HTTPS, encrypted communication |
| Man-in-the-middle | Reads or changes communication | Validated TLS, verify certificates |
| Denial-of-service | Makes service unavailable | Traffic filtering, rate limiting, monitoring |
| Unauthorized Wi-Fi access | Unapproved network usage | Strong Wi-Fi authentication and encryption |

## Operating system security (slides 11–19)

Protects files, accounts, memory, processes and system resources.

| Problem | Risk | Defense |
|---|---|---|
| Weak passwords | Unauthorized login | Strong unique passwords, MFA |
| Incorrect file permissions | Unauthorized reading or writing | Least privilege and restrictive permissions |
| Malware | Damage, theft or disruption | Trusted software, protection tools |
| Outdated software | Known vulnerabilities | Apply updates and patches |

## Program security (slides 20–30)

Prevent unintended behavior, memory errors and unsafe operations.

| Flaw | Explanation | Safer approach |
|---|---|---|
| Buffer overflow | Writes beyond allocated buffer | Bound input and copies |
| Integer overflow | Result exceeds numeric range | Check limits before arithmetic |
| Array out-of-bounds | Invalid index | Check 0≤index<length |
| Use-after-free | Accesses freed memory | Correct ownership and lifetime management |
| Division by zero | Invalid divisor | Check divisor before division |

Example: a buffer holds 8 bytes; writing 10 bytes exceeds it by 2 (slide 52). Safe illustrative code:

```cpp
if (divisor != 0) {
    result = numerator / divisor;
}
```

## Application security (slides 31–41)

Protects websites, mobile and desktop applications and their data.

| Vulnerability | Risk | Prevention |
|---|---|---|
| Broken access control | Access another user's records | Server-side authorization on every request |
| Cross-site scripting (XSS) | Untrusted script runs in browser | Context-aware output encoding; safe rendering |
| Weak authentication | Account compromise | Strong authentication, MFA |
| Insecure file upload | Malicious or unsafe file stored/executed | Validate type and size, safe storage, restrict execution |
| Session hijacking | Stolen session token used to impersonate user | HTTPS, secure cookies, session expiry |

## Database security (slides 42–51)

| Vulnerability | Risk | Prevention |
|---|---|---|
| SQL injection | User input changes query structure | Parameterized queries |
| Unauthorized UPDATE | Changes protected data | Database privileges and application authorization |
| Missing WHERE clause | Updates all rows accidentally | Specify and verify intended condition |
| Unrestricted DELETE | Deletes excessive records | Restrict permissions; verify WHERE condition; backups |
| Plaintext password storage | Exposes passwords when database leaks | Salted password hashing |

Illustrative parameterized query (placeholder syntax depends on driver):

```sql
SELECT * FROM students WHERE id = ?;
```

## Scenario questions from slides 55–60

- Student changes `/results/101` to `/results/102` and sees another student's marks: broken access control.
- Copy 30 characters into a 10-character buffer: buffer overflow.
- Insert untrusted input directly into an SQL statement: SQL injection risk.
- Stolen valid session token: session hijacking.
- UPDATE accidentally changes all marks: missing WHERE clause.
- LMS uses HTTPS but students can modify others' marks: insecure; TLS protects transport, not authorization. Security needs multiple layers.

## Possible examination questions

1. Explain four network threats and their defenses.
2. Identify program flaws from scenarios.
3. Differentiate XSS and SQL injection.
4. Explain why HTTPS does not prevent broken access control.

## Quick revision summary

- Network protects communication; OS protects system resources.
- Program security focuses on safe code; application security on user-facing behavior.
- Database security requires safe queries, permissions and password hashing.
