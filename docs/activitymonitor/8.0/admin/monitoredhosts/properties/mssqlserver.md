---
title: "MS SQL Server Tab"
description: "Configure SQL activity monitoring in Activity Monitor: set the audit polling interval, enable Trace automatically, and test the SQL Server connection."
sidebar_position: 80
---

# MS SQL Server Tab

The MS SQL Server tab on SQL Server host's properties window lets you configure
SQL activity monitoring on the host.

![MS SQL Server Tab](/images/activitymonitor/8.0/admin/monitoredhosts/properties/mssqlservertab.webp)

The configurable options are:

- Enable Trace automatically — Check the box to enable the activity monitor to enable Trace
  automatically if it is disabled
- Audit polling interval — Configure the interval between audits. The default is **15 seconds**.
- Open instruction... — Click **Open Instruction...** to view steps on how to create a login for
  SQL monitoring

    - Certain permissions are required to create a login for SQL monitoring. See the

- Server name\instance — Server name\instance of the SQL Server to be monitored
- User name — User for the SQL Server
- User password — Password for the SQL Server
- Connect — Click **Connect** to test the settings
