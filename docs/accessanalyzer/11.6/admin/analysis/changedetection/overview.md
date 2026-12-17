---
title: "Change Detection Analysis Module"
description: "Use the Change Detection analysis module in Enterprise Auditor to track added, changed, or missing data items by comparing collections, with history enabled."
sidebar_position: 30
---

# Change Detection Analysis Module

Use the Change Detection analysis module to track changes within a specific Enterprise Auditor view
or table for use in reporting and notifications. This module tracks additional, changed, or missing
selected data items and compares result rows from previous collection activity with rows from the
most recent collection.

This module compares values collected for two different query instances. Therefore, as change
detection depends on the existence of a **JobRunTimeKey**, you must enable history and collect data
at least twice to produce the results you want. Configure History settings under the job’s
**Settings** > **History** node. See the
[History](/docs/accessanalyzer/11.6/admin/settings/history.md) topic
for additional information.

## Configuration

The Change Detection Data Analysis Module wizard has the following pages:

- Welcome
- [Change Detection: Input Scope](/docs/accessanalyzer/11.6/admin/analysis/changedetection/inputscope.md)
- [Change Detection: Input](/docs/accessanalyzer/11.6/admin/analysis/changedetection/input.md)
- [Change Detection: Unique Key](/docs/accessanalyzer/11.6/admin/analysis/changedetection/uniquekey.md)
- [Change Detection: Fields](/docs/accessanalyzer/11.6/admin/analysis/changedetection/fields.md)
- [Change Detection: Additional Fields](/docs/accessanalyzer/11.6/admin/analysis/changedetection/additionalfields.md)
- [Change Detection: Options](/docs/accessanalyzer/11.6/admin/analysis/changedetection/options.md)
- [Change Detection: Result Sample](/docs/accessanalyzer/11.6/admin/analysis/changedetection/resultsample.md)
- [Change Detection: Summary](/docs/accessanalyzer/11.6/admin/analysis/changedetection/summary.md)

The Welcome page gives an overview of the action module. The navigation pane contains links to the
pages in the wizard.

![Change Detection Data Analysis Module wizard Welcome page](/images/accessanalyzer/11.6/admin/analysis/changedetection/welcome.webp)

There are no configurable settings on the Welcome page. To proceed, click **Next** or use the Steps
navigation pane to open another page in the wizard.
