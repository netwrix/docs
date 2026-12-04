---
title: "AAD_LargestGroups Job"
description: "Use the Access Analyzer AAD_LargestGroups Job to find groups with large effective member counts and review the Largest Groups report."
sidebar_position: 50
---

# AAD_LargestGroups Job

The AAD_LargestGroups Job identifies groups with large effective member counts. These groups can
make it difficult to determine who has access to resources through them, or how much access they
grant.

## Analysis Tasks for the AAD_LargestGroups Job

Navigate to the **Jobs** > **Entra ID** > **1.Groups** > **AAD_LargestGroups** > **Configure** node
and select **Analysis** to view the analysis tasks.

:::warning
Don't modify or deselect the selected analysis tasks. The analysis tasks are
preconfigured for this job.
:::


![Analysis tasks for AAD_LargestGroups Job](/images/accessanalyzer/11.6/solutions/entraid/groups/largestgroupsanalysis.webp)

The default analysis tasks are:

- Calculate large group details – Creates the AAD_LargestGroups_Details table accessible under the
  job’s Results node

In addition to the tables created by the analysis tasks, the AAD_LargestGroups Job produces the
following pre-configured report.

| Report         | Description                                                              | Default Tags | Report Elements                                                                                                                        |
| -------------- | ------------------------------------------------------------------------ | ------------ | -------------------------------------------------------------------------------------------------------------------------------------- |
| Largest Groups | This report identifies the largest groups within the audited environment. | None         | This report is comprised of two elements: <ul><li>Bar Chart – Displays largest groups</li><li>Table – Provides group details</li></ul> |
