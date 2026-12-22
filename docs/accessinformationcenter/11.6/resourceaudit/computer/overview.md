---
title: "Computer Reports"
description: "Learn how Access Information Center Computer reports show where a computer has access, what it does with that access, and its Active Directory permissions."
sidebar_position: 150
---

# Computer Reports

Computer reports are accessed through the Computer Audit interface. You can access Computer reports
by searching for computer objects on the Home page. See the
[Search Features](/docs/accessinformationcenter/11.6/resourceaudit/navigate/search.md)
topic for additional information. The computer object being reviewed is identified in the upper-left
corner. The data within these reports is collected by the Enterprise Auditor solutions which provide
data to the Resource reports. See the solution you want topic in the
[Netwrix Enterprise Auditor Documentation](https://helpcenter.netwrix.com/category/accessanalyzer)
for additional information.

Computer reports identify the following information as scanned from the targeted environments:

- Everywhere a particular computer has access
- What is that computer doing with the access
- What Active Directory permissions are applied to the computer object

The Computer Audit interface resembles the Resource Audit Interface but lacks the **Resources**
pane. The computer object being reviewed is identified in the upper-left corner. See the
[Resource Audit Interface](/docs/accessinformationcenter/11.6/resourceaudit/navigate/resource.md) topic
for additional information.

Activity reports display information for a selected date range. Some of the reports also include
Trend graphs. Trend graphs provide a visual representation of the activity that occurred over the
selected date range. See the
[Activity Report Results Pane Features](/docs/accessinformationcenter/11.6/resourceaudit/navigate/overview.md#activity-report-results-pane-features)
topic for instructions on selecting a date range and filtering the Trend graphs. Activity reports
display local time stamps. Activity information is represented in two ways:

- Activity Statistics – Statistics reports show the count of operation events performed for the
  selected resource within the selected date range. These events are normalized into the operations
  of Reads, Writes, Deletes, and Manages. See the
  [Activity Statistics Report](/docs/accessinformationcenter/11.6/resourceaudit/computer/activitystatistics.md) topic
  for additional information.
- Activity Details – Details reports show the specific operation events that occurred for the
  selected resource within the selected date range. See the
  [Activity Details Report](/docs/accessinformationcenter/11.6/resourceaudit/computer/activitydetails.md) topic
  for additional information.
