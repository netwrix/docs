---
title: "Dell PowerScale"
description: "Prepare a Dell PowerScale cluster for the Netwrix Activity Monitor item in Netwrix Auditor, and combine it with the native Dell Isilon/PowerScale item."
sidebar_position: 20
---

# Dell PowerScale

The **Dell PowerScale** item of the File Servers data source gets file activity from Netwrix Activity
Monitor. Activity Monitor collects the events from the cluster and sends them to Netwrix Auditor. For
the general workflow, see the
[Netwrix Activity Monitor Items](/docs/auditor/10.9/configuration/fileservers/activitymonitor/overview.md)
overview.

## Configure the cluster for Activity Monitor

Configure the cluster and add it to Activity Monitor before you add the item to a monitoring plan:

- [Dell PowerScale activity configuration](/docs/activitymonitor/10.2/requirements/activityagent/nas-device-configuration/isilon-powerscale-aac/isilon-activity.md)
- [Manually configure auditing in OneFS](/docs/activitymonitor/10.2/requirements/activityagent/nas-device-configuration/isilon-powerscale-aac/manualconfiguration.md)
- [Add a Dell PowerScale host](/docs/activitymonitor/10.2/admin/monitoredhosts/add/dellpowerscale.md)

Enter the same name or IP address that you used when you added the host on the **Monitored Hosts & Services** tab
in Activity Monitor.

To add the item to a monitoring plan, see
[Dell PowerStore, Dell PowerScale, and Hitachi](/docs/auditor/10.9/configuration/monitoring-plans/fileservers/overview.md#dell-powerstore-dell-powerscale-and-hitachi).

## Use with the Dell Isilon/PowerScale item

Netwrix Auditor and Netwrix Activity Monitor need different OneFS audit event types for file reads
and writes. A cluster that you configured for one item doesn't send the events that the other item
needs:

| Item | OneFS audit events for reads and writes | Events received through Dell Common Event Enabler (CEE) |
| --- | --- | --- |
| Dell Isilon/PowerScale (Auditor collects the data) | `read`, `write` | `CEPP_FILE_READ`, `CEPP_FILE_WRITE` |
| Dell PowerScale (Activity Monitor collects the data) | `close_file_modified`, `close_file_unmodified` | `CEPP_CLOSE_MODIFIED`, `CEPP_CLOSE_UNMODIFIED` |

The Dell Isilon/PowerScale item also relies on `create`, `delete`, `set_security`, and `rename`
success events and on failure events. Activity Monitor also uses `create_file`, `create_directory`,
`delete_file`, `delete_directory`, `rename_file`, `rename_directory`, `set_security_file`,
`set_security_directory`, and, optionally, `open_directory`.

If you configured the cluster for the Dell Isilon/PowerScale item and then add the Dell PowerScale
item, Activity Monitor receives no file read and write events. Add its event types to each audited
access zone and keep the existing settings.

:::warning
The `--audit-success=<list>` option replaces the whole list. Use `--add-audit-success` to keep the
event types that the other item needs.
:::

### Add the Activity Monitor events to a cluster that the native item monitors

**Step 1 –** Connect to the cluster through SSH as a user that can change audit settings.

**Step 2 –** View the current audit settings of the access zone:

```
isi audit settings view --zone=<zone-name>
```

**Step 3 –** Add the Activity Monitor event types without replacing the existing ones:

```
isi audit settings modify --zone=<zone-name> --add-audit-success=close_file_modified,close_file_unmodified
```

For details about the audit settings, see
the OneFS CLI Administration Guide in the
[Dell Isilon OneFS documentation](https://www.dell.com/support/product-details/en-us/product/isilon-onefs/resources/manuals).

If the success list lacks other Activity Monitor event types from this section, add them in the same
way.

**Step 4 –** Run `isi audit settings view --zone=<zone-name>` again and verify that the success list
contains the events of both items and that the failure list is unchanged.

For example, `<zone-name>` is `zone1`.

:::warning
Don't run the Activity Monitor manual step `--clear-audit-failure --clear-syslog-audit-events` on a
zone that the Dell Isilon/PowerScale item monitors. It removes the failure events that this item
reports.
:::

:::warning
If Activity Monitor configures auditing on the cluster automatically, it can replace the success and
failure event lists of the zone. Check the audit settings of the zone afterwards, and add the
Dell Isilon/PowerScale events with `--add-audit-success` and `--add-audit-failure`.
:::

### Add the Dell Isilon/PowerScale events to a cluster that Activity Monitor monitors

If you configured the cluster for Activity Monitor and then add the Dell Isilon/PowerScale item, the
zone lacks the `read` and `write` events and the failure events that the item needs. Add them with
`--add-audit-success` and `--add-audit-failure`, as in the previous procedure. For the full list of
events, see Step 6 in
[Normal and Enterprise modes](/docs/auditor/10.9/configuration/fileservers/dellisilon/normal.md) or
[Compliance mode](/docs/auditor/10.9/configuration/fileservers/dellisilon/compliance.md).

:::note
The Dell PowerScale item supports the System access zone, but Dell doesn't recommend using it for
auditing. Use a dedicated access zone instead, if possible.
:::
