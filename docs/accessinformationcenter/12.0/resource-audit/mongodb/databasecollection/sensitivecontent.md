---
title: "Sensitive Content Report"
description: "See paths and hit counts per collection where sensitive criteria matches were found on a selected resource in the Access Information Center."
sidebar_position: 20
---

# Sensitive Content Report

The Sensitive Content report at the database and collections level provides a list of paths and a
hit count per collection where criteria matches were found on the selected resource. This report
includes a table with criteria matches visible to Access Information Center users with either
Security Team Member or Administrator roles. The Matches table requires the Access Analyzer
database to store discovered sensitive data or it will be blank.

![Sensitive Content report at the database and collections level](/images/accessinformationcenter/12.0/resourceaudit/mongodb/databasecollection/databasesensitivecontent.webp)

This report contains the following columns:

- Criteria Name – Type of potentially sensitive criteria matches found
- Criteria Type – Pattern for pattern based matches (System Criteria), and subject type based on
  Subject Profile matches (for example, Customer, Employee, and so on)
- Path – Location of the collection where the criteria matches were found
- Sub File – Column name of where the sensitive data resides
- Count – Number of criteria matches found within each collection
- Attributes – Comma separated list of Attributes found for the identity

There is one table at the bottom displaying Matches on the collections where the selected criterion
value were found:

- Prefix – Not populated
- Match – Lists any sensitive data matches found for the highlighted criteria in the top grid of the
  report
- Suffix – Not populated
- Sub File – Column name of where the sensitive data resides
