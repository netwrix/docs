---
title: "Sensitive Content Summary Report"
description: "See how the Access Information Center Sensitive Content Summary report counts PostgreSQL databases with criteria matches, and review the Details table for each."
sidebar_position: 20
---

# Sensitive Content Summary Report

The Sensitive Content Summary report at the **PostgreSQL** node provides a count of databases that
contain criteria matches in the targeted environment. This report includes a Details table.

![Sensitive Content Summary report at the PostgreSQL node](/images/accessinformationcenter/11.6/resourceaudit/postgresql/sensitivecontentsummary.webp)

This report is comprised of the following columns:

- Server Name – PostgreSQL host name or cluster name
- Criteria Name – Type of potentially sensitive criteria matches found
- Criteria Type – Pattern for pattern based matches (System Criteria), and subject type based on
  Subject Profile matches (for example, Customer, Employee, and so on)
- Count – Number of tables with criteria matches

There is one table at the bottom displaying Details for tables that contain the selected criterion matches:

- Source — For System Criteria this shows the criteria name (for example, Credit Cards). For Subject
  Profiles criteria it shows the individual identities (for example, Jon Doe).
- Path – Location of the table that contains criteria matches
- Sub File – Column name of where the sensitive data resides
- Count – Number of criteria matches found within each table
- Attributes – Comma separated list of Attributes found for the identity
