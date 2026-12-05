---
title: "Activity Statistics Report"
description: "Review user activity counts for reads, writes, manages, and deletes on NFS Exports shares in Access Information Center, with trend graphs."
sidebar_position: 30
---

# Activity Statistics Report

The Activity Statistics report at the NFS Exports share and subfolder levels provides statistical
activity event information by user on the selected resource during the specified date range. This
report includes line graphs for Active Users Trend and Traffic Trend. The **Include subfolders**
option is active by default until removed. See the
[Results Pane](/docs/accessinformationcenter/12.0/resource-audit/navigate/overview.md#results-pane) topic for information on changing this
option.

![Activity Statistics report at the NFS Exports share and subfolder levels](/images/accessinformationcenter/12.0/resourceaudit/filesystem/nfsexports/nfsactivitystatistics.webp)

This report is comprised of the following columns:

- Trustee Name – Owner of the trustee account
- Trustee Account – Active Directory account associated with the trustee
- Department – Department to which the trustee account belongs
- Title – Trustee’s title as read from Active Directory
- Mail – Trustee’s email account as read from Active Directory
- EmployeeId – Corporate ID for the employee as read from Active Directory
- Description – Description of the trustee object as read from Active Directory
- DistinguishedName – Distinguished name for the trustee account
- Trustee Sid – Security ID of the object
- Is Disabled – True or False if trustee account is disabled
- Is Deleted – True or False if trustee account is deleted
- Is Stale – True or False if trustee account is stale (according to the length of inactive time
  used by the Access Analyzer data collection and analysis configuration to identify stale accounts)
- Reads – Count of view/read operations on files and subfolders
- Writes – Count of edit/modify operations on files and subfolders
- Manages – Count of permission change operations on files and subfolders
- Deletes – Count of delete operations on files and subfolders

The table data grid functions the same way as other table grids. See the
[Data Grid Features](/docs/accessinformationcenter/12.0/getting-started/navigate/datagrid.md) topic for additional information.

There are two line graphs at the bottom displaying Active Users Trend and Traffic Trend for the
selected resource.

![Active Users Trend line graph](/images/accessinformationcenter/12.0/resourceaudit/filesystem/nfsexports/activeuserstrendgraph.webp)

The Active Users Trend line graph provides a visual representation of the number of active users
over the selected date range. It indicates how many users are performing operations per day.

![Traffic Trend line graph](/images/accessinformationcenter/12.0/resourceaudit/filesystem/nfsexports/traffictrendgraph.webp)

The Traffic Trend line graph provides a visual representation of the number of operations events
that occurred by operation type over the selected date range. It indicates what volume of operations
occurred per day. Each operation type is shown with a different color, as indicated by the legend.

See the
[Activity Report Results Pane Features](/docs/accessinformationcenter/12.0/resource-audit/navigate/overview.md#activity-report-results-pane-features)
topic for instructions on filtering the trend graphs.
