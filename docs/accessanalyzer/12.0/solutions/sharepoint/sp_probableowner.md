---
title: "5.Probable Owner > SP_ProbableOwner Job"
description: "Use the Access Analyzer SP_ProbableOwner Job to identify probable owners of SharePoint Site Collections and Sites for entitlement reviews."
sidebar_position: 70
---

# 5.Probable Owner > SP_ProbableOwner Job

The SP_ProbableOwner Job identifies probable owners for Site Collections and
Sites, which you can use for entitlement reviews. Probable Owner calculation is based on file
ownership, management structure, and file activity. The goal of this report is to help you identify
who most likely owns the SharePoint resource or at least someone who can tell you who does.

![5.Probable Owner > SP_ProbableOwner Job in the Jobs Tree](/images/accessanalyzer/12.0/solutions/sharepoint/probableownerjobstree.webp)

The SP_ProbableOwner Job is located in the 5.Probable Owner Job Group.

## Analysis Tasks for the SP_ProbableOwner Job

Navigate to the **Jobs** > **SharePoint** > **5.Probable Owner** >
**SP_ProbableOwner** >**Configure** node and select **Analysis** to view the analysis tasks.

:::warning
Don't modify or deselect the selected analysis task. The analysis task is
preconfigured for this job.
:::


![Analysis Tasks for the SP_ProbableOwner Job](/images/accessanalyzer/12.0/solutions/sharepoint/probableowneranalysis.webp)

The default analysis tasks are:

- Identify Probable Owners – Creates the SA_SP_SiteProbablyOwners_Details table accessible under the
  job’s Results node

In addition to the table created by the analysis task which displays probable ownership, the
SP_ProbableOwner Job produces the following pre-configured report:

| Report                        | Description                                                                                         | Default Tags | Report Elements                                                                                        |
| ----------------------------- | --------------------------------------------------------------------------------------------------- | ------------ | ------------------------------------------------------------------------------------------------------ |
| SharePoint Probable Ownership | This report identifies probable owners based on management structure, file ownership, and activity. | None         | This report is comprised of one element: <ul><li>Table – Provides details on probable owners</li></ul> |
