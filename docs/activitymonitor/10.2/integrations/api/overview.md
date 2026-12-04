---
title: "REST API"
description: "Learn how the Netwrix Activity Monitor REST API lets you manage agents, monitored hosts and services, and AD monitoring through the API Server."
sidebar_position: 20
---

# REST API

## Overview

Netwrix Activity Monitor API gives you access to the most information and functionality available in
the console. You can manage agents, monitored hosts and services, AD monitoring using API.

The REST-style API is provided by the API Server feature which is a component of the Activity
Monitor Agent (Windows only). It is pre-installed with the Agent, disabled by default.

Like the console, a single API Server can manage many agents. A single API Server can manage the
whole organization. However, one capability requires running the API Server on each and every
Activity Monitor Agent and is the HTTPS access to the log files.

See the following topics for additional information:

- [Security and Access Control](/docs/activitymonitor/10.2/integrations/api/security.md)
- [Schema and Resources](/docs/activitymonitor/10.2/integrations/api/resources/resources.md)

    - [Agent](/docs/activitymonitor/10.2/integrations/api/resources/agent.md)
    - [Domain](/docs/activitymonitor/10.2/integrations/api/resources/domain.md)
    - [Host](/docs/activitymonitor/10.2/integrations/api/resources/host.md)
    - [Output](/docs/activitymonitor/10.2/integrations/api/resources/output.md)
