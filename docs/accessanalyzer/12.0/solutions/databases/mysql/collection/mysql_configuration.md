---
title: "MySQL_Configuration Job"
description: "Learn how the MySQL_Configuration Job in Access Analyzer collects MySQL server instance and database configuration settings using the SQL Data Collector."
sidebar_position: 10
---

# MySQL_Configuration Job

The MySQL_Configuration Job collects MySQL server instance and database configuration
settings for use in the following analysis jobs and respective reports.

## Queries for the MySQL_Configuration Job

The MySQL_Configuration Job uses the SQL Data Collector for queries.

:::warning
Don't modify the query. The query is preconfigured for this job.
:::


![Query Selection](/images/accessanalyzer/12.0/solutions/databases/mysql/collection/configurationjob.webp)

The query is:

- Database Sizing - Returns size details for the selected MySQL databases
