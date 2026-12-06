---
title: Home Monitor
category: Monitoring
tags: [VictoriaMetrics, Grafana, Alertmanager, Raspberry Pi]
order: 11
cover: { src: /images/projects/home-monitor.svg, alt: Two illustrative metric traces on a dark dashboard grid }
what: Dashboards and alerts for Raspberry Pi hosts, a Mac mini and home network services.
whyShort: Distinguish a service outage from a host or network problem without checking each machine individually.
whyLong: >-
  An unavailable service does not tell you whether the application stopped, its host went offline or the network failed. Bringing measurements and alerts together makes it easier to compare those signals without logging in to each machine separately.
---
VictoriaMetrics collects the measurements, Grafana displays them and Alertmanager routes notifications. The local project directory has no Git history from which to date this work.
