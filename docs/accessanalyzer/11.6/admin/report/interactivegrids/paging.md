---
title: "Paging"
description: "Learn how paging in Access Analyzer report tables limits displayed data, uses arrows to move between pages of 10 records, and can't be used with grouping."
sidebar_position: 30
---

# Paging

Paging lets users interact with large sets of data more efficiently when viewing, filtering,
and sorting generated report tables by limiting the amount of data being displayed at a given time.
Reports let you navigate to specific pages using arrows at the bottom of the report.
Paging is enabled by default. See the
[Grid](/docs/accessanalyzer/11.6/admin/report/wizard/widgets.md#grid)
topic for additional information.

:::note
Paging and grouping can't be enabled at the same time. When Paging is enabled, the
Grouping options are disabled for the report.
:::


![Paging](/images/accessanalyzer/11.6/admin/report/interactivegrids/paging.webp)

When paging is enabled, arrows are displayed that let you navigate to the next page, last page,
previous page, or first page. If the data is filtered, it is indicated at the end of the line. Each
page contains 10 records.
