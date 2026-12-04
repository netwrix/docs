---
title: "AAD_DirectMembership Job"
description: "Use the Access Analyzer AAD_DirectMembership Job to find Microsoft Entra ID users with no group membership and review them for cleanup."
sidebar_position: 10
---

# AAD_DirectMembership Job

The AAD_DirectMembership Job identifies Microsoft Entra ID users who don't have any group
membership. This condition may indicate unnecessary user accounts that are suitable candidates for
review and cleanup.

## Analysis Tasks for the AAD_DirectMembership Job

Navigate to the **Jobs** > **Entra ID** > **2.Users** > **AAD_DirectMembership** > **Configure**
node and select **Analysis** to view the analysis tasks.

:::warning
Don't modify or deselect the selected analysis tasks. The analysis tasks are
preconfigured for this job.
:::


![Analysis Tasks for the AAD_DirectMembership Job](/images/accessanalyzer/12.0/solutions/entraid/users/directmembershipanalysis.webp)

The default analysis tasks are:

- Get user direct membership details – Creates the AAD_DirectMembership_Details table accessible
  under the job’s Results node
- Summarize user direct membership details by domain – Creates the
  AAD_DirectoryMembership_DomainSummary table accessible under the job’s Results node

In addition to the tables created by the analysis tasks, the AAD_DirectMembership Job produces the
following pre-configured report.

| Report              | Description                                            | Default Tags | Report Elements                                                                                                                                                                                                                                                                            |
| ------------------- | ------------------------------------------------------ | ------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| No Group Membership | This report identifies users with no group membership. | None         | This report is comprised of three elements: <ul><li>Bar Chart – Displays top domains by users with no group membership</li><li>Table – Provides details on all users with no group membership</li><li>Tables – Provides details on top domains by users with no group membership</li></ul> |
