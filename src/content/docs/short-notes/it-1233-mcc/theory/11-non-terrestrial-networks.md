---
title: Non-Terrestrial Networks (NTN)
description: NTN platforms, architecture, orbits, 5G and IoT
sidebar:
  order: 11
---

**Subject:** IT 3133 – Mobile Communication and Computing (Theory)  
**Source:** MCC 11.pdf – Chapter 11

## Definition and architecture
**NTN** is a wireless communication network using platforms above Earth's surface: satellites, high-altitude platform systems (HAPS), airborne platforms and drones. It extends connectivity beyond conventional cell towers.

```text
User equipment ↔ NTN platform ↔ Gateway/ground station ↔ Core network/Internet
```
| Terrestrial network | Non-terrestrial network |
|---|---|
| Ground base stations | Satellite/aerial platforms |
| Local/regional coverage | Very wide coverage |
| Ground infrastructure required | Can serve remote areas |
| Generally lower latency | Orbit-dependent latency |

## Satellite orbits
| Orbit | Approximate altitude examples in lecture | Main characteristic |
|---|---|---|
| LEO | 1,200–2,000 km | Lower latency |
| MEO | 10,000–20,000 km | Coverage/latency balance |
| GEO | 36,000 km | Very large coverage |

These are illustrative lecture ranges, not exhaustive definitions of orbital regions (Starlink chapter gives a lower LEO example of 550 km). Lower orbital altitude reduces propagation delay; moving LEO satellites require tracking and handover.

## NTN and 5G
NTN complements terrestrial 5G coverage in areas difficult to serve with towers. It can support IoT and New Radio (NR) connectivity.

| NTN-IoT | NTN-NR |
|---|---|
| Sensors and trackers | Smartphones and other 5G devices |
| Low data requirements | Higher data requirements |
| Remote monitoring | Broadband/mobile services |
| Wide-area IoT | 5G New Radio connectivity |

## Applications and challenges
Remote areas, oceans, aviation, agriculture, tracking and disaster response. If a flood destroys cellular towers, a satellite can connect users to a ground station and emergency network. Challenges include propagation delay, Doppler shift from movement, handover, power constraints, cost and integration with terrestrial networks.

LEO is attractive for 5G because shorter distance lowers delay; a large moving constellation and careful resource management are needed. NTN complements rather than universally replaces terrestrial coverage.

## Possible examination questions

1. Define NTN and list its platforms.
2. Draw basic NTN architecture.
3. Compare LEO, MEO and GEO.
4. Differentiate NTN-IoT and NTN-NR.
5. Explain disaster communication and challenges.

## Quick revision summary

NTN extends coverage above Earth; LEO lower delay, GEO wider coverage; NTN-IoT for sensors, NTN-NR for 5G connectivity.
