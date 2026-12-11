---
title: "2-Box_Import Job"
description: "Learn how the 2-Box_Import Job imports data from the Box access and activity scans into the Access Analyzer database for reporting on Box access rights."
sidebar_position: 10
---

# 2-Box_Import Job

The 2-Box_Import Job takes the data collected from the 1-Box_Access Scans Job and the
1-Box_Activity Scans Job and imports it into the Access Analyzer database for analysis, providing
detailed reports on Box access rights, policies, configurations, activities, and content.

## Queries for the 2-Box_Import Job

The Import Query uses the Box Data Collector and has been preconfigured to use the Import Box
Permissions Category.

![Queries for the 2-Box_Import Job](/images/accessanalyzer/12.0/solutions/box/collection/importqueries.webp)

The 2-Box_Import Job has the following query:

- Import - Takes the data collected from Box and imports it into the Access Analyzer database for
  analysis, providing detailed reports on Box access rights, policies, configurations, activities,
  and content.
