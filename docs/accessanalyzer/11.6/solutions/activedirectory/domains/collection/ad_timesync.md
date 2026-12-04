---
title: "AD_TimeSync Job"
description: "Learn how the AD_TimeSync Job in Access Analyzer uses the Registry Data Collector to collect TimeSync information from the registry for domain controllers."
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


![Query Selection](/images/accessanalyzer/11.6/solutions/activedirectory/domains/collection/timesyncquery.webp)

The queries for this job are:

- Timesync Info – Targets one domain controller per domain known to Enterprise Auditor to determine
  TimeSync information from the registry
    - See the
      [Registry Data Collector](/docs/accessanalyzer/11.6/admin/datacollector/registry.md)
      topic for additional information.
