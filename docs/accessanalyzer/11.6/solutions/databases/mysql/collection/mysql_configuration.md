---
title: "MySQL_Configuration Job"
description: "Learn how the Access Analyzer MySQL_Configuration Job collects MySQL server instance and database configuration settings using its Database Sizing query."
sidebar_position: 10
---

# MySQL_Configuration Job

The MySQL_Configuration Job is designed to collect MySQL server instance and database configuration
settings for use in the following analysis jobs and respective reports.

## Queries for the MySQL_Configuration Job

The MySQL_Configuration Job uses the SQL Data Collector for queries.

:::warning
Don't modify the query. The query is preconfigured for this job.
:::


![Query Selection](/images/accessanalyzer/11.6/solutions/databases/mysql/collection/configurationjob.webp)

The query is:

- Database Sizing - Returns size details for the selected MySQL databases
