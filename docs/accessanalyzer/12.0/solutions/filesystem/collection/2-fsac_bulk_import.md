---
title: "2-FSAC Bulk Import Job"
description: "Learn how the 2-FSAC Bulk Import job in Access Analyzer imports collected access information from targeted file servers into SQL Server."
sidebar_position: 80
---

# 2-FSAC Bulk Import Job

The 2-FSAC Bulk Import job is designed to import collected access information from the targeted file
servers.

## Query for the 2-FSAC Bulk Import Job

The Bulk Import query uses the FSAA Data Collector and has been preconfigured to use the File system
activity Bulk import category.

![Query for the 2-FSAC Bulk Import Job](/images/accessanalyzer/12.0/solutions/filesystem/collection/fsacbulkimportquery.webp)

- Bulk Import – Imports data into SQL Server

    - Typically this query isn't modified. See the
      [FileSystemAccess Data Collector](/docs/accessanalyzer/12.0/admin/datacollector/fsaa/overview.md) topic for
      information on when this query should be modified.
