---
title: "7.Containers Job Group"
description: "Use the Access Analyzer 7.Containers Job Group to report on Active Directory permissions applied to container objects, including AdminSDHolder."
sidebar_position: 90
---

# 7.Containers Job Group

The 7.Containers Job Group reports on all Active Directory permissions applied to container objects
within the targeted domains.

![7.Containers Job Group in the Jobs Tree](/images/accessanalyzer/12.0/solutions/activedirectorypermissionsanalyzer/containers/jobstree.webp)

The jobs in the 7.Containers Job Group are:

- [AD_AdminSDHolder Job](/docs/accessanalyzer/12.0/solutions/activedirectorypermissionsanalyzer/containers/ad_adminsdholder.md) – Reports on all non-default Active Directory
  permissions applied to the AdminSDHolder container within the targeted domains. The AdminSDHolder
  container can be used by an attacker to create persistence within the environment. See the
  Microsoft
  [AdminSDHolder, Protected Groups and SDPROP](https://technet.microsoft.com/en-us/library/2009.09.sdadminholder.aspx)
  article for additional information.
- [AD_ContainerPermissions Job](/docs/accessanalyzer/12.0/solutions/activedirectorypermissionsanalyzer/containers/ad_containerpermissions.md) – Reports on all Active Directory
  permissions applied to container objects within the targeted domains
