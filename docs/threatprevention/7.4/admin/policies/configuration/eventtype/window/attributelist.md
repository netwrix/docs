---
title: "Attribute List Window"
description: "Use the Threat Prevention Attribute List window to pick Active Directory attributes to include or exclude, connect to a server, and filter by AD Classes."
sidebar_position: 20
---

# Attribute List Window

The Attribute List window provides a list of available Active Directory attributes to either include
or exclude. Selected attributes are added to the filter from where you clicked the **Add** (+)
button to open this window.

![Attribute List Window](/images/threatprevention/7.4/admin/policies/eventtype/window/attributelist.webp)

- Select a server from the drop-down menu and click **Connect**. Schema attributes are fetched from
  the selected server and displayed on the window.
- Use the **Filter by Selected Classes** checkbox to filter the list based on any AD Classes filter
  already set for the policy.
- The **Refresh** button refreshes the list.

Select the desired attributes and click **OK**. The selection is displayed in the appropriate box of
the AD Attributes filter or the LDAP Attributes filter.
