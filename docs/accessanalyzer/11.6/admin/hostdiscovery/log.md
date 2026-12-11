---
title: "Discovery Log"
description: "View Access Analyzer host discovery logs, filter transactions by log date and query name, and review the date, kind, source, host name, and message columns."
sidebar_position: 40
---

# Discovery Log

The **Host Discovery** > **Discovery Log** node lists host discovery logs. These logs record
transactions that occur while host discovery and host inventory tasks run.

![Discovery Log](/images/accessanalyzer/11.6/admin/hostdiscovery/discoverylog.webp)

Configure the Discovery Log logging level within the **Settings** > **Host Discovery** node. See
the
[Host Discovery](/docs/accessanalyzer/11.6/admin/settings/hostdiscovery.md)
topic for additional information.

The following options are above the data grid:

- Reload Log – Refresh the log data for the selected Log date and Query Name
- Log date – Select the **Log date** you want from the dropdown menu to view transactions
- Query Name – The default selection is **All Queries**. To narrow the data to a desired query,
  select a query name from the dropdown menu.

The data grid contains the following columns:

- Date – Date timestamp of transaction
- Kind – Type of transaction recorded (Error, Warning, Info, Debug), controlled by the configured
  logging level
- Source – Selectively used, the source value reflects the core component responsible for producing
  the message
- HostName – Name of the targeted host where the transaction occurred
- Message – Log transaction message
