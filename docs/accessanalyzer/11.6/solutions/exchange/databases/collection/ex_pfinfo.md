---
title: "2.PF > EX_PFInfo Job"
description: "Learn how the Access Analyzer EX_PFInfo job uses MAPI to collect Public Folder Database information on database sizing, growth, and trends."
sidebar_position: 20
---

# 2.PF > EX_PFInfo Job

The EX_PFInfo job uses MAPI to gather Public Folder Database Information focusing on database
sizing, growth, and trends.

![2.PF > EX_PFInfo Job in the Jobs Tree](/images/accessanalyzer/11.6/solutions/exchange/databases/collection/pfjobstree.webp)

The EX_PFInfo job is located in the 2.PF job group.

## Queries for the EX_PFInfo Job

The EX_PFInfo Job uses the Exchange2K Data Collector for the query.

:::warning
Don't modify the query. The query is preconfigured for this job.
:::


![Queries for the EX_PFInfo Job](/images/accessanalyzer/11.6/solutions/exchange/databases/collection/pfinfoquery.webp)

The following query is included in the EX_PFInfo Job:

- Exchange Public Store Information – Collects Exchange Public Store information
