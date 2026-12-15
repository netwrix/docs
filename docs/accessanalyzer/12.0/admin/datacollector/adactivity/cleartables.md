---
title: "Clear ADActivity Tables"
description: "Learn how to clear the ADActivity standard reference tables in Access Analyzer by using the Remove Tables category in the Active Directory Activity DC Wizard."
sidebar_position: 80
---

# Clear ADActivity Tables

When troubleshooting an ADActivity issue, you sometimes need to clear the standard reference
tables. Follow these steps.

**Step 1 –** Create a new job and assign a query using the ADActivity Data Collector.

![Active Directory Activity DC wizard Category page](/images/accessanalyzer/12.0/admin/datacollector/adactivity/categoryremovetables.webp)

**Step 2 –** In the Active Directory Activity DC Wizard on the Category page, select the **Remove
Tables** category task.

![Active Directory Activity DC wizard Results page for Remove Tables category](/images/accessanalyzer/12.0/admin/datacollector/adactivity/resultsremovetables.webp)

**Step 3 –** Click **Next** to go to the Results page. Optionally, select the **Success** checkbox
to display a confirmation of successful removal in the results after the job runs.

**Step 4 –** Click **Next** and then Click **Finish** to close the Active Directory Activity DC
Wizard. Click **OK** to close the Query Properties window.

:::warning
When you run the job, it removes all ADActivity standard reference tables from
the database.

:::
