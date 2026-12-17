---
title: "FS_QuarantineData Job"
description: "Learn how the Access Analyzer FS_QuarantineData job quarantines files due for cleanup and how to view its action tasks, which are deselected by default."
sidebar_position: 10
---

# FS_QuarantineData Job

The FS_QuarantineData job is designed to quarantine files subject to be cleaned up.

## Action Tasks for the FS_QuarantineData Job

Navigate to the **FileSystem** > **Cleanup** > **3. Quarantine** > **FS_QuarantineData** >
**Configure** node and select **Actions** to view the action tasks.

:::warning
Don't enable the actions unless they are required. Disable the actions after execution
to prevent making unintended and potentially harmful changes to Active Directory.
:::


:::warning
Don't modify the action tasks. The action tasks are preconfigured for this job.
:::


![Action Tasks for the FS_QuarantineData Job](/images/accessanalyzer/12.0/solutions/filesystem/cleanup/quarantine/quarantinedataactions.webp)

The following action tasks are deselected by default:

- Give domain user full control – Gives a specified domain user full control over stale files
- Break inherited permissions – Breaks inherited permissions

Before running the FS_QuarantineData job, select the **Give domain user full
control** or **Break inherited permissions** task to perform an action.
