---
title: "SQL Server State-In-Time Reports"
description: "Browse Netwrix Auditor state-in-time reports for SQL Server roles, permissions, and databases, and learn how to enable data collection in a monitoring plan."
sidebar_position: 40
---

# SQL Server State-In-Time Reports

These are reports on the SQL Server state-in-time data, including roles, permissions, and other
configuration settings:

- [Account Permissions in SQL Server](/docs/auditor/10.9/admin/reports/types/stateintime/sqlserveroverview/sqlaccountpermissions.md)
- [Object Permissions in SQL Server](/docs/auditor/10.9/admin/reports/types/stateintime/sqlserveroverview/sqlobjectpermissions.md)
- [SQL Server Databases](/docs/auditor/10.9/admin/reports/types/stateintime/sqlserveroverview/sqldatabases.md)
- [SQL Server Means Granted](/docs/auditor/10.9/admin/reports/types/stateintime/sqlserveroverview/sqlmeansgranted.md)
- [SQL Server-Level Roles](/docs/auditor/10.9/admin/reports/types/stateintime/sqlroles.md)

To instruct Netwrix Auditor to collect data needed for these reports, select the **Collect data
for state-in-time reports** option in the corresponding monitoring plan properties. See
the [Settings for Data Collection](/docs/auditor/10.9/configuration/monitoring-plans/create.md#settings-for-data-collection)
topic for additional information. By default, data collection will run daily at 4 AM.
