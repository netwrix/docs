---
title: "AWS_UnusedManagedPolicies Job"
description: "Find unused customer managed policies in the AWS Organization with Access Analyzer, and optionally include AWS managed policies."
sidebar_position: 50
---

# AWS_UnusedManagedPolicies Job

The AWS_UnusedManagedPolicies job provides details on customer managed policies that exist in the
AWS Organization. Optionally, include AWS managed policies by changing the parameter for the
analysis task.

## Parameter Configuration

Use the Configuration section on a Job's overview page to modify any customizable
parameters used by analysis tasks in the job. See the
[Parameter Configuration](/docs/accessanalyzer/12.0/admin/jobs/job/overview.md#parameter-configuration) topic for
instructions on how to edit parameters on a job overview page.

The AWS_UnusedManagedPolicies job has the following configurable parameter:

- True or False value to include policies managed by AWS

See the
[Customizable Analysis Tasks for the AWS_UnusedManagedPolicies Job](#customizable-analysis-tasks-for-the-aws_unusedmanagedpolicies-job)
topic for additional information.

## Analysis Tasks for the AWS_UnusedManagedPolicies Job

Navigate to the **AWS** > **5.Policies** > **AWS_UnusedManagedPolicies** > **Configure** node and
select **Analysis** to view the analysis tasks.

:::warning
Don't deselect the selected analysis tasks. The analysis tasks are preconfigured for
this job. Only modify the analysis tasks listed in the customizable analysis tasks section.
:::


![Analysis Tasks for the AWS_UnusedManagedPolicies Job](/images/accessanalyzer/12.0/solutions/aws/policies/unusedmanagedpoliciesanalysis.webp)

The following analysis tasks are selected by default:

- Unused Managed Policies – Policies not assigned to any group or user. Creates the
  AWS_UnusedPolicies_Details table accessible under the job’s Results node.

    - Optionally, include AWS managed policies by setting the parameter to True. See the
      [Customizable Analysis Tasks for the AWS_UnusedManagedPolicies Job](#customizable-analysis-tasks-for-the-aws_unusedmanagedpolicies-job)
      topic for additional information.

- Unused Managed Policy Summary – Summary by AWS Organization of unused managed policies. Creates
  the AWS_UnusedPolicies_Summary table accessible under the job’s Results node.

### Customizable Analysis Tasks for the AWS_UnusedManagedPolicies Job

The default values for parameters that can be customized are:

| Analysis Task           | Customizable Parameter Name | Default Value | Value Indicates                                         |
| ----------------------- | --------------------------- | ------------- | ------------------------------------------------------- |
| Unused Managed Policies | @IncludeAWSManaged          | False         | True or False value to include policies managed by AWS. |

See the
[Configure the Customizable Parameters in an Analysis Task](/docs/accessanalyzer/12.0/admin/jobs/job/configure/analysis/analysiscustomizableparameters.md)
topic for instructions on how to modify parameters.

## Report for the AWS_UnusedManagedPolicies Job

In addition to the tables and views created by the analysis task, the AWS_UnusedManagedPolicies job
produces the following preconfigured report:

| Report                  | Description                                                                 | Default Tags | Report Element                                                                                                                                                                                                                                             |
| ----------------------- | --------------------------------------------------------------------------- | ------------ | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Unused Managed Policies | This report identifies policies that aren't assigned to any group or user. | None         | This report is comprised of the following elements: <ul><li>Stacked Bar Chart – Displays unused managed policies by account</li><li>Table – Shows unused managed policies by account</li><li>Table – Provides details on unused managed policies</li></ul> |
