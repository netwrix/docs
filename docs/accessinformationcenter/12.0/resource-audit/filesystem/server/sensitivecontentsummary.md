---
title: "Sensitive Content Summary Report"
description: "See how many files on a server contain sensitive criteria matches in Access Information Center, broken down by share, with a Details table of file paths."
sidebar_position: 60
---

# Sensitive Content Summary Report

The Sensitive Content Summary report at the server level provides a count of files where criteria
matches were found on the selected resource. This report includes a Details table.

![Sensitive Content Summary report at the server level](/images/accessinformationcenter/12.0/resourceaudit/filesystem/server/serversensitivecontentsummary.webp)

This report is comprised of the following columns:

- Share Name – Name of the share
- Criteria Name – Type of potentially sensitive criteria matches found
- Criteria Type – Pattern for pattern based matches (System Criteria), and subject type based on
  Subject Profile matches (for example, Customer, Employee, and so on)
- Count – Number of files with criteria matches

The Details table at the bottom shows the files where the selected criterion matches were found:

- Source — For System Criteria this shows the criteria name (for example, Credit Cards). For Subject
  Profiles criteria it shows the individual identities (for example, Jon Doe).
- Path – Location of the file where the criteria matches were found
- Sub File – File name if the sensitive data files reside in a PST file or a ZIP file
- Count – Number of criteria matches found within each file
- Attributes – Comma separated list of Attributes found for the identity
