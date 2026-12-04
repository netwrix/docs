---
title: "Sensitive Content Details Report"
description: "Review collections with sensitive criteria matches on a selected instance in Access Information Center, including criteria name, type, path, count, and matches."
sidebar_position: 10
---

# Sensitive Content Details Report

The Sensitive Content Details report at the instance level provides details of collections where
criteria matches were found on the selected instance. This report includes a table with criteria
matches visible to Access Information Center users with either Security Team Member or Administrator
roles. The Matches table requires the storage of discovered sensitive data within the Enterprise
Auditor database or it will be blank.

![Sensitive Content Details report at the instance level](/images/accessinformationcenter/11.6/resourceaudit/mongodb/instance/instancesensitivecontentdetails.webp)

This report is comprised of the following columns:

- Criteria Name – Type of potentially sensitive criteria matches found
- Criteria Type – Pattern for pattern based matches (System Criteria), and subject type based on
  Subject Profile matches (for example, Customer, Employee, and so on)
- Path – Location of the collection where the criteria matches were found
- Sub File – Column name of where the sensitive data resides
- Count – Number of collections with criteria matches
- Attributes – Comma separated list of Attributes found for the identity

There is one table at the bottom displaying Matches on the files where the selected criterion value
were found:

- Prefix – Not populated
- Match – Lists any sensitive data matches found for the highlighted criteria in the top grid of the
  report
- Suffix – Not populated
- Sub File – Column name of where the sensitive data resides
