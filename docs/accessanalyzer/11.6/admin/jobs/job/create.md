---
title: "Create a New Job"
description: "Learn how to create a new job in Enterprise Auditor from the Jobs tree, and follow the naming guidelines for unique, descriptive job names."
sidebar_position: 50
---

# Create a New Job

To create a new job:

![Create Job from Jobs Tree context menu](/images/accessanalyzer/11.6/admin/jobs/job/createjob.webp)

**Step 1 –** Select the Jobs tree or the job group you want to add the new job to. Right-click and
select **Create Job**.

![New Job added to Jobs Tree](/images/accessanalyzer/11.6/admin/jobs/job/newjob.webp)

**Step 2 –** Provide a unique, descriptive name for the job. The default name is `NewJob`. Some
considerations for naming conventions:

:::warning
Don't end a job name with a space.
:::


- There can never be two jobs with the same name. Enterprise Auditor automatically appends a numeral
  to the end of a job name to avoid duplicates, for example `NewJob1`.
- Don't use special characters. See the Microsoft
  [Naming Conventions](https://learn.microsoft.com/en-us/windows/win32/fileio/naming-a-file#naming-conventions)
  article for limitations.
- Enterprise Auditor runs jobs in a group alphanumerically
- When possible, keep names short to avoid report path errors caused by Microsoft’s maximum path
  length. See the Microsoft article referenced earlier in this topic.

You can now configure the new job. See the
[Data Collectors](/docs/accessanalyzer/11.6/admin/datacollector/overview.md),
[Analysis Modules](/docs/accessanalyzer/11.6/admin/analysis/overview.md),
[Action Modules](/docs/accessanalyzer/11.6/admin/action/overview.md),
and [Reporting](/docs/accessanalyzer/11.6/admin/report/overview.md)
topics for additional information.
