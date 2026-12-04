---
title: "Administration"
description: "Learn how to use the Activity Monitor Console to manage agents, review monitored hosts and domains, search activity logs, and set trace levels."
sidebar_position: 50
---

# Administration

The Activity Monitor Console is used to manage activity agents and search events within activity log
files. To set up monitored domains, hosts, and outputs, see [Configuration](/docs/activitymonitor/10.2/configuration/overview.md).

![Activity Monitor with Navigation tabs identified](/images/activitymonitor/9.0/admin/activitymonitormain.webp)

There are up to three tabs at the top left of the window:

- Agents – Deploy activity / AD agents and manage settings. This is the only tab available until an
  agent is installed. See the [Agent Information](/docs/activitymonitor/10.2/install/agents/agents.md) topic for additional
  information
- Monitored Domains – Configure activity monitoring per host (appears after the first Active
  Directory agent is deployed). See the [Monitored Domains Tab](/docs/activitymonitor/10.2/configuration/monitored-domains/overview.md) topic
  for additional information.
- Monitored Hosts & Services – Configure activity monitoring per host (appears after first activity agent is
  deployed). See the [Monitored Hosts & Services Tab](/docs/activitymonitor/10.2/configuration/monitored-hosts/overview.md)
- Search – Magnifying glass icon used to search activity log files (appears after first activity
  agent is deployed)

    - See the [Search Feature](/docs/activitymonitor/10.2/search/overview.md) topic for additional information.

In the Status bar at the bottom of the console is the following information:

- Version – Version number for the Activity Monitor
- License information – Identifies the organization associated with the license. See the
  [Install Application](/docs/activitymonitor/10.2/install/application.md) topic for additional information.
- Trace Level – Creates Trace Logs to provide troubleshooting information. See the
  [Trace Logs](/docs/activitymonitor/10.2/troubleshooting/tracelogs.md) topic for additional information.
- Collect Logs – Collects Trace Logs produced by Trace level
