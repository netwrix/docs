---
title: "2.Content Job Group"
description: "Use the Access Analyzer 2.Content Job Group to analyze Box content, find users with the most content, and identify stale files and folders to remove or archive."
sidebar_position: 40
---

# 2.Content Job Group

The 2.Content Job Group analyzes and summarizes the content of the targeted Box environment,
highlighting users with the most content as well as what type of content exists. This information
can also be used to identify stale content that can be removed or archived to reduce risk.

![2.Content Job Group in the Jobs Tree](/images/accessanalyzer/11.6/solutions/box/content/jobstree.webp)

The 2.Content Job Group is comprised of:

- [Box_FileMetrics Job](/docs/accessanalyzer/11.6/solutions/box/content/box_filemetrics.md)
  – Offers insight into content sizing, staleness, and ownership of files in the Box environment.
  The staleness threshold can be customized within the **File Metrics Details** analysis.
- [Box_FolderMetrics Job](/docs/accessanalyzer/11.6/solutions/box/content/box_foldermetrics.md)
  – Offers insight into content sizing, staleness, and ownership of folders in the Box environment.
  The staleness threshold can be customized within the **Folder Metrics Details** analysis. Largest
  and smallest folder size thresholds can be configured in a similar way in their respective
  analysis tasks.
