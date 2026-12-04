---
title: "Gen 7 Agent for Linux"
description: "Check the Change Tracker Gen 7 agent requirements for Linux devices, including libicu and the optional Sysdig needed to capture who made a change."
sidebar_position: 50
---

# Gen 7 Agent for Linux

Requirements

The Gen 7 agent's dependencies for Linux devices are:

- libicu
- Sysdig to capture Who Made The Change data. The Gen 7 agent works without it, but can't capture
  the names of the users who are modifying files.
