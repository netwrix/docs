---
title: "2-SEEK Bulk Import Job"
description: "Learn how the Access Analyzer 2-SEEK Bulk Import job imports collected sensitive data from targeted file servers into SQL server using the FSAA Data Collector."
sidebar_position: 90
---

# 2-SEEK Bulk Import Job

The 2-SEEK Bulk Import job is designed to import collected sensitive data information from the
targeted file servers.

## Query for the 2-SEEK Bulk Import Job

The Bulk Import query uses the FSAA Data Collector and has been preconfigured to use the Sensitive
data Bulk import category.

![Query for the 2-SEEK Bulk Import Job](/images/accessanalyzer/11.6/solutions/filesystem/collection/seekbulkimportquery.webp)

- Bulk Import – Imports data into SQL server

    - Typically this query isn't modified. See the
      [FileSystemAccess Data Collector](/docs/accessanalyzer/11.6/admin/datacollector/fsaa/overview.md)
      topic for information on when this query should be modified.
