---
title: Modern Wireless Communication Technologies
description: VoWiFi, femtocells and LoRaWAN architecture and comparison
sidebar:
  order: 10
---

**Subject:** IT 3133 – Mobile Communication and Computing (Theory)  
**Source:** MCC 10.pdf – Chapter 10

## Why these technologies?
Traditional cellular coverage can be weak indoors or in remote regions, and IoT devices need low-power connectivity. VoWiFi, femtocells and LoRaWAN solve different problems.

## Voice over Wi-Fi (VoWiFi)
**VoWiFi** allows operator voice calls over Wi-Fi rather than relying solely on cellular radio coverage.

```text
Phone → Wi-Fi AP → Internet → Operator voice service → Recipient
```
Useful in buildings with weak cellular reception and good Wi-Fi. Uses supported handset and operator service; improves indoor voice coverage. Limitations: depends on Wi-Fi quality, Internet connectivity and operator/device support. Unlike a general Internet calling app, VoWiFi is integrated with mobile operator service.

## Femtocell
A **femtocell** is a small, low-power cellular base station intended for a limited indoor area such as a home or office. It connects to the mobile operator core through broadband backhaul.

```text
Mobile phone → Femtocell → Broadband/Internet → Operator core
```
Provides cellular coverage and can offload macrocell traffic. Limitations: backhaul dependency, limited coverage/capacity, installation cost and interference management. Femtocells use cellular radio technology; Wi-Fi uses WLAN technology.

## LoRaWAN
**LoRaWAN** is a low-power wide-area networking protocol for IoT using LoRa radio communication. Designed for long-range, low-data-rate, battery-powered devices.

```text
Sensors/end devices → LoRaWAN gateway(s) → Network server → Application server
```
End devices collect and transmit small amounts of data; gateways forward messages to network server; network server manages communications and application server processes data. Useful in smart agriculture, meters, environmental monitoring and tracking. Advantages: low power, long range, wide coverage. Limitations: low data rate, small messages and unsuitable for continuous voice/video or high-throughput services.

## Compare
| Feature | VoWiFi | Femtocell | LoRaWAN |
|---|---|---|---|
| Main purpose | Operator calls over Wi-Fi | Indoor cellular coverage | Long-range IoT |
| Radio link | Wi-Fi | Cellular | LoRa |
| Example | Calls in weak-signal building | Home/office mobile service | Farm sensor |
| Main limitation | Wi-Fi quality | Broadband and limited area | Low throughput |

## Possible examination questions

1. Explain VoWiFi operation and limitations.
2. Draw femtocell architecture and compare with Wi-Fi.
3. Explain LoRaWAN device, gateway and servers.
4. Compare three technologies.
5. Choose a technology for a farm sensor, weak indoor voice, or indoor cellular coverage.

## Quick revision summary

VoWiFi = voice via Wi-Fi; femtocell = small cellular base station; LoRaWAN = long-range low-power IoT.
