---
title: "AWS: Category"
description: "Choose the scan type for an AWS instance in Access Analyzer, such as Collect Org data, Collect IAM data, Collect S3, or Collect SDD data, or run maintenance."
sidebar_position: 10
---

# AWS: Category

Use the Category page to select the type of scan for the targeted AWS instance or maintenance task
to perform.

![AWS Category page](/images/accessanalyzer/12.0/admin/datacollector/aws/category.webp)

The options on the Category page are:

- AWS scan jobs

    - Collect Org data – Collects all organization info from an AWS instance
    - Collect IAM data – Collects all users, groups, and roles from an AWS instance
    - Collect S3 – Collects S3 data
    - Collect SDD data – Scans S3 objects for potentially sensitive data

- Maintenance

    - Drop AWS DC Tables – Removes AWS data collector data and tables from the Access Analyzer
      database. See the [Drop AWS Tables](/docs/accessanalyzer/12.0/admin/datacollector/aws/droptables.md) topic for additional information.
