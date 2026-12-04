---
title: "Sensitive Content Summary Report"
description: "See how many files in each site collection match sensitive criteria in Access Information Center, with a Details table of file paths."
sidebar_position: 70
---

# Sensitive Content Summary Report

The Sensitive Content Summary report at the on-premise farm and online instance levels provides a
count of files where criteria matches were found on the site collection. This report includes a
Details table.

![Sensitive Content Summary report at the on-premise farm and online instance levels](/images/accessinformationcenter/12.0/resourceaudit/sharepoint/farminstance/instancesensitivecontentsummary.webp)

This report includes the following columns:

- Site Collection – Name of the site collection
- Criteria Name – Type of potentially sensitive criteria matches found
- Criteria Type – Pattern for pattern based matches (System Criteria), and subject type based on
  Subject Profile matches (for example, Customer, Employee, and so on)
- Count – Number of files with criteria matches

One table displays Details on the files where the selected criterion matches were found:

- Source — For System Criteria this shows the criteria name (for example, Credit Cards). For Subject
  Profiles criteria it shows the individual identities (for example, Jon Doe).
- Path – Location of the file where the criteria matches were found
- Sub File – File name if the sensitive data files reside in a PST file or a ZIP file
- Count – Number of criteria matches found within each file
- Attributes – Comma separated list of Attributes found for the identity
