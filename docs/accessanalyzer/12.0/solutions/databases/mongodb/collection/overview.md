---
title: "0.Collection Job Group"
description: "Learn how Access Analyzer collects summary information from targeted MongoDB Servers, including configuration settings and sensitive data."
sidebar_position: 20
---

# 0.Collection Job Group

The MongoDB Solution Collection group collects high level summary information from
targeted MongoDB Servers. Other jobs in the MongoDB Solution Set use this information for
further analysis and to produce respective reports.

![0](/images/accessanalyzer/12.0/solutions/databases/mongodb/collection/0.collecitonjobgroup.webp)

The jobs in the 0.Collection Job Group are:

- [MongoDB_Configuration Job](/docs/accessanalyzer/12.0/solutions/databases/mongodb/collection/mongodb_configuration.md) — Collects MongoDB server instance and
  database configuration settings for use in the following analysis jobs and respective reports.
- [MongoDB_SensitiveDataScan Job](/docs/accessanalyzer/12.0/solutions/databases/mongodb/collection/mongodb_sensitivedatascan.md) — Discovers sensitive data in
  MongoDB databases based on pre-defined or user-defined search criteria
