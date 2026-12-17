---
title: "Viewing the Status of SendMail Actions"
description: "Check the status of an executed SendMail action in Access Analyzer by building a SQLViewCreation analysis that joins the source table to its ActionStatus table."
sidebar_position: 40
---

# Viewing the Status of SendMail Actions

To view the status of an executed SendMail action, complete the following steps:

![Analysis Properties page for SendMail View Status Analysis task](/images/accessanalyzer/12.0/admin/action/sendmail/viewstatusanalysisproperties.webp)

**Step 1 –** Create a new SQLViewCreation analysis and choose **Configure Analysis**. The View and
Table Creation Analysis Module wizard opens.

![Input Source wizard page](/images/accessanalyzer/12.0/admin/action/sendmail/viewstatusinputsource.webp)

**Step 2 –** On the Input Source page, choose the original source table for the SendMail action as
the first table and `tablename_ActionStatus` as the second table. For example, if the source table
is `MailEnabledPF`, then select `MailEnabledPF_ActionStatus` as the second table.

![Join Columns wizard page](/images/accessanalyzer/12.0/admin/action/sendmail/viewstatusjoincolumns.webp)

**Step 3 –** For **Table 1 join property**, specify the column recipient of the SendMail action. For
example, if sent to SMTP address, specify **SMTPaddress** as the column. For **Table 2 join
property**, select **srcRowKey**. Leave everything else at the default settings.

![Result Columns wizard page](/images/accessanalyzer/12.0/admin/action/sendmail/viewstatusresultcolumns.webp)

**Step 4 –** On the Results Columns page, select the columns to return from each table. Leave all
other settings at their default.

![Result Type wizard page](/images/accessanalyzer/12.0/admin/action/sendmail/viewstatusresulttype.webp)

**Step 5 –** On the Result Type page, leave it as a table and provide a descriptive name, for
example `SendMailStatus`.

![Results Sample wizard page](/images/accessanalyzer/12.0/admin/action/sendmail/viewstatusresultsample.webp)

**Step 6 –** Click through the rest of the options. On the Result Sample page, click **Show
Preview** to display the columns selected within the Columns page. Click **Summary** to navigate to
the Summary page and click **Finish** to exit the wizard.

This analysis now reports the status of the SendMail action.
