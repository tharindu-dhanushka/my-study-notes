---
title: Mobile IP
description: Home and care-of addresses, agents, registration, tunneling and route
  optimization
sidebar:
  order: 6
---

**Subject:** IT 3133 – Mobile Communication and Computing (Theory)  
**Source:** MCC 6.pdf – Chapter 06

## Why Mobile IP?
Traditional IP identifies both device and network location. Moving to a new network may invalidate the original address and interrupt ongoing connections. **Mobile IP** allows a mobile node to move between networks while retaining its permanent home address.

## Architecture and terminology
| Term | Meaning |
|---|---|
| MN | Mobile Node: moving device |
| Home network | Original network of MN |
| Home address | Permanent IP identifying MN |
| HA | Home Agent: tracks current location and forwards packets |
| Foreign network | Visited network |
| FA | Foreign Agent: assists visiting MN in classic Mobile IPv4 |
| CoA | Care-of Address: current reachable location |
| CN | Correspondent Node: communication partner |

Home address = who I am; CoA = where I am. Example: permanent `10.0.0.10`, current `172.16.5.20`. FA CoA belongs to foreign agent; co-located CoA belongs to MN itself.

## Three phases
1. **Agent discovery:** MN detects home/foreign network via agent advertisements or solicitations and obtains CoA.
2. **Registration:** MN registers CoA with HA (possibly through FA); HA stores home address-to-CoA binding and returns reply.
3. **Tunneling:** HA intercepts packets addressed to home address and encapsulates them in an outer IP packet destined for CoA. Tunnel endpoint decapsulates and delivers original packet to MN.

```text
CN → Home network / HA == tunnel ==> FA or co-located MN → MN
Original packet: destination = home address
Outer packet: destination = care-of address
```

## Return path and route optimization
Basic routing may deliver incoming traffic through HA while MN sends directly to CN (**triangular routing**). This can increase delay and path length. Reverse tunneling can send return traffic through HA. Route optimization lets a suitable CN learn the binding and send toward CoA directly, reducing unnecessary routing. This requires correct binding updates and security.

## Advantages and challenges
Maintains address and ongoing communication while changing networks; supports mobility with less disruption. Limitations: tunneling overhead, indirect routing, registration/handoff delay and security of binding information. Classic FA terminology belongs to Mobile IPv4; it is not a requirement for all mobility systems.

## Possible examination questions

1. Explain why traditional IP causes a mobility problem.
2. Define HA, FA, MN, CN and CoA.
3. Compare the two CoA types.
4. Draw and explain discovery, registration and tunneling.
5. Compare basic routing and route optimization.

## Quick revision summary

Home address stays; CoA changes; HA records binding and tunnels packets. Discovery → registration → tunneling.
