---
title: "SP_ExternalUsers Job"
description: "Learn how the Access Analyzer SP_ExternalUsers Job identifies external user activity on monitored SharePoint servers, with its analysis tasks and reports."
sidebar_position: 10
---

# SP_ExternalUsers Job

The SP_ExternalUsers Job identifies activity of external users on all monitored SharePoint
servers.

## Analysis Tasks for the SP_ExternalUsers Job

Navigate to the **Jobs** > **SharePoint** > **8.M365** > **SP_ExternalUsers** > **Configure** node and
select **Analysis** to view the analysis tasks.

:::warning
Don't modify or deselect the selected analysis tasks. The analysis tasks are
preconfigured for this job.
:::


![Analysis Tasks for the SP_ExternalUsers Job](/images/accessanalyzer/12.0/solutions/sharepoint/m365/externalusersanalysis.webp)

The default analysis task is:

- Analyze External User Activity – Creates the
  SA_SPAC_SharePointOnlineMostActiveExternalUsersSummary table accessible under the job's Results
  node
- Summarize External User Activity – Creates the SP_ExternalUsersDetails table accessible under the
  job's Results node

In addition to the tables created by the analysis tasks, the SP_ExternalUsers Job produces the
following preconfigured report:

| Report                 | Description                                                                                   | Default Tags | Report Elements                                                                                                                                                                                                                              |
| ---------------------- | --------------------------------------------------------------------------------------------- | ------------ | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| External User Activity | This report analyzes activity performed by external users in scanned SharePoint environments. | None         | This report is comprised of three elements: <ul><li>Bar Chart – Provides information on top users by operation count</li><li>Table – Provides summary on external users</li><li>Table – Provides details on external user activity</li></ul> |
| External User Summary  | This report analyzes activity performed by external users in scanned SharePoint environments. | None         | This report is comprised of three elements: <ul><li>Bar Chart – Provides information on top users by operation count</li><li>Table – Provides summary on external users</li><li>Table – Provides details on external user activity</li></ul> |
