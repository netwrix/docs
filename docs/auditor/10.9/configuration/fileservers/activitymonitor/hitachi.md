---
title: "Hitachi"
description: "Prepare a Hitachi storage system and Netwrix Activity Monitor, then add the Hitachi item to a Netwrix Auditor monitoring plan to collect file activity."
sidebar_position: 40
---

# Hitachi

Netwrix Auditor has no native Hitachi item. The Hitachi item, which gets file activity from Netwrix
Activity Monitor, is the only way to audit Hitachi file storage in Auditor. Review the
[overview](/docs/auditor/10.9/configuration/fileservers/activitymonitor/overview.md) for the
prerequisites and the data flow.

## Configure Hitachi for Activity Monitor

Configure the device and Activity Monitor by following the Activity Monitor documentation:

- [Hitachi activity](/docs/activitymonitor/10.2/requirements/activityagent/nas-device-configuration/hitachi-aac/hitachi-activity.md)
- [Configure the audit logs](/docs/activitymonitor/10.2/requirements/activityagent/nas-device-configuration/hitachi-aac/configurelogs.md)
- [Configure access to the logs](/docs/activitymonitor/10.2/requirements/activityagent/nas-device-configuration/hitachi-aac/configureaccesstologs.md)
- [Add a Hitachi host](/docs/activitymonitor/10.2/admin/monitoredhosts/add/hitachi.md)

## Add the item to a monitoring plan

Add the Hitachi item to the File Servers data source. See
[Dell PowerStore, Dell PowerScale, and Hitachi](/docs/auditor/10.9/configuration/monitoring-plans/fileservers/overview.md#dell-powerstore-dell-powerscale-and-hitachi).

Enter the same name or IP address that Activity Monitor uses for the device.
{/* TODO: Q5 which name to enter: NAM monitored host name, or any of name and IP */}
