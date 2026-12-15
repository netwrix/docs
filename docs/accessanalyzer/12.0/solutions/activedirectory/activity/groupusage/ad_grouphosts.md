---
title: "AD_GroupHosts Job"
description: "Learn how the Access Analyzer AD_GroupHosts job identifies where groups may provide access, and review its analysis tasks and the Group Host Usage report."
sidebar_position: 20
---

# AD_GroupHosts Job

The AD_GroupHosts Job attempts to identify where groups may be used to provide access.

## Analysis Tasks for the AD_GroupHosts Job

Navigate to the **Jobs** > **Active Directory** > **6.Activity** > **GroupUsage** >
**AD_GroupHosts** > **Configure** node and select **Analysis** to view the analysis tasks.

:::warning
Don't modify or deselect the selected analysis tasks. The analysis tasks are
preconfigured for this job.
:::


![Analysis Tasks for the AD_GroupHosts Job](/images/accessanalyzer/12.0/solutions/activedirectory/activity/groupusage/grouphostsanalysis.webp)

The default analysis tasks are:

- Group Authentication Details – Creates the SA_AD_GroupHosts_Details table accessible under the
  job’s Results node
- Summarize Authentication Events by Group – Creates the SA_AD_GroupHosts_GroupSummary table
  accessible under the job’s Results node
- Summarize Authentication Events by Host – Creates the SA_AD_GroupHosts_HostSummary table
  accessible under the job’s Results node

In addition to the tables created by the analysis tasks, the AD_GroupHosts Job produces the
following pre-configured reports:

| Report           | Description                                                         | Default Tags                                               | Report Elements                                                                                                                                                                                                    |
| ---------------- | ------------------------------------------------------------------- | ---------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| Group Host Usage | Understand what groups are using what hosts in the environment. | CCPA GDPR SOX HIPPA PCI-DSS GLBA ITAR FERPA FISMA ISO27001 | This report is comprised of three elements: <ul><li>Table – Displays security groups by target hosts</li><li>Table – Displays hosts by associated groups</li><li>Table – Displays authentication details</li></ul> |
