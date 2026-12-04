---
title: "Forensics Job Group"
description: "Use the Access Analyzer Forensics job group to report on deletion and permission change activity events from targeted file servers."
sidebar_position: 10
---

# Forensics Job Group

The Forensics job group is designed to report on forensic related activity event information from
targeted file servers.

![Forensics Job Group in the Jobs Tree](/images/accessanalyzer/11.6/solutions/filesystem/activity/forensics/jobstree.webp)

The Forensics job group is comprised of:

- [FS_Deletions Job](/docs/accessanalyzer/11.6/solutions/filesystem/activity/forensics/fs_deletions.md)
  – Designed to report on deletion activity event information from targeted file servers

    - Includes a Notification analysis task option
    - Requires **Access Auditing** component data collection

- [FS_PermissionChanges Job](/docs/accessanalyzer/11.6/solutions/filesystem/activity/forensics/fs_permissionchanges.md)
  – Designed to report on permission change activity event information from targeted file servers

    - Includes a Notification analysis task option
    - Requires **Access Auditing** component data collection
