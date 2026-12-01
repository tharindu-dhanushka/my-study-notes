---
title: Wi-Fi and Wi-Fi Roaming
description: Access points, BSS, ESS, roaming process and classifications
sidebar:
  order: 9
---

**Subject:** IT 3133 – Mobile Communication and Computing (Theory)  
**Source:** MCC 9.pdf – Chapter 09

## Wi-Fi and architecture
**Wi-Fi** uses radio waves to create WLANs based on IEEE 802.11 standards. It provides wireless access instead of physical cables. Wired networks usually offer stable links; Wi-Fi provides mobility and easier installation but can suffer interference and variable signal strength.

| Term | Meaning |
|---|---|
| STA | Station: wireless client device |
| AP | Access Point: connects wireless clients to network |
| SSID | Network name |
| BSSID | Identifier of a particular basic service set, commonly AP radio MAC address |
| BSS | Basic Service Set: group of communicating stations |
| ESS | Extended Service Set: connected BSSs forming larger WLAN |
| DS | Distribution System: interconnects APs |

Infrastructure BSS uses AP; independent BSS (IBSS) is ad hoc without AP. Multiple APs provide wider coverage and capacity.

```text
STA -- AP1 (BSS1) -- Distribution System -- AP2 (BSS2) -- STA
       |------------------ ESS ------------------|
```

## Wi-Fi roaming
**Roaming** is moving a wireless connection from one AP to another, ideally without noticeable interruption, within a larger network. Example: walking between university rooms during a video call.

1. Client connects to AP1.
2. Signal weakens or a better AP becomes available.
3. Client scans/discovers candidate APs and makes roaming decision.
4. Authentication and reassociation occur with AP2.
5. Data transmission resumes through AP2; network updates forwarding/location information.

Roaming decisions depend on signal quality, thresholds, interference and client behavior. Same SSID helps but does not guarantee seamless roaming. Fast roaming matters for voice/video and other real-time applications.

## Classifications
| Type | Main idea | Lecture deployment example |
|---|---|---|
| Layer 2 | Same IP subnet | Same floor |
| Layer 3 | Different IP subnets | Different floors |
| Intra-AC | Same wireless access controller | Same building |
| Inter-AC | Different controllers | Between buildings |

Layer 2/3 describes subnet relationship; intra/inter-AC describes controller relationship. Layer 3 roaming may need mobility mechanisms to preserve sessions. Controller classifications are independent of subnet classifications.

## Benefits and challenges
Wider coverage, mobility, continuity and better user experience across campuses, hospitals and offices. Challenges: weak signals, interference, sticky clients, authentication delays, subnet changes and poorly planned coverage. Roaming within an ESS differs from manually changing to an unrelated Wi-Fi network.

## Possible examination questions

1. Define AP, BSS and ESS and draw their relationship.
2. Explain why multiple APs are needed.
3. Describe the roaming process.
4. Compare L2/L3 and intra/inter-AC roaming.
5. Explain why fast roaming matters.

## Quick revision summary

BSS = local wireless group; ESS = multiple connected BSSs; roaming moves client between APs; L2/L3 = subnet, intra/inter-AC = controller.
