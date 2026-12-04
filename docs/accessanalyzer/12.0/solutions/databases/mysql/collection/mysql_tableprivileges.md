---
title: "MySQL_TablePrivileges Job"
description: "Learn how the MySQL_TablePrivileges job in Access Analyzer collects MySQL table privileges from targeted servers using the SQL Data Collector."
sidebar_position: 30
---

# MySQL_TablePrivileges Job

The MySQL_TablePrivileges job collects MySQL table privileges from all the targeted
servers.

## Queries for the MySQL_TablePrivileges Job

The MySQL_TablePrivileges Job uses the SQL Data Collector for queries.

:::warning
Don't modify the query. The query is preconfigured for this job.
:::


![Query Selection](/images/accessanalyzer/12.0/solutions/databases/mysql/collection/querytableprivileges.webp)

The query is:

- Table Privileges - Returns table privileges from all the targeted servers.

## Analysis Task for the MySQL_TablePrivileges Job

Navigate to the **Databases** > **0.Collection** > **MySQL** > **MySQL_TablePrivileges** >
**Configure** node and select Analysis to view the analysis tasks.

:::warning
Don't modify or deselect the selected analysis task. The analysis task is
preconfigured for this job.
:::


![Analysis Selection](/images/accessanalyzer/12.0/solutions/databases/mysql/collection/analysistableprivileges.webp)

The default analysis task is:

- AIC Import - MySQL Permissions – Imports MySQL permissions to the AIC.
