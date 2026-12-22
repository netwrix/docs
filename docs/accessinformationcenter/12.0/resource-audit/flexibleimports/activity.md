---
title: "Activity Report"
description: "View the Activity report in Access Information Center to see trustee, operation, access result, and path details for imported data in a date range."
sidebar_position: 20
---

# Activity Report

The Activity report for imported data displays activity on the resource during the selected date
range. The **Include Subfolders** option is active by default until removed. See the
[Results Pane](/docs/accessinformationcenter/12.0/resource-audit/navigate/overview.md#results-pane) topic for information on changing this option.

![Activity report for imported data](/images/accessinformationcenter/12.0/resourceaudit/flexibleimports/activity.webp)

This report includes the following columns:

- Access Time – Date and timestamp for when the operation occurred
- Trustee Name – Owner of the trustee account
- Trustee Account – Account associated with the trustee
- Department – Department to which the trustee account belongs
- Title – Trustee’s title
- Mail – Trustee’s email account
- EmployeeId – Corporate ID for the employee
- Description – Description of the trustee object
- DistinguishedName – Distinguished name for the trustee account
- ObjectSid – Security ID of the object
- Disabled – True or False if trustee account is disabled
- Deleted – True or False if trustee account is deleted
- Resource – Type of resource
- Operation – Type of operation performed
- Access – Whether the trustee was granted access to execute the operation: **Allowed** or
  **Denied**
- Path – Database object that was acted upon
- Target Path – Query that triggered the activity event to be stored
- Process Name – Name of the process which performed the operation

The table data grid functions the same way as other table grids. See the
[Data Grid Features](/docs/accessinformationcenter/12.0/getting-started/navigate/datagrid.md) topic for additional information.
