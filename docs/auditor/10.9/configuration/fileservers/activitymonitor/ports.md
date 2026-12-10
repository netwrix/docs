---
title: "Netwrix Activity Monitor Items Ports"
description: "Review the port that Netwrix Auditor Server must accept for Activity Monitor agents, which send file activity for Dell PowerStore, Dell PowerScale, and Hitachi."
sidebar_position: 50
---

# Netwrix Activity Monitor Items Ports

Review the port that Netwrix Auditor Server requires to get file activity from Netwrix Activity Monitor
agents.

- Allow outbound connections from the dynamic (1024 - 65535) local port on the computer where the
  Activity Monitor agent resides.
- Allow outbound connections to remote ports on the source and inbound connections to local ports on
  the target.

For example, on the computer where the Activity Monitor agent resides (source), allow outbound
connections to remote TCP port 4507.

| Port | Protocol | Source | Target | Purpose |
| ---- | -------- | ------ | ------ | ------- |
| 4507 | TCP | Servers with Activity Monitor agents | Netwrix Auditor Server | Getting file activity from Activity Monitor agents |

Port 4507 is the default port for agent connections. The connection uses Transport Layer Security
(TLS). The Auditor installer adds the inbound Windows Firewall rule **Netwrix Auditor NAM Event
Service TCP Port 4507 Access** on the Auditor Server. If you use another firewall, allow inbound TCP
4507 on the Auditor Server. {/* TODO: Q4 can the port be changed? Firewall rule verified on build 10.10.17710 only */}

For the ports between the device and the agent, see
[Activity Agent ports](/docs/activitymonitor/10.2/requirements/activityagent/activityagentports.md).
