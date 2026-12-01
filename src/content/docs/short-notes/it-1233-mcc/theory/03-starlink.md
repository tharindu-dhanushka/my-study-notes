---
title: Starlink
description: LEO satellite broadband, antennas, lasers, propulsion and latency
sidebar:
  order: 3
---

**Subject:** IT 3133 – Mobile Communication and Computing (Theory)  
**Source:** MCC 3.pdf – Chapter 03

## Definition and orbit comparison
**Starlink** is a SpaceX satellite broadband system using a large constellation of Low Earth Orbit (LEO) satellites. It combines ground infrastructure with a space network.

| Feature | GEO | Starlink LEO (lecture example) |
|---|---|---|
| Altitude | 35,786 km | About 550 km |
| Distance/latency | Long/high | Shorter/lower |
| Coverage per satellite | Very large | Smaller |
| Number | Relatively few | Thousands |
| Movement | Appears fixed | Moves across sky |
| Complexity | Lower | Higher |

## Architecture and operation
```text
User device → user terminal → LEO satellite
                                  ↓ or laser link to another satellite
                           Ground gateway → Internet
```
A constellation maintains coverage as satellites move. Ground gateways connect the space network to terrestrial Internet infrastructure.

## Key satellite technologies
- **Phased-array antennas:** electronically steer beams by adjusting the phases of antenna elements, allowing tracking without mechanically pointing the whole antenna.
- **Optical inter-satellite links (ISLs):** laser communication directly between satellites; enables a space-based mesh network and routes traffic toward suitable gateways.
- **Ion propulsion:** orbital adjustment, station keeping, collision avoidance and end-of-life deorbiting.
- **Solar arrays and batteries:** generate power in sunlight and store it for periods without sunlight.
- **Star trackers and reaction wheels:** determine and control satellite attitude/orientation.

## Latency
**Latency** is the time for information to travel and a response to return (lecture framing). Lower altitude reduces propagation distance and delay. The lecture quotes approximately 25 ms for Starlink versus 600+ ms for traditional GEO service; actual results vary by routing and conditions.

## Applications, challenges and sustainability
Applications: remote broadband, web browsing, video conferencing, streaming, gaming and connectivity for underserved areas. Challenges include maintaining coverage with moving satellites, handovers, coordinating many satellites, managing spectrum, gateway availability and cost. Sustainability requires collision avoidance, space debris mitigation and responsible end-of-life deorbiting; large constellations also affect astronomy.

For a remote university, a terminal with clear sky access can connect to the satellite network. Phased arrays and optical links help maintain connectivity. Evaluate affordability, capacity, power, weather and obstructions before treating it as a replacement for terrestrial broadband.

## Possible examination questions

1. Define LEO and GEO.
2. Explain why Starlink needs many satellites.
3. Explain phased arrays and optical links.
4. List three functions of propulsion.
5. Evaluate Starlink for a remote university.

## Quick revision summary

LEO reduces distance and latency; phased arrays steer beams; lasers connect satellites; propulsion, power and attitude control maintain operation.
