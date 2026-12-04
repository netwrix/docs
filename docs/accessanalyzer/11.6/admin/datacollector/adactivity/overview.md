---
title: "ADActivity Data Collector"
description: "See how the Enterprise Auditor ADActivity Data Collector reads Active Directory activity log files, with its protocols, ports, and permissions."
sidebar_position: 30
---

# ADActivity Data Collector

The ADActivity Data Collector integrates with the Netwrix Activity Monitor by reading the Active
Directory activity log files. Netwrix preconfigures it within the Active Directory Solution. Both
this data collector and the solution are available with a special Enterprise Auditor license. See
the
[Active Directory Solution](/docs/accessanalyzer/11.6/solutions/activedirectory/overview.md)
topic for additional information.

**Protocols**

- HTTP
- RPC

**Ports**

- TCP 4494 (configurable within the Netwrix Activity Monitor)

**Permissions**

- Netwrix Activity Monitor API Access activity data
- Netwrix Activity Monitor API Read
- Read access to the Netwrix Activity Monitor Log Archive location

## ADActivity Query Configuration

Configure the ADActivity Data Collector through the Active Directory Activity DC wizard, which
contains the following wizard pages that change based on the query category you select:

- [ADActivity: Category](/docs/accessanalyzer/11.6/admin/datacollector/adactivity/category.md)
- [ADActivity: SAM Connection](/docs/accessanalyzer/11.6/admin/datacollector/adactivity/connection.md)
- [ADActivity: Share](/docs/accessanalyzer/11.6/admin/datacollector/adactivity/share.md)
- [ADActivity: Scope](/docs/accessanalyzer/11.6/admin/datacollector/adactivity/scope.md)
- [ADActivity: Results](/docs/accessanalyzer/11.6/admin/datacollector/adactivity/results.md)
- [ADActivity: Summary](/docs/accessanalyzer/11.6/admin/datacollector/adactivity/summary.md)
