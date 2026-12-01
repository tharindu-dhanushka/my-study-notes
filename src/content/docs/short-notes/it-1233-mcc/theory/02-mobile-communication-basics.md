---
title: Mobile Communication Basics
description: Analog and digital communication, cellular concepts and frequency reuse
sidebar:
  order: 2
---

**Subject:** IT 3133 – Mobile Communication and Computing (Theory)  
**Source:** MCC 2.pdf – Chapter 02

## Analog versus digital
| Feature | Analog (1G) | Digital (2G+) |
|---|---|---|
| Signal | Continuous | Discrete bits (0 and 1) |
| Noise | More susceptible | Less susceptible |
| Mobile services | Voice | Voice, SMS, Internet |
| Security | Lower | Higher in lecture comparison |
| Example | Analog radio/old car phone | SMS, VoIP, LTE |

## Frequency scarcity and cellular concept
A dedicated 50 kHz RF channel for each of 100,000 users would require `100,000 × 50 kHz = 5 GHz`. Sharing channels via FDMA, TDMA or CDMA reduces this requirement, but spatial reuse is also needed.

Lecture example: 30 subscribers/km², 1% blocking probability (grade of service), average usage 30 minutes.

| Radius (km) | Approx. subscribers | RF channels |
|---|---:|---:|
| 1 | 100 | 8 |
| 3 | 900 | 38 |
| 10 | 10,000 | 360 |

For 360 channels: `360 × 50 kHz = 18 MHz`.

A cellular network divides a region into small cells with a BTS (Base Transceiver Station), connected to an MSC (Mobile Switching Center). Handoff maintains service as a device moves. Adjacent cells use different frequency sets in the traditional reuse model; distant cells can reuse them.

## Cluster and co-channel interference
A **cluster** is a group of cells using all available frequency sets once. A seven-cell cluster divides spectrum into seven sets. **Co-channel cells** reuse the same set in separate clusters; sufficient distance is needed to limit co-channel interference.

```text
Cluster 1: A B C D E F G    Cluster 2: A B C D E F G
           A <---- reuse distance ----> A
```

## Frequency reuse formulas
- Cluster size: `N = i² + ij + j²`, with nonnegative integer shifts i and j (not both zero).
- Reuse distance: `D_R = R × √(3N)`, where R is cell radius.
- Reuse factor: `1/N` (fraction of total channels per cell in this model).

### Worked example (lecture)
For i = 2 and j = 1:

`N = 4 + 2 + 1 = 7`

`D_R = R × √21 ≈ 4.58R`

If R = 2 km (practice extension), D_R ≈ 9.17 km.

## Urban versus rural networks
Urban areas have dense populations and need smaller cells, more base stations and higher capacity. Rural areas have fewer users and generally use larger cells for coverage. Interference, terrain and demand affect planning.

## Possible examination questions

1. Differentiate analog and digital communication.
2. Explain why channel sharing alone is insufficient.
3. Define cluster and co-channel interference.
4. Calculate N and reuse distance for i=2, j=1.
5. Compare urban and rural cells.

## Quick revision summary

Frequency reuse solves spectrum scarcity through geography. N = i² + ij + j²; D_R = R√(3N).
