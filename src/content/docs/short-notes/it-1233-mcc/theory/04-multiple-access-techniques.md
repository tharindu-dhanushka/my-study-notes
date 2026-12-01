---
title: Multiple Access Techniques
description: FDMA, TDMA, CDMA, Walsh codes, OFDMA, SDMA and CSMA
sidebar:
  order: 4
---

**Subject:** IT 3133 – Mobile Communication and Computing (Theory)  
**Source:** MCC 4.pdf – Chapter 04

## Multiple access
**Multiple access** allows users to share a limited communication medium while controlling interference.

| Method | Separation | Frequency | Time |
|---|---|---|---|
| FDMA | Frequency bands | Different | Same |
| TDMA | Time slots | Same | Different |
| CDMA | Codes | Same | Same |
| OFDMA | Orthogonal subcarrier groups | Different groups | Flexible |
| SDMA | Space/direction | Same | Same |

## FDMA and TDMA
- **FDMA:** each user receives a frequency band. Guard bands separate adjacent channels. Lecture example: A 0–20 Hz, B 30–60 Hz, C 70–90 Hz; gaps reduce interference. Simple continuous transmission, but unused bands waste capacity.
- **TDMA:** users take turns in repeating frames of time slots. Guard time prevents overlap. Efficient shared frequency use, but precise synchronization is needed and idle slots can waste resources.

```text
FDMA: [A frequency] gap [B frequency] gap [C frequency]
TDMA: [A slot][guard][B slot][guard][C slot] → repeat
```

## CDMA and orthogonal codes
**CDMA** allows simultaneous use of the same band by spreading data using unique chip sequences. Encode a data symbol (+1 or −1) by multiplying by its code. Add signals; recover by taking the dot product with the desired code and dividing by code length.

Two codes are **orthogonal** when their dot product is zero. A code of length L with ±1 chips has self-dot-product L.

**Walsh codes** are orthogonal sequences generated recursively: start with `[+1]`; form the next matrix from four blocks H, H, H, −H.

```text
H4 = +1 +1 +1 +1
     +1 -1 +1 -1
     +1 +1 -1 -1
     +1 -1 -1 +1
```

### Worked CDMA example (lecture)
C1 = [1,1,1,1], C2 = [1,-1,1,-1]; D1 = +1, D2 = −1.

- User 1 encoded: [1,1,1,1].
- User 2 encoded: [-1,1,-1,1].
- Combined R = [0,2,0,2].
- Decode user 2: `(0−2+0−2)/4 = −1`.
- Decode user 1: `(0+2+0+2)/4 = +1`.

CDMA supports simultaneous transmission and efficient sharing, but needs power control (near-far problem), code management and more complex receivers.

## OFDMA, SDMA and CSMA
**OFDM** splits data across orthogonal subcarriers; **OFDMA** allocates groups of subcarriers to different users (LTE example). Dynamic allocation supports different traffic demands.

**SDMA** separates users spatially; adaptive beamforming focuses energy toward desired users and reduces interference.

**CSMA** listens before transmitting; waits if busy. CSMA/CD detects collisions (traditional Ethernet); CSMA/CA aims to avoid collisions (wireless networks).

## Possible examination questions

1. Compare five multiple access methods.
2. Explain guard bands and guard time.
3. Generate Walsh codes and show orthogonality.
4. Encode and decode the two-user CDMA example.
5. Explain OFDMA, SDMA and CSMA.

## Quick revision summary

FDMA frequency; TDMA time; CDMA code; OFDMA subcarriers; SDMA space. CDMA decoding = dot product/code length.
