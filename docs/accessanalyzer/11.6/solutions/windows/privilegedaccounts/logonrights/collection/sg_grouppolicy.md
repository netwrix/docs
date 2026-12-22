---
title: "SG_GroupPolicy Job"
description: "Learn how the Access Analyzer SG_GroupPolicy job collects policy assignments from targeted servers, including log on locally, batch job, and service rights."
sidebar_position: 10
---

# SG_GroupPolicy Job

The SG_GroupPolicy job collects policy assignments from all targeted servers. The job audits the
following policy assignments:

- Allow log on locally
- Log on as a batch job
- Allow log on through Remote Desktop Services
- Log on as a service

## Queries for the SG_GroupPolicy Job

The SG_GroupPolicy job uses the GroupPolicy Data Collector for the following query:

:::warning
The query is preconfigured for this job. Never modify the query.
:::


![Queries for the SG_GroupPolicy Job](/images/accessanalyzer/11.6/solutions/windows/privilegedaccounts/logonrights/collection/grouppolicyquery.webp)

The query for the SG_GroupPolicy job is:

- GroupPolicy – Collects group policy information
