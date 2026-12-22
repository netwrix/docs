---
title: "Sensitive Content Summary Report"
description: "See a count of databases where criteria matches were found, plus Details on the tables where they were found, in Access Information Center."
sidebar_position: 20
---

# Sensitive Content Summary Report

The Sensitive Content Summary report at the **MySQL** node provides a count of databases where
criteria matches were found in the targeted environment. This report includes a Details table.

![Sensitive Content Summary report at the MySQL node](/images/accessinformationcenter/11.6/resourceaudit/mysql/sensitivecontentsummary.webp)

This report is comprised of the following columns:

- Server Name – MySQL host name or cluster name
- Criteria Name – Type of potentially sensitive criteria matches found
- Criteria Type – Pattern for pattern based matches (System Criteria), and subject type based on
  Subject Profile matches (for example, Customer, Employee, and so on)
- Count – Number of tables with criteria matches

There is one table at the bottom displaying Details on the tables where the selected criterion
matches were found:

- Source — For System Criteria this shows the criteria name (for example, Credit Cards). For Subject
  Profiles criteria it shows the individual identities (for example, Jon Doe).
- Path – Location of the table where the criteria matches were found
- Sub File – Column name of where the sensitive data resides
- Count – Number of criteria matches found within each table
- Attributes – Comma separated list of Attributes found for the identity
