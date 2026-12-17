---
title: "Select Active Directory Perpetrators Window"
description: "Use the Select Active Directory Perpetrators window in Threat Prevention to browse or search AD users and groups and add them to an event filter."
sidebar_position: 70
---

# Select Active Directory Perpetrators Window

The Select Active Directory Perpetrators window provides a list of available AD users and groups.
Selected objects are added to the filter from where you clicked the **Add** (+) button to open this
window.

![Select Active Directory Perpetrators Window](/images/threatprevention/8.0/admin/policies/eventtype/window/adperpetrators.webp)

- Select either Browse Mode or Search Mode.

- Select an Agent from the dropdown menu and click **Connect**.
- Navigate through the domain tree and check the items you want in the **Results** pane on the
  right.
- Then click **OK** to close the window.

See the [Selection Windows](/docs/threatprevention/8.0/admin/policies/configuration/eventtype/window/overview.md) topic for additional information.

The selection is displayed in the appropriate box of the AD Account filter, the AD Perpetrator
filter, the Exchange Perpetrators filter, or the Perpetrators to Exclude filter.

:::note
For information on the well-known SID types, see the Microsoft article
[Well-known SIDs](https://learn.microsoft.com/en-us/windows/win32/secauthz/well-known-sids).

:::
