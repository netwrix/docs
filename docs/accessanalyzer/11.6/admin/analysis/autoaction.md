---
title: "AutoAction Analysis Module"
description: "Use the Auto Action analysis module in Access Analyzer to run a pre-configured action from the current job as part of an analysis task."
sidebar_position: 10
---

# AutoAction Analysis Module

The Auto Action analysis module executes a pre-configured action as part of the analysis task
execution. To add an action to an analysis via the Auto Action analysis module, the action must
already exist and it must reside within the current job.

:::note
The Actions node can also automatically execute actions. See the
[Action Modules](/docs/accessanalyzer/11.6/admin/action/overview.md)
topic for additional information.
:::


## Select Action Window

The Select Action window lists the actions that exist within the Job that you can select
to automatically run upon job execution.

![Select Action Window](/images/accessanalyzer/11.6/admin/analysis/autoaction.webp)

Select an action from the list. Click **OK** to exit the window, and then click **Save** to preserve
the changes made to the analysis module. The action now executes as part of the analysis task. If you selected no actions, click **Cancel**
instead to close the Select Action window without saving accidental selections. Actions only
display if they exist within the Actions node of the current Job.
