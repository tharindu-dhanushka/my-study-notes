---
title: Global System for Mobile Communications (GSM)
description: GSM cellular access, architecture, interfaces, services and security
sidebar:
  order: 5
---

**Subject:** IT 3133 – Mobile Communication and Computing (Theory)  
**Source:** MCC 5.pdf – Chapter 05

## GSM basics
**GSM** is a digital cellular technology mainly associated with 2G. It uses FDMA + TDMA, supports voice, SMS, data, SIM-based identification and international roaming. Common bands: 850, 900, 1800 and 1900 MHz.

The network divides coverage into cells and spectrum into channels and time slots. Macro, micro, pico and femto cells serve different coverage and capacity needs. A GSM radio carrier is 200 kHz wide and a TDMA frame contains 8 time slots.

## Architecture
```text
MS --Um-- BTS --Abis-- BSC --A-- MSC -- PSTN
          |------- BSS -------|    |-- HLR / VLR / AuC / EIR
                                   |-- NSS
OSS: operation and maintenance
```
| Component | Function |
|---|---|
| MS (Mobile Station) | Mobile equipment and SIM |
| SIM | Subscriber identity and authentication information |
| BTS (Base Transceiver Station) | Radio transmission and reception in cell |
| BSC (Base Station Controller) | Controls BTSs, radio resources and handovers |
| BSS (Base Station Subsystem) | BTS and BSC |
| NSS (Network Switching Subsystem) | Switching, mobility and subscriber management |
| MSC (Mobile Switching Center) | Call switching/routing and mobility management |
| HLR (Home Location Register) | Permanent subscriber profile and location information |
| VLR (Visitor Location Register) | Temporary information about subscribers in serving area |
| AuC (Authentication Center) | Authentication and security information |
| EIR (Equipment Identity Register) | Equipment identity checking using IMEI |
| PSTN | Public Switched Telephone Network |
| OSS (Operation Support Subsystem) | Monitoring, operation and maintenance |

Um = air interface MS–BTS; Abis = BTS–BSC; A = BSC–MSC.

## Call, SMS, roaming and security
1. Phone connects to nearby BTS, then BSC and MSC.
2. MSC consults subscriber/location information when required and routes call.
3. Destination network pages/reaches the recipient through its BTS.
4. Handover maintains the connection as the user moves.

SMS uses network messaging infrastructure (store-and-forward via SMS center). GSM services include voice, messaging, data and supplementary services. Roaming allows subscribers to receive service through another network, subject to agreements.

Authentication checks subscriber identity; radio-link encryption protects communication over the air. SIM identity (IMSI) differs from device identity (IMEI). GSM security is older than later mobile technologies.

## Applications and comparison
GSM offers broad legacy coverage, low-cost devices and voice/SMS support, including low-data IoT (meters, alarms, tracking). Limitations: low data rates, older security, and limited suitability for multimedia compared with LTE. GSM uses FDMA/TDMA; CDMA uses codes; LTE provides packet broadband with OFDMA on downlink.

## Possible examination questions

1. Draw GSM architecture and label interfaces.
2. Distinguish HLR and VLR, BTS and BSC.
3. Explain how a mobile call is routed.
4. Describe GSM security and roaming.
5. Compare GSM, CDMA and LTE.

## Quick revision summary

MS = equipment + SIM; BSS = BTS + BSC; NSS = switching and databases; Um, Abis, A connect the main components.
