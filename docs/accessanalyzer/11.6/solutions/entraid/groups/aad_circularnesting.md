---
title: "AAD_CircularNesting Job"
description: "Use the Access Analyzer AAD_CircularNesting Job to find circularly nested groups in Microsoft Entra ID, with details and domain summary tables."
sidebar_position: 10
---

# AAD_CircularNesting Job

The AAD_CircularNesting Job identifies circularly nested groups within Microsoft Entra ID. Circular
nesting can complicate determining effective access to resources.

## Analysis Tasks for the AAD_CircularNesting Job

Navigate to the **Jobs** > **Entra ID** > **1.Groups** > **AAD_CircularNesting** > **Configure**
node and select **Analysis** to view the analysis tasks.

:::warning
Don't modify or deselect the selected analysis tasks. The analysis tasks are
preconfigured for this job.
:::


![Analysis tasks for AAD_CircularNesting Job](/images/accessanalyzer/11.6/solutions/entraid/groups/circularnestinganalysis.webp)

The default analysis tasks are:

- Provide detail on instances of circular nesting – Creates the SA_AAD_CircularNesting_Details table
  accessible under the job’s Results node
- Summarize circular nesting by domain – Creates the SA_AAD_Circularnesting_DomainSummary table
  accessible under the job’s Results node

In addition to the tables created by the analysis tasks, the AAD_CircularNesting Job produces the
following pre-configured report.

| Report           | Description                                                                   | Default Tags | Report Elements                                                                                                                                                                                                                  |
| ---------------- | ----------------------------------------------------------------------------- | ------------ | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Circular Nesting | This report identifies instances of circular nesting within your environment. | None         | This report is comprised of three elements: <ul><li>Bar Chart– Displays circular nesting by domain</li><li>Table – Provides details on circular nesting</li><li>Table – Provides details on circular nesting by domain</li></ul> |
