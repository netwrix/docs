---
title: "MongoDB_Configuration Job"
description: "Learn how the Access Analyzer MongoDB_Configuration job collects MongoDB server instance and database configuration settings using the NoSQL Data Collector."
sidebar_position: 10
---

# MongoDB_Configuration Job

The MongoDB_Configuration job collects MongoDB server instance and database
configuration settings for use in the following analysis jobs and respective reports.

## Queries for the MongoDB_Configuration Job

The MongoDB_Configuration Job uses the NoSQL Data Collector for queries.

:::warning
Don't modify the query. The query is preconfigured for this job.
:::


![Query Selection - Mongo DB](/images/accessanalyzer/12.0/solutions/databases/mongodb/collection/configurationjob.webp)

The query is:

- Database Sizing — Returns size details for the selected MongoDB databases
