---
title: "Select Active Directory Trustees Window"
description: "Use the Select Active Directory Trustees window in Threat Prevention to browse or search for Exchange trustees to include or exclude in a filter."
sidebar_position: 80
---

# Select Active Directory Trustees Window

The Select Active Directory Trustees window provides a list of available Exchange trustees to either
include or exclude. Selected objects are added to the filter from where you clicked the **Add** (+)
button to open this window.

Trustees are the objects that rights are assigned to, e.g. Exchange mailboxes or Exchange
distribution lists.

![Select Active Directory Trustees Window](/images/threatprevention/7.4/admin/policies/eventtype/window/selectactivedirectory/adtrustees.webp)

- Select either Browse Mode or Search Mode.

- Select an Agent from the drop-down menu and click **Connect**.
- Navigate through the domain tree and check the desired item(s) in the **Results** pane on the
  right.
- Then click **OK** to close the window.

See the
[Selection Windows](/docs/threatprevention/7.4/admin/policies/configuration/eventtype/window/overview.md)
topic for additional information.

The selection is displayed in the appropriate box of the Exchange Trustees filter.

:::note
For information on the well-known SID types, see the Microsoft article
[Well-known SIDs](https://learn.microsoft.com/en-us/windows/win32/secauthz/well-known-sids).

:::
