---
title: "Db2_DirectPermissions Job"
description: "Use Access Analyzer to view direct user and role permissions on database objects in targeted Db2 database servers, with a summary by database."
sidebar_position: 10
---

# Db2_DirectPermissions Job

This job provides insight into direct user and role permissions to all the database objects in the
targeted Db2 database servers.

## Analysis Tasks for the Db2_DirectPermissions Job

Navigate to the **Jobs** > **Databases** > **Db2** > **Permissions** > **Db2_DirectPermissions** >
**Configure** node and select **Analysis** to view the analysis tasks.

:::warning
Don't modify or deselect the selected analysis tasks. The analysis tasks are
preconfigured for this job.
:::


![Analysis Tasks for the Db2_DirectPermissions Job](/images/accessanalyzer/11.6/solutions/databases/db2/permissions/directpermissionsanalysis.webp)

The default analysis tasks are:

- Direct Permissions – Highlights permissions directly assigned to Db2 objects
- Database Summary – Summarizes Db2 direct permissions by database

## Report for the Db2_DirectPermissions Job

In addition to the tables and views created the analysis task, the Db2_DirectPermissions job
produces the following preconfigured report.

| Report             | Description                                                                         | Default Tags | Report Elements                                                                                                                                                                            |
| ------------------ | ----------------------------------------------------------------------------------- | ------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| Direct Permissions | This report shows details on the direct permissions in the audited Db2 environment. | None         | This report is comprised of three elements: <ul><li>Bar Chart – Displays Database Summary</li><li>Table – Displays Database Summary</li><li>Table – Displays permissions details</li></ul> |
