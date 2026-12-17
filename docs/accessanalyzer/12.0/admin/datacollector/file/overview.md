---
title: "File Data Collector"
description: "Use the Access Analyzer File Data Collector to find files and folders on target hosts and view their properties and permissions."
sidebar_position: 220
---

# File Data Collector

The File Data Collector provides file and folder enumeration, properties, and permissions. Use it to
find files and folders on a target host. The File Data Collector finds one or more files on
the target hosts. It can target any file extension. This data collector is a core component of
Access Analyzer and is available with all Access Analyzer licenses.

:::note
For enhanced file system data collections, use the
[FileSystemAccess Data Collector](/docs/accessanalyzer/12.0/admin/datacollector/fsaa/overview.md).
:::


**Supported Platforms**

This data collector can target the same servers supported for the FileSystemAccess Data Collector.
See the [File System Supported Platforms](/docs/accessanalyzer/12.0/solutions/filesystem/requirements/filesystems/filesystems.md) topic for a
full list of supported platforms.

**Protocols**

- RPC
- WMI

**Ports**

- TCP 135-139
- Randomly allocated high TCP ports
- Optional TCP 445

**Permissions**

- Member of the Local Administrators group

## File Query Configuration

You configure the **File** Data Collector through the File Search Wizard, which contains the
following wizard pages:

- Welcome
- [File: Category](/docs/accessanalyzer/12.0/admin/datacollector/file/category.md)
- [File: Target Files](/docs/accessanalyzer/12.0/admin/datacollector/file/targetfiles.md)
- [File: Results](/docs/accessanalyzer/12.0/admin/datacollector/file/results.md)
- [File: Summary](/docs/accessanalyzer/12.0/admin/datacollector/file/summary.md)

![File Search Wizard Welcome page](/images/accessanalyzer/12.0/admin/datacollector/file/welcome.webp)

Select the **Don't display this page the next time** checkbox to hide the Welcome page when the
wizard is open and configuration settings are saved.
