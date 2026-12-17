---
title: "Notification: Table Type"
description: "Choose the source table type for Access Analyzer notifications, either Change Detection Table or Other, on the Source Table Selection page of the wizard."
sidebar_position: 10
---

# Notification: Table Type

Use the Source Table Selection page to choose the type of table to use as the data source for
notifications.

![Notification Data Analysis Module wizard Source Table Selection page](/images/accessanalyzer/12.0/admin/analysis/notification/tabletype.webp)

The following options are available:

- Change Detection Table – Sends notifications when the data changes. When you select this option,
  **Show only tables for this job** becomes the default selection on the Select Table
  page. This option targets only change detection tables within the current job. Possible tables (if
  any) display on the Select Table page. See the [Notification: Select Table](/docs/accessanalyzer/12.0/admin/analysis/notification/selecttable.md) topic
  for additional information.

    :::note
    Change Detection Table also locks selections to tables that you select through Other on
    the Select Table page. To select tables outside of **Show only tables for this job**,
    select Other on the Table Type page, then select either **Show All Tables** or **Show All SA
    Tables**, then click back to return to the Table Type page. Now selecting Change Detection Table
    and proceeding defaults the selection on the Select Table page to whichever option you
    previously selected through Other.
    :::


- Other – Sends a notification based on a value within a selected table. Selecting this option
  enables the following options on the Select Table page, each of which lists a specific set of
  tables available for selection:

    - Show All Tables
    - Show All SA Tables
    - Show only tables for this job
