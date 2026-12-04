---
title: "DiskInfo Data Collector"
description: "Learn how the DiskInfo Data Collector in Access Analyzer enumerates disks and their properties, plus its protocols, ports, permissions, and wizard pages."
sidebar_position: 100
---

# DiskInfo Data Collector

The DiskInfo Data Collector enumerates disks and their associated properties. When
targeting the local host for a DiskInfo query, select the **Systems Default**
option as the connection profile. This data collector is a core component of Access Analyzer and is
available with all Access Analyzer licenses.

**Protocols**

- RPC
- WMI

**Ports**

- TCP 135
- Randomly allocated high TCP ports

**Permissions**

- Member of the local Administrators group

## DiskInfo Query Configuration

You configure the DiskInfo Data Collector through the Disk Info wizard, which contains the following
wizard pages:

- Welcome
- [DiskInfo: Target Disks](/docs/accessanalyzer/12.0/admin/datacollector/diskinfo/targetdisks.md)
- [DiskInfo: Results](/docs/accessanalyzer/12.0/admin/datacollector/diskinfo/results.md)
- [DiskInfo: Summary](/docs/accessanalyzer/12.0/admin/datacollector/diskinfo/summary.md)

![Disk Info wizard Welcome page](/images/accessanalyzer/12.0/admin/datacollector/diskinfo/welcome.webp)

To hide the Welcome page, select the **Don't display this page the next time** checkbox while the
wizard is open, then save the configuration settings.
