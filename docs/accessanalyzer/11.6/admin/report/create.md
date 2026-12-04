---
title: "Creating a Report"
description: "Learn how to create a custom report in a job's Reports node or copy an existing report, then configure it with the wizard and generate it in Enterprise Auditor."
sidebar_position: 10
---

# Creating a Report

Creating and customizing reports lets you design outputs uniquely crafted to your requirements.
Reports can vary by section order, sourced data, file format, and other elements within the reports
configuration.

You can add additional reports by the following methods:

- [Create a Custom Report](#create-a-custom-report)
- [Copy an Existing Report](#copy-an-existing-report)

:::note
Consider whether to add a report to an existing job or create a new
job to generate the report. Contact [Netwrix Support](https://www.netwrix.com/support.html)
for additional information on report outputs.
:::


## Create a Custom Report

You can create a new custom report for an existing job from the job’s Reports node. Follow the steps
to create a new report.

**Step 1 –** Navigate to **Jobs** > **[Job]** > **Configure** and select the **Reports** node.

![Create report option](/images/accessanalyzer/11.6/admin/report/create.webp)

**Step 2 –** On the Reports page, click Create.

**Step 3 –** The Report Configuration wizard launches automatically. Use the wizard to configure
the new report as required, see the
[Report Configuration Wizard](/docs/accessanalyzer/11.6/admin/report/wizard/overview.md)
topic for instructions. Click **Finish** on the final page of the wizard to create the report.

Enterprise Auditor adds the new report to the Reports table.

![Generate report](/images/accessanalyzer/11.6/admin/report/generate.webp)

**Step 4 –** Click the vertical ellipsis menu next to the report and select Generate.

Enterprise Auditor generates the report. To access the new report, see the
[Viewing Generated Reports](/docs/accessanalyzer/11.6/admin/report/view.md)
topic.

## Copy an Existing Report

You can create a new report by copying an existing report and pasting it in a job’s Reports node.
You can then optionally customize the report as required. To create a copy of an
existing report:

![Copy Report](/images/accessanalyzer/11.6/admin/report/copy.webp)

**Step 1 –** Navigate to the Reports node where the report you want to copy is located. Click the
vertical ellipsis menu next to the report and select Copy.

![Paste Report](/images/accessanalyzer/11.6/admin/report/paste.webp)

**Step 2 –** Navigate to the Reports node in the destination you want for the new report. Click the
vertical ellipsis menu in the header row of the Reports table and select Paste.

Enterprise Auditor adds the copy of the report to the Reports table. Copied reports maintain the
same configuration settings as the original report.

:::note
If the report copied to the job’s Reports node has the same name as an existing report,
the copied report adds a numerical value to the name sequentially. For example if the existing
report is named Exceptions Summary, then the new report is named `Exceptions Summary1`.
:::


**Step 3 –** (Optional) Click the **Configure** button next to the report. Use the Report
Configuration wizard to modify the reports settings. See the
[Report Configuration Wizard](/docs/accessanalyzer/11.6/admin/report/wizard/overview.md)
topic for instructions.

**Step 4 –** Click the vertical ellipsis menu next to the report and select Generate.

Enterprise Auditor generates the report. To access the new report, see the
[Viewing Generated Reports](/docs/accessanalyzer/11.6/admin/report/view.md)
topic.
