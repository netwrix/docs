---
title: "User Account Control Window"
description: "Select userAccountControl flags to monitor in a Threat Prevention policy using the Attribute Set and Attribute Clear checkboxes in the AD Attributes filter."
sidebar_position: 150
---

# User Account Control Window

Use the User Account Control (UAC) window to select specific UAC settings to be monitored by
the policy.

The User Account Control window is accessible if the userAccountControl attribute is included or
excluded in the policy through the AD Attributes filter.

![AD Attributes filter - serAccountControl attribute selected](/images/threatprevention/8.0/admin/policies/eventtype/window/useraccountcontrolattribute.webp)

In the Include Attributes or Exclude Attributes boxes, click the Operation menu that displays **Any
Value** for the userAccountControl attribute to open the User Account Control Window window.

![User Account Control Window](/images/threatprevention/8.0/admin/policies/eventtype/window/useraccountcotrol.webp)

This window displays a list of UAC flags for additional scoping. Select specific userAccountControl
flags using the **Attribute Set** and/or **Attribute Clear** checkboxes. When the selected attribute
is either added or removed in Active Directory, an event is created.
