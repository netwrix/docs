---
title: "SQL_SQLLogins Job"
description: "Use the Access Analyzer SQL_SQLLogins Job to review successful and failed logins across targeted SQL or Azure SQL servers, with analysis tasks and a report."
sidebar_position: 50
---

# SQL_SQLLogins Job

The SQL_SQLLogins Job provides information on successful and failed SQL server logins across all
targeted SQL or Azure SQL servers.

## Analysis Tasks for the SQL_SQLLogins Job

Navigate to the **Databases** > SQL > 3.Users and Roles > SQL_SQLLogins > Configure node and select
Analysis to view the analysis tasks.

:::warning
Don't modify or deselect the selected analysis tasks. The analysis tasks are
preconfigured for this job.
:::


![Analysis Selection](/images/accessanalyzer/12.0/solutions/databases/sql/usersroles/sqljobgroup28.webp)

The default analysis tasks are:

- Calculate user login details – Creates the SA_SQL_UserLogin_Details table accessible under the
  job’s Results node
- User Logins Instance Summary – Creates the SA_SQLServer_UserLogins_Summary table accessible under
  the job's Results node

In addition to the tables and views created by the analysis task, the SQL_SQLLogins Job produces the
following pre-configured report.

| Report     | Description                               | Default Tags | Report Elements                                                                                                                                                                                                                |
| ---------- | ----------------------------------------- | ------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| SQL Logins | This report lists user login information. | None         | This report is comprised of three elements: <ul><li>Bar Chart– Displays number of logins by instance</li><li>Table – Provides details on login exceptions by instance</li><li>Table – Provides details on SQL logins</li></ul> |
