---
title: "NIS Data Collector"
description: "Learn how the NIS Data Collector in Enterprise Auditor inventories a NIS domain for user and group data, with its protocols, ports, and wizard pages."
sidebar_position: 260
---

# NIS Data Collector

The NIS Data Collector inventories a NIS domain for user and group information, mapping to
Windows-style SIDs. This data collector is a core component of Enterprise Auditor and comes
preconfigured within the .NIS Inventory Solution. Both this data collector and the solution are
available with all Enterprise Auditor license options. See the
[.NIS Inventory Solution](/docs/accessanalyzer/11.6/solutions/nisinventory/overview.md)
topic for additional information.

**Protocols**

- NIS

**Ports**

- TCP 111 or UDP 111
- Randomly allocated high TCP ports

**Permissions**

- No special permissions are needed aside from access to a NIS server

## NIS Query Configuration

The NIS Data Collector is configured through the NIS Data Collector Wizard, which contains the
following wizard pages:

- Welcome
- [NIS: Category](/docs/accessanalyzer/11.6/admin/datacollector/nis/category.md)
- [NIS: NIS Settings](/docs/accessanalyzer/11.6/admin/datacollector/nis/settings.md)
- [NIS: SID Mappings](/docs/accessanalyzer/11.6/admin/datacollector/nis/sidmappings.md)
- [NIS: NIS Query](/docs/accessanalyzer/11.6/admin/datacollector/nis/query.md)
- [NIS: Results](/docs/accessanalyzer/11.6/admin/datacollector/nis/results.md)
- [NIS: Summary](/docs/accessanalyzer/11.6/admin/datacollector/nis/summary.md)

![NIS Data Collector Wizard Welcome page](/images/accessanalyzer/11.6/admin/datacollector/nis/welcome.webp)

To hide the Welcome page, select the **Don't display this page the next time** checkbox while the
wizard is open, then save the configuration settings.
