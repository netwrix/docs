---
title: "AD_LargestGroups Job"
description: "Use the Access Analyzer AD_LargestGroups Job to find groups with large effective member counts and review them in the Largest Groups report."
sidebar_position: 70
---

# AD_LargestGroups Job

The AD_LargestGroups Job identifies groups with large effective member counts. These types of groups
can create administrative overhead, making it hard to see who has access to resources or how much
access these groups grant.

## Analysis Task for the AD_LargestGroups Job

Navigate to the **Active Directory** > **1.Groups** > **AD_LargestGroups** > **Configure** node and
select **Analysis** to view the analysis tasks.

:::warning
Don't modify or deselect the selected analysis task. The analysis task is
preconfigured for this job.
:::


![Analysis Task for the AD_LargestGroups Job](/images/accessanalyzer/12.0/solutions/activedirectory/groups/largestgroupsanalysis.webp)

The default analysis tasks are:

- Group Details – Creates the SA_AD_LargestGroups_Details table accessible under the job’s Results
  node

In addition to the tables and views created by the analysis task, the AD_LargestGroups Job produces
the following pre-configured report:

| Report         | Description                                                               | Default Tags | Report Elements                                                                                                                            |
| -------------- | ------------------------------------------------------------------------- | ------------ | ------------------------------------------------------------------------------------------------------------------------------------------ |
| Largest Groups | This report identifies the largest groups within the audited environment. | None         | This report is comprised of two elements: <ul><li>Bar Chart – Displays largest groups</li><li>Table – Provides details on groups</li></ul> |
