---
title: "Home Dashboard"
description: "Learn what the File System Activity Home dashboard in Netwrix Activity Monitor App for QRadar shows and how to change the time interval of its cards."
sidebar_position: 10
---

# Home Dashboard

The File System Activity Home dashboard contains the following cards:

![Home Dashboard for Netwrix Activity Monitor App for QRadar](/images/activitymonitor/9.0/siem/qradar/dashboard/homedashboard.webp)

- Active Users – Number of distinct users recorded performing any type of file activity to/from any
  host over the specified time interval
- Active Servers – Number of distinct servers accessed (destination IP Addresses) with any type of
  file activity recorded over the specified time interval
- Open Offenses – Number of ransomware offenses detected within QRadar from the file activity event
  data

    - The value for this card is a hyperlink to the [Ransomware Dashboard](/docs/activitymonitor/10.2/integrations/siem/qradar/app/ransomware.md).

- File Activity – Timeline of all file activity over the specified time interval
- Top Users – Displays the top five users associated with file activity over the specified
  time interval
- Top Servers – Displays up-to the top five servers (destination IP Addresses) associated with file
  activity over the specified time interval
- Latest Events – Tabular format of all file activity events which occurred over the specified time
  interval

    - See the [Table Card Features ](/docs/activitymonitor/10.2/integrations/siem/qradar/app/app.md#table-card-features) topic for additional
      information.

The time interval is identified in the upper-right corner with the Start and End boxes. This is set
by default to the “past day,” or 24 hours. To search within a different interval, either manually
enter the date and time you want or use the calendar buttons to set the date and time
interval you want. Then click Search to refresh the card data.
