---
title: "0.Collection Job Group"
description: "Learn how the Access Analyzer MongoDB Solution Collection group gathers server summary data, configuration settings, and sensitive data scan results."
sidebar_position: 20
---

# 0.Collection Job Group

The MongoDB Solution Collection group is designed to collect high level summary information from
targeted MongoDB Servers. This information is used by other jobs in the MongoDB Solution Set for
further analysis and producing respective reports.

![0](/images/accessanalyzer/11.6/solutions/databases/mongodb/collection/0.collecitonjobgroup.webp)

The jobs in the 0.Collection Job Group are:

- [MongoDB_Configuration Job](/docs/accessanalyzer/11.6/solutions/databases/mongodb/collection/mongodb_configuration.md)
  — Collects MongoDB server instance and database configuration settings for use in the following
  analysis jobs and respective reports.
- [MongoDB_SensitiveDataScan Job](/docs/accessanalyzer/11.6/solutions/databases/mongodb/collection/mongodb_sensitivedatascan.md)
  — Discovers sensitive data in MongoDB databases based on pre-defined or user-defined search
  criteria
