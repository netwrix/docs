---
title: "Box: Activity Timeframe Scope"
description: "Configure the timeframe for Box activity data collection in Access Analyzer using a relative or absolute timespan, with data retention settings."
sidebar_position: 60
---

# Box: Activity Timeframe Scope

Use the Activity Timespan Scope page (ActivityTimeframeScope) to configure Box activity data
collection. It is a wizard page for the Scan Box Activity category.

![Box DC Wizard Activity Timespan Scope page](/images/accessanalyzer/11.6/admin/datacollector/box/activitytimeframe.webp)

Select one of the following options to configure the timeframe for Box data collection:

- Relative Timespan – Collects activity from a set number of days relative to the present

    - Collect activity from the last [number] Days – Enter the number of days for which activity
      data collection is required. The default is 180. The maximum timespan is 365 days.
    - Data retention settings – Select a preferred retention setting

        - Within timespan – Deletes all data outside of the selected timespan
        - Retain all data – Retains all data collected inside or outside of the selected timespan

- Absolute Timespan – Enter the interval of days for which activity data collection is required. The
  default End Date is the current day.

    :::note
    Choosing an absolute timespan will not affect activity data during relative timespan
    scans.

    :::
