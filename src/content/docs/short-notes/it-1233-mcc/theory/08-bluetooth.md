---
title: Bluetooth
description: Bluetooth Classic, BLE, piconets, scatternets and protocol layers
sidebar:
  order: 8
---

**Subject:** IT 3133 – Mobile Communication and Computing (Theory)  
**Source:** MCC 8.pdf – Chapter 08

## Bluetooth basics
**Bluetooth** is a short-range wireless communication technology using radio waves in the 2.4 GHz ISM band. It replaces cables for nearby devices, supports audio/data, portability and low power consumption. Examples: earbuds, keyboards, mice, wearables, car audio and sensors.

| Bluetooth Classic | Bluetooth Low Energy (BLE) |
|---|---|
| Continuous data/audio applications | Low-power intermittent data |
| Headphones and speakers | Sensors, fitness trackers and IoT |
| Higher typical energy use | Long battery life |

## Network architecture
**Piconet:** small Bluetooth Classic network with one central/master device coordinating up to seven active peripheral/slave devices. **Scatternet:** multiple interconnected piconets with a device participating in more than one piconet.

```text
 Piconet A               Piconet B
 Central A --- Shared device --- Central B
     |                              |
 Peripheral A                 Peripheral B
```

Bluetooth uses frequency hopping to reduce interference in shared spectrum. Devices discover, pair and establish links before communication.

## Protocol stack
| Layer | Purpose |
|---|---|
| Radio | Frequency, modulation and wireless transmission |
| Baseband / Link Layer | Connections, packets, timing and addressing |
| LMP (Link Manager Protocol) | Link setup/termination, authentication and encryption |
| L2CAP (Logical Link Control and Adaptation Protocol) | Multiplexing, segmentation and reassembly |
| Upper layers | Service discovery, serial communication and applications/profiles |

Traditional baseband packet: `Access Code | Packet Header | Payload`. Access code synchronizes and identifies piconet; header contains control information; payload carries data.

## Bluetooth versus Wi-Fi
Bluetooth emphasizes nearby device-to-device links, typically shorter range and lower power/data rate. Wi-Fi emphasizes WLAN access, higher throughput and broader coverage, typically with greater power use. Bluetooth advantages: convenient, low-cost, cable-free connectivity. Limitations: short range, lower throughput, interference and pairing/security concerns. BLE is useful for battery-powered IoT.

## Possible examination questions

1. Define Bluetooth and state its frequency band.
2. Compare Classic and BLE.
3. Draw piconet and scatternet.
4. Explain protocol layers and frame fields.
5. Compare Bluetooth and Wi-Fi.

## Quick revision summary

2.4 GHz ISM; piconet = one central and up to seven active Classic peripherals; scatternet connects piconets; BLE saves power.
