---
title: "ExchangePS: Scope by Mailboxes"
description: "Define specific mailboxes to search in Enterprise Auditor by retrieving mailboxes from the Exchange Organization, then adding or removing them."
sidebar_position: 50
---

# ExchangePS: Scope by Mailboxes

Use the Scope by Mailboxes page to define specific mailboxes to search. You enable this page by
selecting the **Scope by Mailbox Target Host: Local Host** option on the Scope page. See the
[ExchangePS: Scope](/docs/accessanalyzer/11.6/admin/datacollector/exchangeps/scope.md) topic
for additional information.

When using the applet, the data collector will return mailboxes for the Exchange Forest in which the
Enterprise Auditor Console resides, and only return information about those mailboxes. For
Remote PowerShell, the data collector will return mailboxes for the Exchange Forest as well as
return information about those mailboxes.

![ExchangePS Data Collector Wizard Scope by Mailboxes page](/images/accessanalyzer/11.6/admin/datacollector/exchangeps/scopemailboxes.webp)

Click **Retrieve** to return all mailboxes in the Exchange Organization and populate them in the
Available Mailboxes list. Select desired mailboxes from the Available Mailboxes list and click
**Add**. The wizard adds the selected mailboxes to the Selected Mailboxes list. To remove undesired
mailboxes from Selected Mailboxes, select them and click **Remove**. The Select All and Clear All
buttons let you select quickly.
