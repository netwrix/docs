---
title: "Security Utilities Job Group"
description: "Use the Security Utilities job group in Access Analyzer to reveal open ports and their executables on target systems and find suspicious PowerShell commands."
sidebar_position: 60
---

# Security Utilities Job Group

The Security Utilities job group is designed to reveal all open ports along with the associated
executable on the targeted systems. The job remotely executes a netstat command on the target hosts
and collects the results for reporting.

![Security Utilities Job Group in the Jobs Tree](/images/accessanalyzer/12.0/solutions/windows/securityutilities/jobstree.webp)

The jobs and job groups in the Security Utilities job group are:

- [OpenPortScan Job Group](/docs/accessanalyzer/12.0/solutions/windows/securityutilities/openportscan/overview.md) – Uses the jobs within this group to reveal all
  open ports along with the associated executable on the targeted systems. This is accomplished
  through remotely executing a netstat command on the target hosts and collecting the results for
  reporting.
- [SG_PowerShellCommands Job](/docs/accessanalyzer/12.0/solutions/windows/securityutilities/sg_powershellcommands.md) – This job highlights instances where
  suspicious PowerShell commands have been found in a host’s PowerShell log
