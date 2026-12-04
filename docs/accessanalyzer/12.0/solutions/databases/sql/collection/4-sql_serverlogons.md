---
title: "4-SQL_ServerLogons Job"
description: "Use the Access Analyzer 4-SQL_ServerLogons Job to capture SQL server logon activity, including successful or failed logons."
sidebar_position: 50
---

# 4-SQL_ServerLogons Job

The 4-SQL_ServerLogons Job captures SQL server logon activity, which includes successful or failed
logons.

## Queries for the 4-SQL_ServerLogons Job

The AppnLogSQL Query uses the SMARTLog Data Collector and has been preconfigured to process the
Windows Event Log Type.

:::warning
Don't modify the query. The query is preconfigured for this job.
:::


![sqljobgroup18](/images/accessanalyzer/12.0/solutions/databases/sql/collection/sqljobgroup18.webp)

- AppnLogSQL – Uses SmartLog Data Collector to gather logon events
    - See the [SMARTLog Data Collector](/docs/accessanalyzer/12.0/admin/datacollector/smartlog/overview.md) topic
      for additional information
