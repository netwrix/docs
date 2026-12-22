---
title: "Save Current View"
description: "Create a dynamic host list in Access Analyzer by filtering the host inventory data grid and using Save Current View from the Host Management node."
sidebar_position: 110
---

# Save Current View

Use the **Save Current View** option to create a dynamic host list. This option is available from
either the Host Management node or an individual host list node. The option is inactive until you
apply a filter to the data grid. To create a dynamic host list:

**Step 1 –** Select the Host Management or individual host list node to create the host list from.

**Step 2 –** Filter the data grid for the criteria you want. See the
[Host Inventory Data Grid](/docs/accessanalyzer/12.0/admin/hostmanagement/datagrid.md) topic for additional information.

![savecurrentview](/images/accessanalyzer/12.0/admin/hostmanagement/actions/savecurrentview.webp)

**Step 3 –** Click **Save Current View** in the Activities pane.

![Host List name window](/images/accessanalyzer/12.0/admin/hostmanagement/actions/hostlistname.webp)

**Step 4 –** On the Host list name window, provide a unique, descriptive name for the new host list
and click **OK**.

The new host list displays under the Host Management node. When the Access Analyzer Console closes
the host lists under the Host Management node, the hosts reorganize in alphanumeric order. Like the
default host lists, Access Analyzer auto-populates and updates custom dynamic host lists according
to host inventory.

:::info
Don't modify the criteria after you create a dynamic-based list. Instead, delete and recreate the
list.
:::


See the [Dynamic Host Lists](/docs/accessanalyzer/12.0/admin/hostmanagement/lists.md#dynamic-host-lists) topic for more information on dynamic
host lists.
