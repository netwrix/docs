---
title: "SPAA: Activity Date Scope"
description: "Configure the Activity Date Scope page in Access Analyzer to set a relative or absolute timespan and data retention for SharePoint activity scans."
sidebar_position: 110
---

# SPAA: Activity Date Scope

Use the Activity Date Scope page to configure the range of dates for which the SharePoint activity
scan collects data. It's a wizard page for the category of Scan SharePoint Activity.

![Activity Date Scope page](/images/accessanalyzer/11.6/admin/datacollector/spaa/activitydatescope.webp)

Use the radio buttons to select the **Scan Filters**.

- Relative Timespan
    - Collect Activity from the last 180 days – Configure the number of days to collect activity
      with the up and down arrows
    - Retain data – The timespan for data retention. Select from the dropdown list:
        - within timespan
        - forever
- Absolute Timespan

    - Start date – Click the down arrow to access the calendar and select the start date for data
      collection
    - End date – Click the down arrow to access the calendar and select the end date for data
      collection

    :::note
    Selecting Absolute Timespan will not affect activity data collected during Relative
    Timespan scans.

    :::
