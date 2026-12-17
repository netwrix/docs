---
title: "EWSPublicFolder: Critieria"
description: "Choose which sensitive data criteria the EWS Public Folder scan checks for in Access Analyzer, using global settings or selected system and user criteria."
sidebar_position: 40
---

# EWSPublicFolder: Critieria

Use the Select DLP criteria for this scan page to select criteria for the sensitive data scan. It is
a wizard page for the Sensitive Data category.

![EWS Public Folder Data Collector Wizard Criteria page](/images/accessanalyzer/12.0/admin/datacollector/ewspublicfolder/criteria.webp)

The options on the Criteria page are:

- Use Global Criterion Selection – Select this option to inherit sensitive data criteria settings
  from the **Settings** > **Sensitive Data** node. See the
  [Sensitive Data](/docs/accessanalyzer/12.0/configuration/sensitive-data/overview.md) topic for additional information.
- Use the following selected criteria – Select this option to use the table to select which
  sensitive data criteria to scan for
- Select All - Click **Select All** to enable all sensitive data criteria for scanning
- Clear All - Click **Clear All** to remove all selections from the table
- Select the checkboxes next to the sensitive data criteria options you want to scan for during job
  execution

The table contains the following types of criteria:

- System Criteria – Lists pre-defined criteria
- User Criteria – Lists user-defined criteria

    Use the Sensitive Data Criteria Editor in **Settings** > **Sensitive Data** to create and edit
    user-defined criteria. See the
    [Sensitive Data Criteria Editor](/docs/accessanalyzer/12.0/sensitive-data-discovery/criteriaeditor/overview.md)
    topic for additional information.
