---
title: "NoSQL: Criteria"
description: "Choose which sensitive data criteria Access Analyzer scans for, using global criteria selection or a table of system and user criteria."
sidebar_position: 40
---

# NoSQL: Criteria

Use the Criteria page to configure the criteria for discovering sensitive data. It is a wizard page
for the category of Sensitive Data Collection.

![NoSQL Data Collector Wizard Criteria page](/images/accessanalyzer/12.0/admin/datacollector/nosql/criteria.webp)

The options on the Criteria page are:

- Use Global Criteria Selection – Select this option to inherit sensitive data criteria settings
  from the **Settings** > **Sensitive Data** node. See the
  [Sensitive Data](/docs/accessanalyzer/12.0/configuration/sensitive-data/overview.md) topic for additional information.
- Use the following selected criteria – Select this option to use the table to select which
  sensitive data criteria to scan for

    - Select All – Click **Select All** to enable all sensitive data criteria for scanning
    - Clear All – Click **Clear All** to remove all selections from the table
    - Select the checkboxes next to the sensitive data criteria options to scan for them during job
      execution

The table contains the following types of criteria:

- System Criteria – Lists pre-defined criteria
- User Criteria – Lists user-defined criteria

    Use the Sensitive Data Criteria Editor in **Settings** > **Sensitive Data** to create and edit
    user-defined criteria. See the
    [Sensitive Data Criteria Editor](/docs/accessanalyzer/12.0/sensitive-data-discovery/criteriaeditor/overview.md)
    topic for additional information.

:::note
Adding unnecessary criteria can adversely impact the scanner performance and can cause the
scanning job to take a long time. If performance suffers, revisit the sensitive data scanning
criteria and remove criteria that isn't required.

:::
