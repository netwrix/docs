---
title: "Unix Data Collector"
description: "Learn how the Access Analyzer Unix Data Collector gathers host, software, and logical volume inventory from UNIX and Linux systems over SSH."
sidebar_position: 390
---

# Unix Data Collector

The Unix Data collector provides host inventory, software inventory, and logical volume inventory on
UNIX & Linux platforms. Access Analyzer preconfigures the Unix Data Collector within the Unix
Solution. Both this data collector and the solution are available with a special Access Analyzer license. See
the [Unix Solution](/docs/accessanalyzer/12.0/solutions/unix/overview.md) topic for additional information.

**Protocols**

- SSH

**Ports**

- TCP 22
- User configurable

**Permissions**

- Root permissions in Unix/Linux

If the Root permission is unavailable, you can use a least privileged model. See the
[Least Privilege Model](/docs/accessanalyzer/12.0/solutions/unix/requirements/target.md#least-privilege-model) topic additional
information.

## Unix Query Configuration

You configure the Unix Data Collector through the Unix Data Collector Wizard. It scans
and imports information from UNIX / Linux systems. The Unix Data Collector has these pages:

- [Unix: Settings](/docs/accessanalyzer/12.0/admin/datacollector/unix/settings.md)
- [Unix: Input](/docs/accessanalyzer/12.0/admin/datacollector/unix/input.md)
- [Unix: Edit Script](/docs/accessanalyzer/12.0/admin/datacollector/unix/editscript.md)
- [Unix: Parsing](/docs/accessanalyzer/12.0/admin/datacollector/unix/parsing.md)
- [Unix: Results](/docs/accessanalyzer/12.0/admin/datacollector/unix/results.md)
