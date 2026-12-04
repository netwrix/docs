---
title: "OpenPortScan Job Group"
description: "Learn how the Access Analyzer OpenPortScan job group reveals open ports and their executables on targeted systems by remotely running netstat on hosts."
sidebar_position: 20
---

# OpenPortScan Job Group

The OpenPortScan job group uses the jobs within this group to reveal all open ports along with
the associated executable on the targeted systems. This is accomplished through remotely executing a
netstat command on the target hosts and collecting the results for reporting.

![OpenPortScan Job Group in the Jobs Tree](/images/accessanalyzer/12.0/solutions/windows/securityutilities/openportscan/openportscanjobstree.webp)

:::tip
Remember, both jobs need to be assigned the same host list under the Host List Assignments node in
the OpenPortScan job group’s settings.
:::


The jobs in the OpenPortScan job group are:

- [RemoteOpenPort Job](/docs/accessanalyzer/12.0/solutions/windows/securityutilities/openportscan/remoteopenport.md) – This job remotely executes `netstat -a -b -n` command to
  gather information about the available port on the targeted hosts
- [RetrieveNetstat Job](/docs/accessanalyzer/12.0/solutions/windows/securityutilities/openportscan/retrievenetstat.md) – This job reveals all open ports along with the
  associated executable on  targeted systems
