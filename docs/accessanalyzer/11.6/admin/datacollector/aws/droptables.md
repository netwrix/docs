---
title: "Drop AWS Tables"
description: "Configure an Enterprise Auditor job that uses the AWS Data Collector to remove AWS DC data and tables from the database when troubleshooting."
sidebar_position: 80
---

# Drop AWS Tables

Sometimes when troubleshooting an AWS issue, it becomes necessary to clear the AWS DC data and
tables from the Enterprise Auditor database. To configure a job to remove tables:

**Step 1 –** Create a new job.

**Step 2 –** Configure the target host as **Local host**.

**Step 3 –** Assign a query using the **AWS** Data Collector.

![Drop AWS DC Tables option on Amazon Web Services Data Collector Wizard Category page](/images/accessanalyzer/11.6/admin/datacollector/aws/droptables.webp)

**Step 4 –** In the Amazon Web Services Data Collector Wizard on the Category page, select the
**Drop AWS DC Tables** category task. Click **Next**.

**Step 5 –** Click **Next** and then click **Finish** to close the Amazon Web Services Data
Collector Wizard. Click **OK** to close the Query Properties window.

:::warning
When you run the job, Enterprise Auditor removes all of the AWS DC data and tables
from the database.
:::


The job is now configured and ready to run.

:::note
An AWS connection profile isn't required for the Drop AWS DC Tables task.

:::
