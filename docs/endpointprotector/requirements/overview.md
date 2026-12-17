---
title: "Requirements"
description: "Plan Netwrix Endpoint Protector for deployments over 5,000 endpoints, including virtual and hardware appliance capacity and the factors that affect sizing."
sidebar_position: 20
---

# Requirements

This document provides an in-depth overview of the Netwrix Endpoint Protector solution, designed for
large-scale deployments exceeding 5,000 endpoints. It addresses the solution scalability (back-end,
administration server, etc.) and not the specific endpoints it protects or the policies and settings
it can enforce.

Endpoint Protector's different modules—Device Control, Content Aware Protection, eDiscovery, and Enforced Encryption—apply policies at the endpoint level. The
number of endpoints, their geographical distribution, and network bandwidth impact the Endpoint
Protector system requirements, so account for them during planning.

Deployed as a Virtual Appliance, Endpoint Protector supports approximately 1,000
endpoints without additional configuration. As a Hardware Appliance, different configurations are available, scaling up to 5,000
endpoints from a single appliance. All default versions of Endpoint Protector use MySQL as a
database.

## Endpoint requirements at a glance

Before you deploy the Client, ensure that your environment meets the following requirements:

- Operating Systems: Windows, macOS, Linux
- CPU x86 64 bit or ARM64 bit
- Disk Space: Sufficient for agent installation
- Network: Access to Endpoint Protector Server

For the full list, see [Client](/docs/endpointprotector/requirements/client.md).
