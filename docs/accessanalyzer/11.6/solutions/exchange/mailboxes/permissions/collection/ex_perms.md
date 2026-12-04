---
title: "EX_Perms Job"
description: "Learn how the Access Analyzer EX_Perms job uses the EWSMailbox Data Collector to return permissions applied to folders within Exchange mailboxes."
sidebar_position: 30
---

# EX_Perms Job

The EX_Perms job collects information about permissions applied to the folders within Exchange
mailboxes.

## Queries for the EX_Perms Job

The EX_Perms job uses the EWSMailbox Data Collector.

![Queries for the EX_Perms Job](/images/accessanalyzer/11.6/solutions/exchange/mailboxes/permissions/collection/permsquery.webp)

The following query is included in the EX_Perms job.

- Exchange Mailbox Permissions – Returns Exchange mailbox folder permissions

    - By default set to search all mailboxes. It can be scoped.
    - See the
      [EWSMailbox Data Collector](/docs/accessanalyzer/11.6/admin/datacollector/ewsmailbox/overview.md)
      topic for additional information
