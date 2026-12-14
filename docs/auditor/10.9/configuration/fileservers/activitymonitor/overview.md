---
title: "Netwrix Activity Monitor Items"
description: "Learn how Netwrix Auditor gets file activity for Dell PowerStore, Dell PowerScale, and Hitachi from Netwrix Activity Monitor agents, and how to set it up."
sidebar_position: 10
---

# Netwrix Activity Monitor Items

Netwrix Auditor gets file activity for Dell PowerStore, Dell PowerScale, and Hitachi devices from
Netwrix Activity Monitor agents. The agent collects events from the device and sends them to the
Auditor Server. Auditor stores them as activity records.

## How it works

1. The Activity Monitor agent collects file activity from the device.
2. The agent sends the events to the Auditor Server on TCP port 4507.
3. Auditor saves the events as activity records in the Audit Database.
4. You review the records in Search.

For how the agent gets events from each device, see the Activity Monitor documentation linked in the
[Supported items](#supported-items) table.

## Supported items

| Item type in Auditor | Device | Configure the device | Activity Monitor documentation |
| --- | --- | --- | --- |
| Dell PowerStore | Dell PowerStore | [Dell PowerStore](/docs/auditor/10.9/configuration/fileservers/activitymonitor/dellpowerstore.md) | [Dell PowerStore activity](/docs/activitymonitor/10.2/requirements/activityagent/nas-device-configuration/powerstore-aac/powerstore-activity.md) |
| Dell PowerScale | Dell PowerScale (Isilon) | [Dell PowerScale](/docs/auditor/10.9/configuration/fileservers/activitymonitor/dellpowerscale.md) | [Dell Isilon/PowerScale activity](/docs/activitymonitor/10.2/requirements/activityagent/nas-device-configuration/isilon-powerscale-aac/isilon-activity.md) |
| Hitachi | Hitachi storage system | [Hitachi](/docs/auditor/10.9/configuration/fileservers/activitymonitor/hitachi.md) | [Hitachi activity](/docs/activitymonitor/10.2/requirements/activityagent/nas-device-configuration/hitachi-aac/hitachi-activity.md) |

## Prerequisites

Before you configure monitoring, make sure that you have:

- Netwrix Auditor Server.
- Netwrix Activity Monitor. Version 11.0.0.719 or later.

## Ports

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
4507 on the Auditor Server.

To avoid errors, change the port in the Netwrix Auditor UI, on the **Netwrix Activity Monitor** tab
in **Settings**, before you generate the enrollment code. Make sure that the new port isn't
used by another application and isn't blocked by a firewall. If you change the port, allow the new
port on the Auditor Server instead of 4507.

For the ports between the device and the agent, see
[Activity Agent ports](/docs/activitymonitor/10.2/requirements/activityagent/activityagentports.md).

## Configure monitoring

### One-time setup (enrollment)

Do this once for each Activity Monitor agent.

**Step 1 –** Deploy the Activity Monitor agent. See
[Deploy a single agent](/docs/activitymonitor/10.2/admin/agents/single.md).

**Step 2 –** Open the port on the Auditor Server so that the agent can reach it. See [Ports](#ports).

**Step 3 –** Connect the agent to Auditor. See
[Netwrix Activity Monitor](/docs/auditor/10.9/admin/settings/activitymonitor.md).

### Add or change the monitored scope

Repeat these steps each time you extend or reconfigure the scope.

**Step 1 –** Configure the device for Activity Monitor. See the device pages in the
[Supported items](#supported-items) table.

**Step 2 –** Add the device as a monitored host in Activity Monitor. See
[Add a monitored host](/docs/activitymonitor/10.2/admin/monitoredhosts/add/overview.md).

**Step 3 –** Add the item to the File Servers data source. See
[Dell PowerStore, Dell PowerScale, and Hitachi](/docs/auditor/10.9/configuration/monitoring-plans/fileservers/overview.md#dell-powerstore-dell-powerscale-and-hitachi).

## Reported actions

Auditor maps the actions that Activity Monitor reports to the following Auditor actions.

| Activity Monitor action | Auditor action |
| --- | --- |
| Add | Added |
| Delete | Removed |
| Update, permission change, or attribute change | Modified |
| Rename | Renamed |
| Read | Read |
| Copy | Copied |

Failed events map to the failed-attempt actions. The device and the Activity Monitor settings define
which events arrive.
## Limitations

- Auditor doesn't collect state-in-time data for these items.
- The item has no Scope tab. Filter events in Activity Monitor.
- The item has no account.
- Auditor doesn't configure auditing on the device.
- Traffic compression isn't used.
- Auditor doesn't support sending data from these items to Access Review.
