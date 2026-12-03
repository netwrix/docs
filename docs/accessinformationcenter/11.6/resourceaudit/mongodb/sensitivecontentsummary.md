---
title: "Sensitive Content Summary Report"
description: "Use the Sensitive Content Summary report in Access Information Center to see the count of MongoDB collections with criteria matches and review Details by path."
sidebar_position: 20
---

# Sensitive Content Summary Report

The Sensitive Content Summary report at the **MongoDB** node provides a count of collections where
criteria matches were found in the targeted environment. This report includes a Details table.

![Sensitive Content Summary report at the MongoDB node](/images/accessinformationcenter/11.6/resourceaudit/mongodb/sensitivecontentsummary.webp)

This report is comprised of the following columns:

- Server Name – MongoDB host name or cluster name
- Criteria Name – Type of potentially sensitive criteria matches found
- Criteria Type – Pattern for pattern based matches (System Criteria), and subject type based on
  Subject Profile matches (for example, Customer, Employee, and so on)
- Count – Number of collections with criteria matches

There is one table at the bottom displaying Details on the collections where the selected criterion
matches were found:

- Source — For System Criteria this shows the criteria name (for example, Credit Cards). For Subject
  Profiles criteria it shows the individual identities (for example, Jon Doe).
- Path – Location of the collection where the criteria matches were found
- Sub File – Column name of where the sensitive data resides
- Count – Number of criteria matches found within each collection
- Attributes – Comma separated list of Attributes found for the identity
