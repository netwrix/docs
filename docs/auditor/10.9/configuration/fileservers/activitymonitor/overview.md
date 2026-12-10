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

1. The device audits file activity.
2. The device sends events to the Activity Monitor agent. Dell PowerStore and Dell PowerScale send
   events through the Dell Common Event Enabler (CEE). Hitachi writes audit log files that the agent
   reads.
3. The Activity Monitor agent sends the events to the Auditor Server on TCP port 4507.
4. Auditor saves the events as activity records in the Audit Database.
5. You review the records in Search.

## Supported items

| Item type in Auditor | Device | Configure the device | Activity Monitor documentation |
| --- | --- | --- | --- |
| Dell PowerStore | Dell PowerStore | [Dell PowerStore](/docs/auditor/10.9/configuration/fileservers/activitymonitor/dellpowerstore.md) | [Dell PowerStore activity](/docs/activitymonitor/10.2/requirements/activityagent/nas-device-configuration/powerstore-aac/powerstore-activity.md) |
| Dell PowerScale | Dell PowerScale (Isilon) | [Dell PowerScale](/docs/auditor/10.9/configuration/fileservers/activitymonitor/dellpowerscale.md) | [Dell Isilon/PowerScale activity](/docs/activitymonitor/10.2/requirements/activityagent/nas-device-configuration/isilon-powerscale-aac/isilon-activity.md) |
| Hitachi | Hitachi storage system | [Hitachi](/docs/auditor/10.9/configuration/fileservers/activitymonitor/hitachi.md) | [Hitachi activity](/docs/activitymonitor/10.2/requirements/activityagent/nas-device-configuration/hitachi-aac/hitachi-activity.md) |

## Prerequisites

Before you add an item to a monitoring plan, make sure that:

- Netwrix Activity Monitor and its agent are deployed. See
  [Deploy a single agent](/docs/activitymonitor/10.2/admin/agents/single.md). Activity Monitor
  version: {/* TODO: Q2 minimum Activity Monitor version with the Auditor output */}
- The device is configured for Activity Monitor. See the device pages in the
  [Supported items](#supported-items) table.
- The device is added as a monitored host in Activity Monitor. See
  [Add a monitored host](/docs/activitymonitor/10.2/admin/monitoredhosts/add/overview.md).
- The agent is connected to Auditor. See
  [Netwrix Activity Monitor](/docs/auditor/10.9/admin/settings/activitymonitor.md).
- The agent can reach the Auditor Server. See
  [Netwrix Activity Monitor Items Ports](/docs/auditor/10.9/configuration/fileservers/activitymonitor/ports.md).
- A monitoring plan with the File Servers data source exists. See
  [File Servers](/docs/auditor/10.9/configuration/monitoring-plans/fileservers/overview.md).

## Configure monitoring

**Step 1 –** Deploy the Activity Monitor agent.

**Step 2 –** Configure the device for Activity Monitor.

**Step 3 –** Add the device as a monitored host in Activity Monitor.

**Step 4 –** Connect the agent to Auditor.

**Step 5 –** Open the port on the Auditor Server.

**Step 6 –** Add the item to a monitoring plan. See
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
which events arrive. {/* TODO: Q9 per-device table of reported actions and failed attempts */}

## Limitations

- Auditor doesn't collect state-in-time data for these items.
- The item has no Scope tab. Filter events in Activity Monitor.
- The item has no account.
- Auditor doesn't configure auditing on the device.
  {/* TODO: Q12 confirm that Configure audit settings doesn't apply to these items */}

{/* TODO: Q8 System zone support for the Dell PowerScale item */}
