---
title: Wireless Application Protocol (WAP)
description: WAP architecture, protocol stack, WML and request/response flow
sidebar:
  order: 7
---

**Subject:** IT 3133 – Mobile Communication and Computing (Theory)  
**Source:** MCC 7.pdf – Chapter 07

## Definition and need
**WAP** is a set of communication protocols designed to deliver Internet-based services to wireless devices such as early mobile phones and PDAs. It addressed small screens, limited memory/processing power, low bandwidth and high delay.

| Traditional web | Classic WAP |
|---|---|
| HTML, standard web browser | WML, microbrowser |
| HTTP/TCP/IP | WAP protocol stack on wireless side |
| Rich content | Lightweight content |
| Direct web access | Gateway mediates communication |

## Architecture
```text
WAP client ← wireless protocols → WAP gateway ← HTTP → Web server
```
Client displays content and accepts input. Gateway translates requests/responses between WAP and web protocols, encodes/decodes content and reduces wireless transfer size. Web server provides requested information.

## Protocol stack (top to bottom)
| Layer | Full name | Purpose |
|---|---|---|
| WAE | Wireless Application Environment | Applications, microbrowser, WML |
| WSP | Wireless Session Protocol | Session management |
| WTP | Wireless Transaction Protocol | Efficient request/response transactions |
| WTLS | Wireless Transport Layer Security | Privacy, integrity, authentication |
| WDP | Wireless Datagram Protocol | Common datagram transport over different bearers |
| Bearers | Underlying network | Carries data |

## WML decks and cards
**Wireless Markup Language (WML)** provides lightweight content for small devices. A **deck** contains one or more **cards**; a card represents a screen or interaction. Banking example: login → balance → transactions → logout.

## Request and response
1. User selects a service in microbrowser.
2. WAP client sends request over wireless network.
3. Gateway translates and forwards to web server.
4. Server processes request (e.g., authenticates banking user and retrieves balance).
5. Gateway converts response for mobile device; client displays it.

## Applications, benefits, limitations
Applications: mobile banking, news, weather, travel information and simple online services. Advantages: efficient use of limited bandwidth, lightweight access and support for early devices. Limitations: slow connections, limited graphics/UI, gateway dependence and security concerns. Modern smartphones typically use standard HTML, HTTP/HTTPS and full browsers rather than classic WAP.

## Possible examination questions

1. Define WAP and explain why it was developed.
2. Draw WAP architecture and explain gateway.
3. List and explain five WAP protocol layers.
4. Differentiate deck and card.
5. Trace a mobile banking request and response.

## Quick revision summary

WAP bridges early mobile devices and Internet services. WAE → WSP → WTP → WTLS → WDP → bearer.
