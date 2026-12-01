---
title: "UX_ParseSudeors Job"
description: "Learn how the Access Analyzer UX_ParseSudoers job uses the Unix Data Collector and its ParseSudoers query to parse sudoers rights on target hosts."
sidebar_position: 20
---

# UX_ParseSudeors Job

The UX_ParseSudoers job parses all rights granted via sudoers in the audited environments.

## Queries for the UX_ParseSudoers Job

The UX_ParseSudoers job uses the Unix Data Collector for the following query:

:::warning
The query is preconfigured for this job. Never modify the query.
:::


![Queries for the UX_ParseSudoers Job](/images/accessanalyzer/11.6/solutions/unix/privilegedaccess/sudoers/collection/parsesudoersquery.webp)

The query for the UX_ParseSudoers job is:

- ParseSudoers – Parses the sudoers file on the target host
