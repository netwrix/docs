---
title: "AD_TimeSync Job"
description: "Learn how the Access Analyzer AD_TimeSync job collects TimeSync information from the registry for each domain controller using the Registry Data Collector."
sidebar_position: 30
---

# AD_TimeSync Job

The 0.**Collection > AD_TimeSync** Job collects TimeSync information from the registry for each
domain controller within the domain.

## Query for the AD_TimeSync Job

The AD_TimeSync Job uses the Registry Data Collector for the following query:

:::warning
Don't modify this query. The query is preconfigured for this job.
:::


![Query Selection](/images/accessanalyzer/12.0/solutions/activedirectory/domains/collection/timesyncquery.webp)

The queries for this job are:

- Timesync Info – Targets one domain controller per domain known to Access Analyzer to determine
  TimeSync information from the registry
    - See the [Registry Data Collector](/docs/accessanalyzer/12.0/admin/datacollector/registry.md) topic for
      additional information.
