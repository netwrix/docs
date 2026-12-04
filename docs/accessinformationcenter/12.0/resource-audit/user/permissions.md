---
title: "Permissions Report"
description: "Use the Access Information Center Permissions report to see every resource where a user has direct or inherited permissions, including rights and masks."
sidebar_position: 110
---

# Permissions Report

The Permissions report for a user object provides a list of all resources where the audited user has
been assigned permissions. The **Include Inherited** filter checkbox is active by default, which
means the report displays both direct and inherited permissions unless modified by the Access
Information Center user. See the [Results Pane](/docs/accessinformationcenter/12.0/resource-audit/navigate/overview.md#results-pane) topic for
information on filter options.

:::note
Users must be assigned permissions directly to an object to appear in this report. Users who receive access as part of an AD group membership will only be reflected in the [Effective Access Report](/docs/accessinformationcenter/12.0/resource-audit/user/effectiveaccess.md)
:::

![Permissions report](/images/accessinformationcenter/12.0/resourceaudit/user/permissions.webp)

This report is comprised of the following columns:

- Collector – Refers to the collection source for the permission (for example, **FileSystem** for
  the Access Analyzer File System Solution, **SharePoint** for the Access Analyzer SharePoint
  Solution, and so on)
- Server Name – Name of the file system server or SharePoint farm/instance where the permission is
  set
- Type – Type of resource where the permission is set
- Source – Direct or Inherited permission type
- Path – Location of the resource where the permission is set

The following rights are a normalized representation of the permissions granted to the trustee:

- List – Right to view list of resources
- Read – Right to view/read resources
- Write – Right to add or modify resources
- Delete – Right to delete resources
- Manage – Equivalent to full control over resources

The following columns display the combined direct and inherited rights:

- Allow Mask – Bitmask corresponding to Windows ACE permission bits for combined direct and
  inherited allow rights
- Deny Mask – Bitmask corresponding to Windows ACE permission bits for combined direct inherited
  deny rights

The table data grid behaves like other table grids. See the
[Data Grid Features](/docs/accessinformationcenter/12.0/getting-started/navigate/datagrid.md) topic for additional information.
