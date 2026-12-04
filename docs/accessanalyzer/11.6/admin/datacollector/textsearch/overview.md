---
title: "TextSearch Data Collector"
description: "Learn how the TextSearch Data Collector searches text based log files in Enterprise Auditor, including its protocols, ports, permissions, and wizard pages."
sidebar_position: 370
---

# TextSearch Data Collector

The TextSearch Data Collector enables searches through text based log files. The TextSearch Data
Collector is a core component of Enterprise Auditor, and the Windows Solution includes it as a
preconfigured component. While the data collector is available with all Enterprise Auditor license
options,
the Windows Solution is only available with a special Enterprise Auditor license. See the
[Windows Solution](/docs/accessanalyzer/11.6/solutions/windows/overview.md)
topic for additional information.

**Protocols**

- RPC

**Ports**

- TCP 135-139
- Randomly allocated high TCP ports

**Permissions**

- Member of the Local Administrators group

## TextSearch Query Configuration

The TextSearch Data Collector is configured through the Text Search Data Collector Wizard, which
contains the following wizard pages:

- Welcome
- [TextSearch: Source Files](/docs/accessanalyzer/11.6/admin/datacollector/textsearch/sourcefiles.md)
- [TextSearch: Search Criteria](/docs/accessanalyzer/11.6/admin/datacollector/textsearch/searchcriteria.md)
- [TextSearch: Advanced Criteria](/docs/accessanalyzer/11.6/admin/datacollector/textsearch/advancedcriteria.md)
- [TextSearch: Results](/docs/accessanalyzer/11.6/admin/datacollector/textsearch/results.md)
- [TextSearch: Summary](/docs/accessanalyzer/11.6/admin/datacollector/textsearch/summary.md)

![Text Search Data Collector Wizard Welcome page](/images/accessanalyzer/11.6/admin/datacollector/textsearch/welcome.webp)

Select the **Don't display this page the next time** checkbox to hide the Welcome page. The wizard
saves this setting with your configuration changes.
