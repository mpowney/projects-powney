---
title: Legacy Doorbell Gateway
category: Home automation
tags: [Python, Raspberry Pi, Home Assistant, SIP]
order: 5
cover: { src: /images/projects/hass-sip-hik.svg, alt: A text diagram joins Ethernet and Wi-Fi at the discovery gateway }
what: A Raspberry Pi gateway linking a wired intercom to a Home Assistant SIP bridge.
whyShort: Keep the legacy doorbell on its own network while letting it discover and reach the bridge.
whyLong: >-
  The wired intercom needs to discover and reach the Home Assistant SIP bridge, but moving it onto the main home network would give up the existing separation. A dedicated gateway lets the two systems communicate while keeping the intercom on its own network.
---
