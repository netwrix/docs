---
title: "FileSystemOverview Job"
description: "Learn how the Access Analyzer FileSystemOverview job gives an overview of all targeted file servers, which jobs it depends on, and what its report contains."
sidebar_position: 130
---

# FileSystemOverview Job

The FileSystemOverview job provides insight into all targeted file servers. It is dependent on data
collected by the
[File System Access Auditing](/docs/accessanalyzer/11.6/solutions/filesystem/collection/overview.md#file-system-access-auditing)
components and the components of the
[0.Collection Job Group](/docs/accessanalyzer/11.6/solutions/filesystem/collection/overview.md).
It also depends on running the sub-job groups within the solution. If you run only select sub-job
groups, the overview report has blank sections.

![FileSystemOverview Job in the Jobs Tree](/images/accessanalyzer/11.6/solutions/filesystem/filesystemoverviewjobstree.webp)

The FileSystemOverview job is designed to provide an overview of all relevant information from
targeted file servers.

### Analysis Tasks for the FileSystemOverview Job

View the analysis tasks by navigating to the **FileSystem** > **FileSystemOverview** > **Configure**
node and select **Analysis**.

:::warning
Don't modify or deselect the selected analysis task. The analysis task is
preconfigured for this job.
:::


![Analysis Tasks for the FileSystemOverview Job](/images/accessanalyzer/11.6/solutions/filesystem/filesystemoverviewanalysis.webp)

The following analysis task is selected by default:

- Create Report Views – Creates an interim processing table in the database for use by downstream
  analysis and report generation

In addition to the tables and views created by the analysis task, the FileSystemOverview job
produces the following pre-configured report:

| Report               | Description                                                    | Default Tags | Report Elements                                                                                                 |
| -------------------- | -------------------------------------------------------------- | ------------ | --------------------------------------------------------------------------------------------------------------- |
| File System Overview | This report provides an overview of all targeted file servers. | None         | This report is comprised of one element: <ul><li>Table – Provides summary of the targeted file system</li></ul> |
