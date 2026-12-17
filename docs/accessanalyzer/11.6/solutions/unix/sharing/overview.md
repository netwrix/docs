---
title: "3.Sharing Job Group"
description: "Use the 3.Sharing job group in Access Analyzer to find potentially insecure NFS and Samba share configurations on Unix and Linux hosts, ranked by risk level."
sidebar_position: 40
---

# 3.Sharing Job Group

The 3.Sharing job group highlights potentially insecure share configurations on Unix hosts.

![3.Sharing Job Group in the Jobs Tree](/images/accessanalyzer/11.6/solutions/unix/sharing/jobstree.webp)

The jobs in the 3.Sharing job group are:

- [0.Collection Job Group](/docs/accessanalyzer/11.6/solutions/unix/sharing/collection/overview.md) -
  Collects NFS and Samba configuration information which will be further analyzed to identify and
  categorize risk within audited Unix and Linux environments
- [UX_NFS Job](/docs/accessanalyzer/11.6/solutions/unix/sharing/ux_nfs.md)
  – This job identifies potentially insecure NFS share options which are categorized by their risk
  level. Separate lists of options are checked based on target operating system.
- [UX_Samba Job](/docs/accessanalyzer/11.6/solutions/unix/sharing/ux_samba.md)
  – This job identifies potentially insecure Samba share configurations which are categorized by
  their risk level
