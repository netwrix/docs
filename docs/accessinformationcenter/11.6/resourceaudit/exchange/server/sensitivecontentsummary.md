---
title: "Sensitive Content Summary Report"
description: "Use the Access Information Center Sensitive Content Summary report to see a count of files with criteria matches on the selected instance, plus a Details table."
sidebar_position: 20
---

# Sensitive Content Summary Report

The Sensitive Content Summary report at the server level provides a count of files where criteria
matches were found on the selected instance. This report includes a Details table.

![Sensitive Content Summary report at the server level](/images/accessinformationcenter/11.6/resourceaudit/exchange/server/serversensitivecontentsummary.webp)

This report is comprised of the following columns:

- Server Name – Name of the server
- Criteria Name – Type of potentially sensitive criteria matches found
- Criteria Type – Pattern for pattern based matches (System Criteria), and subject type based on
  Subject Profile matches (for example, Customer, Employee, and so on)
- Count – Number of files with criteria matches

There is one table at the bottom displaying Details on the files where the selected criterion
matches were found:

- Source — For System Criteria this shows the criteria name (for example, Credit Cards). For Subject
  Profiles criteria it shows the individual identities (for example, Jon Doe).
- Path – Location of the file where the criteria matches were found
- Sub File – File name if the sensitive data files reside in a PST file or a ZIP file
- Count – Number of files with criteria matches
- Attributes – Comma separated list of Attributes found for the identity
