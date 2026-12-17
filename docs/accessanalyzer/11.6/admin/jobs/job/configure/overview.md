---
title: "Configure Node"
description: "Use the Configure node in Access Analyzer to manage a job's Hosts, Queries, Analysis, Actions, and Reports, and to run the job or view its log."
sidebar_position: 30
---

# Configure Node

You create changes to configurations for the job’s assigned Host Lists, Queries, Analyses, Actions,
and Reports through the **[Job]** > **Configure** node or through the Configure shortcut on the
job’s Description page.

|                                                                                                                            |                                                                                                                                                           |
| -------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------- |
| ![Configure Node](/images/accessanalyzer/11.6/admin/jobs/job/configure/configurenode.webp) | ![Configure link on job description page](/images/accessanalyzer/11.6/admin/jobs/job/configure/configurelinkjobpage.webp) |
| Configure Node                                                                                                             | Configure link on job description page                                                                                                                    |

The sub-nodes under the **[Job]** > **Configure** node are:

- [Hosts Node](/docs/accessanalyzer/11.6/admin/jobs/job/configure/hosts.md)
  – Assign a host list at the job level or manually add hosts for the job to target
- [Queries Node](/docs/accessanalyzer/11.6/admin/jobs/job/configure/queries.md)
  – Select and configure a Enterprise Auditor data collector to scan targeted hosts
- [Analysis Node](/docs/accessanalyzer/11.6/admin/jobs/job/configure/analysis/analysis.md)
  – Create and configure Analysis and Notification tasks for collected data
- [Actions Node](/docs/accessanalyzer/11.6/admin/jobs/job/configure/actions.md)
  – Create and configure Action tasks for taking action on collected and analyzed data
- [Reports Node](/docs/accessanalyzer/11.6/admin/jobs/job/configure/reports.md)
  – Create and configure Reports to generate during job execution

## Configure Page

The job's Configure Page provides an overview with shortcuts for options you configure in the
job's Configure Node.

![Configure page](/images/accessanalyzer/11.6/admin/jobs/job/configure/configurepage.webp)

The options on the Configure Page are:

- Hosts - Navigates to the job's Hosts node
- Queries - Navigates to the job's Queries node
- Analysis - Navigates to the Analysis node
- Actions - Navigates to the Actions node
- Reports - Navigates to the Reports node
- Run Now - Executes the job
- Open Folder - Opens the job folder location with supporting files in the Windows Explorer
- View Log - Opens the job’s log

The options in the Configure section are:

- Tasks - If applicable, displays a list of the job's Queries, Analysis Tasks, and Action Modules

    - Click **Properties** to view the task's properties
    - Click **Output Table** to view the Results for the task under the
      [Results Node](/docs/accessanalyzer/11.6/admin/jobs/job/results.md)

- Hosts - Lists the assigned hosts for the job
- Reports - If applicable, displays a list of the job's Reports

    - Click the reports name to access a report under the job's
      [Results Node](/docs/accessanalyzer/11.6/admin/jobs/job/results.md)
    - Click **Configure** to edit the report parameters in the
      [Report Configuration Wizard](/docs/accessanalyzer/11.6/admin/report/wizard/overview.md)
