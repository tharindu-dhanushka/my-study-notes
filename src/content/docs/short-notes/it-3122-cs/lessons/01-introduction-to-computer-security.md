---
title: Introduction to Computer Security
description: Security objectives, assets, vulnerabilities, threats, risks and defenses.
sidebar:
  order: 1
---

## 1. Computer security

**Computer security** is the protection of computer systems and information (assets) from harm, theft and unauthorized use. It involves preventing and detecting unauthorized use.

Types: application, information, network, endpoint and Internet security.

Security protects valuable information, prevents misuse and reduces disruption from malware. It should be built in before problems occur. The lecture illustrates this with hospital ransomware, DDoS, phishing-related data breaches and malicious software packages (slides 6–11).

The syllabus covers basic security concepts, cryptography, program security (flaws and defenses), operating system security, DBMS security and network security.

## 2. Why security is difficult

1. Security must prevent undesirable events, including misuse of correctly functioning features, not merely fix bugs.
2. Defenders must anticipate possible attack scenarios before attackers discover them.
3. Adversaries deliberately seek weaknesses; an attacker needs only one exploitable vulnerability while defenders must address all of them.
4. Systems contain many possible targets: hardware, software, storage, peripherals, data and people. **Principle of Easiest Penetration:** an intruder uses any available means to defeat security.
5. Security is often an afterthought; users may bypass mechanisms that interfere with useful work.

Perfect security is probably impossible in a useful system. The objective is to balance security goals and usability.

## 3. Vulnerability–Threat–Risk–Control paradigm

| Term | Definition | Example |
| --- | --- | --- |
| **Asset** | Anything valuable to a person or organization | Banking data, hardware, software |
| **Vulnerability** | Weakness that could be exploited to cause harm | No identity verification |
| **Threat** | Circumstances with potential to cause harm | Criminal attempting access |
| **Risk** | Likelihood of a threat exploiting a vulnerability (lecture definition) | Possibility of unauthorized data modification |
| **Control / countermeasure** | Action, device, procedure or technique that removes or reduces a vulnerability | Authentication, antivirus |

Assets include hardware (computers, disks, memory, network equipment), software (OS, utilities, applications) and data (documents, photos, email, projects). Their values are personal, time-dependent and often imprecise; unique data may be irreplaceable.

Threats may be human-initiated, computer-initiated or natural disasters.

```text
Threat --> exploits vulnerability --> harms asset
                  ^
                  |
            Control reduces weakness
```

Slide 22 analogy: water behind a wall is the threat; a crack is the vulnerability; the likelihood of water reaching the crack is the risk; repairing the crack is a control.

## 4. Security objectives: CIA Triad

| Objective | Meaning | Example violation |
| --- | --- | --- |
| **Confidentiality** | Only authorized parties can view assets | Reading another student's grades |
| **Integrity** | Only authorized parties can modify assets in acceptable ways | Altering exam marks |
| **Availability** | Authorized parties can use assets when needed | DDoS makes a service unavailable |

Confidentiality requires decisions about who may access data, which parts they may access and whether they may disclose it. Sensitive data includes grades, financial transactions, medical records, tax returns, military secrets, business plans and examination papers.

Integrity includes precision, accuracy, consistency, remaining unmodified or being modified only in acceptable ways by authorized people.

Availability requires usable form, sufficient capacity, clear progress, bounded waiting time and completion within an acceptable time.

Other objectives (ISO 7498-2, as stated in the lecture):

- **Authentication:** confirm the identity of a sender.
- **Nonrepudiation / accountability:** prevent a sender from convincingly denying having sent something.

### Worked classification exercises (slides 35–36)

| Scenario | Main violation |
| --- | --- |
| John peeks at Kamal's password | Confidentiality |
| John interrupts database update, causing inconsistency | Integrity and availability of update service |
| John copies and deletes Kamal's file | Confidentiality, integrity and availability |
| John copies Mary's homework without permission | Confidentiality |
| Paul crashes Linda's system | Availability |
| Carol changes cheque from $100 to $1,000 | Integrity |
| Gina forges Roger's signature | Integrity and authentication |
| Rhonda registers a domain and prevents publisher using it | Availability in the sense of the lecture example |

## 5. Methods of defense

| Method | Purpose | Examples |
| --- | --- | --- |
| Prevention | Block attacks or close vulnerabilities | Access controls, encryption, firewalls, barriers, awareness |
| Deter / deflect | Make attacks harder or another target more attractive | Deterrent barriers |
| Detection | Identify attacks or irregularities | Audits, checks and balances |
| Recovery | Restore after harm | Backups |

### Control categories

- **Physical:** locks, keys and guards.
- **Procedural / administrative:** laws, policies, procedures, copyrights, patents, contracts and agreements.
- **Technical:** encryption, authentication, access control, backups, firewalls and intrusion detection.
- **Special controls:** for software, hardware, data, networks, OS and databases.

## 6. Access control

**Access control (AC)** selectively restricts access to resources. It determines which principals (people, processes or machines) may read files, run programs or share data. It includes identification, authentication, authorization, access approval and audit.

| Concept | Meaning | Example |
| --- | --- | --- |
| Identification | Claim an identity | Username |
| Authentication | Prove claimed identity | Password, biometrics, physical or electronic key |
| Authorization | Grant or deny resource permissions | Only lecturer can modify marks |

Other security mechanisms: cryptographic algorithms, data integrity, digital signature, authentication exchange, traffic padding, routing control, notarization and access control.

## 7. Possible examination questions

1. Define security and explain the vulnerability–threat–risk–control paradigm using a banking app.
2. Explain CIA and classify a DDoS outage and unauthorized delivery-address modification.
3. Classify a deepfake CEO impersonation causing an unauthorized transfer. Explain the authentication and integrity failures; do not assume confidentiality loss unless information is disclosed.
4. Explain five reasons security is harder than most technology problems. Apply two to phishing or deepfakes.
5. Propose prevention, detection and recovery controls for weak session management and missing monitoring.
6. Distinguish identification, authentication and authorization.
7. Give five examples of failure of each CIA property.

## 8. Quick revision summary

- Asset = value; vulnerability = weakness; threat = potential harm; risk = likelihood; control = protection.
- CIA = confidentiality, integrity, availability.
- Authentication verifies identity; authorization determines permission.
- Defense: prevent, deter/deflect, detect, recover.
- Controls: physical, administrative, technical.

*Source: CS 1(2).pdf, slides 1–43. Scenario classifications are worked interpretations of lecture exercises.*
