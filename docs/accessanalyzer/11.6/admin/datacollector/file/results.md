---
title: "File: Results"
description: "Choose which file or folder properties the Access Analyzer File search job returns as result columns, and limit permissions to users or groups."
sidebar_position: 30
---

# File: Results

The Results page provides a list of available properties for the job to search for and return. The
properties selected display as table columns in the results of the query. It is a wizard page for
all of the categories.

![File Search Wizard Results page](/images/accessanalyzer/11.6/admin/datacollector/file/results.webp)

Select properties individually or in groups with the **Select All** or **Clear All**
buttons. The properties available vary based on the category selected.

:::note
When the **Calculate Group Size (Files Only)** category is selected, the properties and
options on the Results page are grayed out.
:::


- Disable properties that require opening file – Disables properties that require opening files that
  trigger the last accessed date timestamp

    - This option is available for the **File or Folder Properties** category

- Only return permissions for the following users – Defines users for the query. Enter the desired
  users in the textbox.

    - This option is available for the **File or Folder Permissions** category

- Only return permissions for the following groups – Defines groups for the query. Enter the
  desired users in the textbox.

    - This option is available for the **File or Folder Permissions** category

- Size Units – Identifies the unit for displaying values. The options are:
  **Bytes**, **Kb**, **Mb**, or **Gb**.
