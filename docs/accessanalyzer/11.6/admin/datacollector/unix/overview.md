---
title: "Unix Data Collector"
description: "Learn how the Unix Data Collector in Enterprise Auditor gathers host, software, and logical volume inventory from UNIX and Linux over SSH."
sidebar_position: 380
---

# Unix Data Collector

The Unix Data collector provides host inventory, software inventory, and logical volume inventory on
UNIX & Linux platforms. The Unix Solution includes the Unix Data Collector as a preconfigured
component.
Both this data collector and the solution are available with a special Enterprise Auditor license.
See the
[Unix Solution](/docs/accessanalyzer/11.6/solutions/unix/overview.md)
topic for additional information.

**Protocols**

- SSH

**Ports**

- TCP 22
- User configurable

**Permissions**

- Root permissions in Unix/Linux

If the Root permission is unavailable, you can use a least privileged model. See the
[Least Privilege Model](/docs/accessanalyzer/11.6/requirements/unix/target.md#least-privilege-model)
topic additional information.

## Unix Query Configuration

The Unix Data Collector is configured through the Unix Data Collector Wizard. It is designed to scan
and import information from UNIX / Linux systems. The Unix Data Collector has these pages:

- [Unix: Settings](/docs/accessanalyzer/11.6/admin/datacollector/unix/settings.md)
- [Unix: Input](/docs/accessanalyzer/11.6/admin/datacollector/unix/input.md)
- [Unix: Edit Script](/docs/accessanalyzer/11.6/admin/datacollector/unix/editscript.md)
- [Unix: Parsing](/docs/accessanalyzer/11.6/admin/datacollector/unix/parsing.md)
- [Unix: Results](/docs/accessanalyzer/11.6/admin/datacollector/unix/results.md)
