---
title: "Activity Monitor Overview"
description: "Learn what Netwrix Activity Monitor does, how its console, agents, and outputs work together, and where to go next to install and configure it."
sidebar_position: 10
---

# Activity Monitor Overview

This overview explains Netwrix Activity Monitor. Activity Monitor deploys agents to target environments to provide real-time monitoring
of activity. It can be configured to provide the event data to other Netwrix products for reporting
and alerting purposes. The Activity Monitor also provides operational efficiencies and visibility
into a wide spectrum of human and machine data interactions with a standardized format that is used
to gain deeper visibility into activity associated with the access, use, and modification of data.

## How Activity Monitor works

Activity Monitor has three parts:

- **Console** – The management console where you deploy agents and define what to monitor. One
  console can manage many agents, and several consoles can manage the same agents.
- **Agents** – Activity agents monitor Windows file servers, network attached storage (NAS)
  devices, Azure Files, Microsoft Entra ID, SharePoint, Exchange Online, and SQL Server. AD agents
  run on each domain controller. Linux agents run on the Linux file servers you monitor. Agents
  store the activity log files of the environments they monitor.
- **Outputs** – Each monitored domain or host sends its event stream to one or more outputs. The
  outputs include Netwrix 1Secure, Netwrix Access Analyzer, Netwrix Threat Manager, log files, and
  Syslog.

## Next steps

Follow the [Getting Started Workflow](/docs/activitymonitor/10.2/getting-started/workflow.md) to move from requirements to
searching events. To go directly to a stage, use these topics:

- [Requirements](/docs/activitymonitor/10.2/requirements/overview.md) – Check what must be in place before you install
- [Installation](/docs/activitymonitor/10.2/install/overview.md) – Install the console and deploy agents
- [Configuration](/docs/activitymonitor/10.2/configuration/overview.md) – Enable auditing on data sources and set up monitored domains, hosts, and outputs
- [Administration](/docs/activitymonitor/10.2/admin/overview.md) – Manage agents and search activity
- [Integrations & API](/docs/activitymonitor/10.2/integrations/overview.md) – Connect to SIEM products, 1Secure, and the REST API
