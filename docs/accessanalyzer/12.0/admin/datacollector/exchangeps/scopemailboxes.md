---
title: "ExchangePS: Scope by Mailboxes"
description: "Define specific mailboxes to search in Access Analyzer by retrieving mailboxes, then adding or removing them in the Selected Mailboxes list."
sidebar_position: 50
---

# ExchangePS: Scope by Mailboxes

Use the Scope by Mailboxes page to define specific mailboxes to search. This page is enabled
when you select the **Scope by Mailbox Target Host: Local Host** option on the Scope page. See the
[ExchangePS: Scope](/docs/accessanalyzer/12.0/admin/datacollector/exchangeps/scope.md) topic for additional information.

When using the applet, the data collector will return mailboxes for the Exchange Forest in which the
Access Analyzer Console resides, and only return information about those mailboxes. For
Remote PowerShell, the data collector will return mailboxes for the Exchange Forest as well as
return information about those mailboxes.

![ExchangePS Data Collector Wizard Scope by Mailboxes page](/images/accessanalyzer/12.0/admin/datacollector/exchangeps/scopemailboxes.webp)

Click **Retrieve** to return all mailboxes in the Exchange Organization and populate them in the
Available Mailboxes list. Select desired mailboxes from the Available Mailboxes list and click
**Add** to add them to the Selected Mailboxes list. To remove undesired
mailboxes from Selected Mailboxes, select them and click **Remove**. Use the Select All and Clear All
buttons for quick selection.
