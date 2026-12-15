---
title: "9.Sites Job Group"
description: "Use the Access Analyzer 9.Sites Job Group to report on Active Directory permissions on site objects and find users able to perform a DCShadow attack."
sidebar_position: 110
---

# 9.Sites Job Group

The 9.Sites Job Group reports on all Active Directory permissions applied to site objects within the
targeted domains.

![9.Sites Job Group in the Jobs Tree](/images/accessanalyzer/12.0/solutions/activedirectorypermissionsanalyzer/sites/jobstree.webp)

The jobs in the 9.Sites Job Group are:

- [AD_DCShadowPermissions Job](/docs/accessanalyzer/12.0/solutions/activedirectorypermissionsanalyzer/sites/ad_dcshadowpermissions.md) – Highlights all Active Directory users
  that are capable of potentially performing a DCShadow attack within the targeted domains
- [AD_SitePermissions Job](/docs/accessanalyzer/12.0/solutions/activedirectorypermissionsanalyzer/sites/ad_sitepermissions.md) – Reports on all Active Directory permissions
  applied to site objects within the targeted domains
