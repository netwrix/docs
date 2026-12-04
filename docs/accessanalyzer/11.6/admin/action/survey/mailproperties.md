---
title: "Survey: Mail – Properties"
description: "Specify email recipients in the Access Analyzer Survey Action Module Wizard: choose the recipient column and type, add CC addresses, and combine messages."
sidebar_position: 60
---

# Survey: Mail – Properties

Use this page to specify the email recipients.

![Survey Action Module Wizard Mail – Properties page](/images/accessanalyzer/11.6/admin/action/survey/mailproperties.webp)

Use the following fields to specify the recipient information:

- Recipient column – Specify the data table columns containing intended recipient information

    - For example, a column containing email addresses. The dropdown menu displays a list of
      possible column types.

- Recipient type – Specify the data type of the Recipient column. The dropdown menu displays a list
  of recipient types, for example **SMTP email address**.
- Carbon copy (CC) – (Optional) Specify one or more additional email addresses to receive a
  carbon-copy of the SendMail message, for example an address not included in the source table.
  Separate multiple address with a semi-colon and a space.
- Combine multiple messages to a recipient into one message when all recipients are the same –
  Select this option to send only one message to each recipient as a result of this action (even
  recipients who appear more than once in the job results)
