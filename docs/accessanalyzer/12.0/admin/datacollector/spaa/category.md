---
title: "SPAA: Category"
description: "Choose a query category on the SPAA Data Collector Category page: SharePoint access, sensitive content, and activity scans, bulk imports, and maintenance tasks."
sidebar_position: 30
---

# SPAA: Category

The SPAA Data Collector Category page contains the following query categories, sub-divided by
auditing focus:

![Category page](/images/accessanalyzer/12.0/admin/datacollector/spaa/category.webp)

The options on the Category page are:

- The **SharePoint Access Audits** category scans hosts for SharePoint access information and has
  two selections to choose from:
    - Scan SharePoint Access – Performs SharePoint access audits
    - Bulk Import Access Scan Results – Imports SharePoint access scan results into the Access
      Analyzer database
- The **Sensitive Content** category scans hosts for sensitive data information and has two
  selections to choose from:
    - Scan for Sensitive Content – Scans for sensitive content on SharePoint
    - Bulk Import Sensitive Content Scan Results – Imports sensitive content scan results into the
      Access Analyzer database
- The **SharePoint Activity Audits** category scans hosts for SharePoint activity information and
  has two selections to choose from:
    - Scan SharePoint Activity – Scans SharePoint activity log files
    - Bulk Import SharePoint Activity Scan Results – Imports SharePoint activity into the Access
      Analyzer database
- The **Maintenance** category runs upkeep tasks for the SharePoint Agent and the SharePoint data
  in the Access Analyzer database, and has two selections to choose from:
    - Update agent service – Updates the SharePoint Agent binaries on hosts that run the agent service
    - Resolve SharePoint Activity Resources – Links imported SharePoint activity (resources,
      trustees, web applications, site collections, and group membership changes) to the matching
      entries from the imported SharePoint Access scan results. The
      [SP_ResolveActivity Job](/docs/accessanalyzer/12.0/admin/jobs/instantjobs/sp_resolveactivity.md)
      uses this query.

:::tip
Remember, the sensitive data discovery options require you to install the Sensitive Data Discovery
Add-On on the Access Analyzer Console. If you use the SharePoint Agent, you must also install it on
the application server that hosts the Central Administration component.
:::
