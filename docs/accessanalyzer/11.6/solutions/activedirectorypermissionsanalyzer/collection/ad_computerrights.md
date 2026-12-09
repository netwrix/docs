---
title: "AD_ComputerRights Job"
description: "Learn how the Access Analyzer AD_ComputerRights Job collects permissions applied to computers in Active Directory using the ADPermissions Data Collector."
sidebar_position: 10
---

# AD_ComputerRights Job

The AD_ComputerRights Job provides data collection to identify permissions applied to computers in
Active Directory.

## Query for the AD_ComputerRights Job

The AD_ComputerRights Job uses the ADPermissions Data Collector for the following query:

:::warning
Don't modify the query. The query is preconfigured for this job.
:::


![Query for the AD_ComputerRights Job](/images/accessanalyzer/11.6/solutions/activedirectorypermissionsanalyzer/collection/computerrightsquery.webp)

- Computer Access Permissions – Returns computer access permission

    - See the
      [ADPermissions Data Collector](/docs/accessanalyzer/11.6/admin/datacollector/adpermissions/overview.md)
      topic for additional information

## Analysis Tasks for the AD_ComputerRights Job

Navigate to the **Active Directory Permissions Analyzer** > **0.Collection** >
**AD_ComputerRights** > **Configure** node and select **Analysis** to view the analysis tasks.

:::warning
Don't modify or deselect the selected analysis tasks. The analysis tasks are
preconfigured for this job.
:::


![Analysis Task for the AD_ComputerRights Job](/images/accessanalyzer/11.6/solutions/activedirectorypermissionsanalyzer/collection/computerrightsanalysis.webp)

- Computer Rights View – Creates the SA_AD_ComputerRights_Details_PermissionsView visible under the
  job’s Results node
- AIC computer permissions import – Creates an interim processing table in the database for use by
  downstream analysis and report generation
