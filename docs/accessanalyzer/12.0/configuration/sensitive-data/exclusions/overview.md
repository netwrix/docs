---
title: "False Positives Tab"
description: "Use the False Positives tab in Access Analyzer to add, edit, delete, import, and export exclusion filters that remove matches from Sensitive Data reports."
sidebar_position: 20
---

# False Positives Tab

Configure False Positive exclusion filters using the options on the False Positives tab. Filters
listed here remove the corresponding matches from Access Analyzer and Access Information Center
reports.

![False Positives tab](/images/accessanalyzer/12.0/admin/settings/sensitivedata/exclusions/falsepositivestab.webp)

The options under the False Positives Tab are:

- Add Filter – Opens the Add False Positive Exclusion Filter window to add False Positive Exclusion
  Filters. See the [Adding False Positive Exclusion Filters](/docs/accessanalyzer/12.0/configuration/sensitive-data/exclusions/add.md) topic for additional
  information.
- Edit Filter – Opens the Edit False Positive Exclusion Filter window to edit the selected filters
  in the list. See the [Editing False Positive Exclusion Filters](/docs/accessanalyzer/12.0/configuration/sensitive-data/exclusions/edit.md) topic for additional
  information.
- Delete Filter – Deletes the selected false positive exclusion filter. See the
  [Deleting False Positive Exclusion Filters](/docs/accessanalyzer/12.0/configuration/sensitive-data/exclusions/delete.md) topic for additional information.
- Import – Imports a text file to populate the False Positives tab with False Positive Exclusion
  Filters. See the [Importing False Positive Exclusion Filters](/docs/accessanalyzer/12.0/configuration/sensitive-data/exclusions/import.md) topic for additional
  information.
- Export – Exports selected false positive exclusion filters in a text file. See the
  [Exporting False Positive Exclusion Filters](/docs/accessanalyzer/12.0/configuration/sensitive-data/exclusions/export.md) topic for additional information.

The False Positives view displays the following information for the False Positive Exclusion
Filters:

- File Path – Path of the file to be excluded from Sensitive Data reports
- Solution – Solution source of the exclusion filter. The two solution sources are:

    - File System
    - SharePoint

- Criteria – Sensitive Data criteria where the exclusion filter is applied

The **Cancel** and **Save** buttons are in the lower-right corner of the Sensitive Data view. These
buttons become enabled when you modify the Sensitive Data global settings. Whenever you make changes at the global level, click **Save** and then **OK** to confirm the changes.
Otherwise, click **Cancel** if you didn't intend to make changes.
