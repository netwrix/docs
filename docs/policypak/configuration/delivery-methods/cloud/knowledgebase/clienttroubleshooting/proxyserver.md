---
title: "How must my Proxy Server be configured to allow PolicyPak Cloud communication?"
description: "Learn which hosts to allow on your Proxy Server for Netwrix PolicyPak Cloud client communication, which is encrypted end to end and uses HTTPS on port 443."
sidebar_position: 50
---

# How must my Proxy Server be configured to allow PolicyPak Cloud communication?

The Netwrix PolicyPak Cloud client communication is always
encrypted end to end. PolicyPak cloud will try on port 443 or 80 as necessary. If you
need to configure your Proxy Server to allow communication to specific hosts, you need to set the
following:

- cloud-agent.policypak.com via HTTPS/443
- cloud-events.policypak.com via HTTPS/443
- ppdl.blob.core.windows.net via HTTPS/443


