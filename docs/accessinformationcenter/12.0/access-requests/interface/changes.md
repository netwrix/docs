---
title: "Changes Window"
description: "Open the Changes window in Access Information Center to see the event time, status, group name, update type, and member name for a request."
sidebar_position: 20
---

# Changes Window

Select the request you want on the [Request History Tab](/docs/accessinformationcenter/12.0/access-requests/interface/interface.md#request-history-tab) of the
Access Requests interface and click **View Changes**. The Changes window opens.

![Changes window](/images/accessinformationcenter/12.0/accessrequests/window/changes.webp)

The table displays the following information for selected trustee:

- Event Time – Date timestamp of when the change was committed
- Status – Icon indicates the decision made by the owner on the request: Accepted (green check
  mark), Declined (red **x**), or Canceled (orange circle with slash)
- Group Name – Name of the group where membership was modified to process the change in Active
  Directory. Access to File System and SharePoint resources are controlled through Access Groups.
  See the [Access Groups](/docs/accessinformationcenter/12.0/resource-owners/accessgroups.md) topic for additional information.
- Update Type – Indicates if group membership was added or removed to process the change
- Member Name – sAMAccountName associated with the domain user whose membership was being changed

:::note
The table data grid functions the same way as other Access Information Center table grids.
See the [Data Grid Features](/docs/accessinformationcenter/12.0/getting-started/navigate/datagrid.md) topic for additional information.
:::


Click **OK** to close the window.
