---
title: "Dell PowerStore"
description: "Prepare Dell PowerStore and Netwrix Activity Monitor, then add the Dell PowerStore item to a Netwrix Auditor monitoring plan to collect file activity."
sidebar_position: 30
---

# Dell PowerStore

The Dell PowerStore item gets file activity from Netwrix Activity Monitor. Review the
[overview](/docs/auditor/10.9/configuration/fileservers/activitymonitor/overview.md) for the
prerequisites and the data flow.

## Configure Dell PowerStore for Activity Monitor

Configure the device and Activity Monitor by following the Activity Monitor documentation:

- [Dell PowerStore activity](/docs/activitymonitor/10.2/requirements/activityagent/nas-device-configuration/powerstore-aac/powerstore-activity.md)
- [Dell PowerStore auditing](/docs/activitymonitor/10.2/requirements/activityagent/nas-device-configuration/powerstore-aac/auditing.md)
- [Add a Dell PowerStore host](/docs/activitymonitor/10.2/admin/monitoredhosts/add/dellpowerstore.md)

## Add the item to a monitoring plan

Add the Dell PowerStore item to the File Servers data source. See
[Dell PowerStore, Dell PowerScale, and Hitachi](/docs/auditor/10.9/configuration/monitoring-plans/fileservers/overview.md#dell-powerstore-dell-powerscale-and-hitachi).

Enter the same name or IP address that Activity Monitor uses for the device.
{/* TODO: Q5 which name to enter: NAM monitored host name, or any of name and IP */}

{/* TODO: Q10 can the Dell Data Storage item and the Dell PowerStore item monitor the same device */}
