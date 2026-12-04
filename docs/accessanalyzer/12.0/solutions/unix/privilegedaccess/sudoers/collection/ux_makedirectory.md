---
title: "UX_MakeDirectory Job"
description: "Learn how the Access Analyzer UX_MakeDirectory job uses the Unix Data Collector to create a temporary directory on the target host for the UX_ParseSudoers job."
sidebar_position: 10
---

# UX_MakeDirectory Job

The UX_MakeDirectory job creates a temporary Access Analyzer directory on the target host to be used
by the UX_ParseSudoers job.

## Queries for the UX_MakeDirectory Job

The UX_MakeDirectory job uses the Unix Data Collector for the following query:

:::warning
The query is preconfigured for this job. Never modify the query.
:::


![Queries for the UX_MakeDirectory Job](/images/accessanalyzer/12.0/solutions/unix/privilegedaccess/sudoers/collection/makedirectoryquery.webp)

- MakeDirectory – Makes a directory for the sudoers.pl file on the target host
