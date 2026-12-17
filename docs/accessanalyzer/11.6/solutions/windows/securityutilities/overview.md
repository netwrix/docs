---
title: "Security Utilities Job Group"
description: "Use the Access Analyzer Security Utilities job group to find open ports and their executables with netstat, and highlight suspicious PowerShell commands."
sidebar_position: 60
---

# Security Utilities Job Group

The Security Utilities job group reveals all open ports along with the associated
executable on the targeted systems. The job remotely executes a netstat command on the target hosts
and collects the results for reporting.

![Security Utilities Job Group in the Jobs Tree](/images/accessanalyzer/11.6/solutions/windows/securityutilities/jobstree.webp)

The jobs and job groups in the Security Utilities job group are:

- [OpenPortScan Job Group](/docs/accessanalyzer/11.6/solutions/windows/securityutilities/openportscan/overview.md)
  – Reveals all open ports along with the associated executable on the targeted systems using
  the jobs within this group. It remotely executes a netstat command on
  the target hosts and collects the results for reporting.
- [SG_PowerShellCommands Job](/docs/accessanalyzer/11.6/solutions/windows/securityutilities/sg_powershellcommands.md)
  – This job highlights suspicious PowerShell commands found in a host’s
  PowerShell log
