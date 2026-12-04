---
title: "Applications Job Group"
description: "Use the Access Analyzer Applications job group to identify installed applications, applications set to Run or Run Once, and scheduled tasks on targeted hosts."
sidebar_position: 20
---

# Applications Job Group

The Applications job group tracks various aspects of installed application management, identifying
installed software and utilization, unauthorized programs and rogue systems, and more.

![Applications Job Group in the Jobs Tree](/images/accessanalyzer/11.6/solutions/windows/applications/jobstree.webp)

The jobs in the Applications job group are:

- [SG_InstalledApplications Job](/docs/accessanalyzer/11.6/solutions/windows/applications/sg_installedapplications.md)
  – This job identifies installed applications on all targeted hosts, highlighting the most common
  applications installed across the audited environment
- [SG_RunAtBoot Job](/docs/accessanalyzer/11.6/solutions/windows/applications/sg_runatboot.md)
  – This job lists applications which are set to **Run** or **Run Once** on all targeted hosts
- [SG_ScheduledTasks Job](/docs/accessanalyzer/11.6/solutions/windows/applications/sg_scheduledtasks.md)
  – This job lists scheduled task details on all targeted hosts
