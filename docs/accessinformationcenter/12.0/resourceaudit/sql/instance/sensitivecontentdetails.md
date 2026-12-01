---
title: "Sensitive Content Details Report"
description: "Review tables on a selected instance with sensitive criteria matches in Access Information Center, including criteria name, type, path, and column name."
sidebar_position: 20
---

# Sensitive Content Details Report

The Sensitive Content Details report at the instance level provides details of tables where criteria
matches were found on the selected instance. This report includes a second table with criteria
matches visible to Access Information Center users with either Security Team Member or Administrator
roles. The Matches table requires the storage of discovered sensitive data within the Access
Analyzer database or it will be blank.

![Sensitive Content Details report at the iInstance level](/images/accessinformationcenter/12.0/resourceaudit/sql/instance/instancesensitivecontentdetails.webp)

This report includes the following columns:

- Criteria Name – Type of potentially sensitive criteria matches found
- Criteria Type – Pattern for pattern based matches (System Criteria), and subject type based on
  Subject Profile matches (for example, Customer, Employee, and so on)
- Path – Location of the table where the criteria matches were found
- Sub File – Column name of where the sensitive data resides
- Count – Number of tables with criteria matches
- Attributes – Comma separated list of Attributes found for the identity

There is one table at the bottom displaying Matches in the tables where the selected criterion value
were found:

- Prefix – Not populated
- Match – Lists any sensitive data matches found for the highlighted criteria in the top grid of the
  report
- Suffix – Not populated
- Sub File – Column name of where the sensitive data resides
