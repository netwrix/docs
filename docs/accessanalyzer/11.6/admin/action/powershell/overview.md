---
title: "PowerShell Action Module"
description: "Learn how the Enterprise Auditor PowerShell action module runs PowerShell scripts on the local machine or remote hosts, and how to set it up in the wizard."
sidebar_position: 50
---

# PowerShell Action Module

The PowerShell action module provides methods of running PowerShell scripts on the local machine or
on remote hosts. Define PowerShell scripting actions using the PowerShell Action Module Wizard.

:::warning
Apply only the changes you need, and only to the target systems you intend.
:::


Enterprise Auditor action modules contain one or more selectable operations. Each operation performs
its function on a single object per row from the source table defined in the action.

## Configuration

The PowerShell action module is configured through the PowerShell Action Module Wizard, which
contains the following wizard pages:

- Welcome
- [PowerShell Action: Script](/docs/accessanalyzer/11.6/admin/action/powershell/script.md)
- [PowerShell Action: Execution Options](/docs/accessanalyzer/11.6/admin/action/powershell/executionoptions.md)
- [PowerShell Action: Summary](/docs/accessanalyzer/11.6/admin/action/powershell/summary.md)

The Welcome page displays first and gives an overview of the action module. The navigation pane
contains links to the pages in the wizard.

![PowerShell Action Module Wizard Welcome page](/images/accessanalyzer/11.6/admin/action/powershell/welcome.webp)

To proceed, click **Next** or use the Steps navigation pane to open another page in the wizard.
