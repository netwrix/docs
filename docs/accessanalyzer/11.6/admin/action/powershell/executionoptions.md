---
title: "PowerShell Action: Execution Options"
description: "Configure how Enterprise Auditor runs a PowerShell script: locally, on a remote target server, or with impersonation and local fallback."
sidebar_position: 20
---

# PowerShell Action: Execution Options

Specify the execution options for the PowerShell script using the Execution Options page.

![PowerShell Action Module Wizard Execution Options page](/images/accessanalyzer/11.6/admin/action/powershell/executionoptions.webp)

The options on the Execution Options page are:

- Execute script locally on the Enterprise Auditor server – Enable this to execute the PowerShell
  script on the Enterprise Auditor server

    - Use the same PowerShell session for each row – Select to enable using the same PowerShell
      session to run multiple rows

- Execute script remotely on a target server – Enable this to execute the PowerShell script on a
  remote target server

    - Use the **Remote host** dropdown to select the database column to use as the target server
      name, or type in a network host name
    - Select the **Fall back to the local Enterprise Auditor server if the remote execution fails**
      option to use the Enterprise Auditor server if remote execution fails

- Use impersonation within server executable – Select this option to use impersonation when
  executing the PowerShell script
