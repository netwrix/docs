---
title: "SystemInfo Data Collector"
description: "Review the protocols, ports, and permissions the SystemInfo Data Collector needs in Enterprise Auditor, and the wizard pages that configure it."
sidebar_position: 360
---

# SystemInfo Data Collector

The SystemInfo Data Collector extracts information from the target system based on the selected
category. The SystemInfo Data Collector is a core component of Enterprise Auditor, and the Windows
Solution includes it as a preconfigured component. While the data collector is available with all
Enterprise
Auditor license options, the Windows Solution is only available with a special Enterprise Auditor
license. See the
[Windows Solution](/docs/accessanalyzer/11.6/solutions/windows/overview.md)
topic for additional information.

**Protocols**

- Remote Registry
- RPC
- WMI

**Ports**

- TCP 135-139
- Randomly allocated high TCP ports

**Permissions**

- Member of the Local Administrators group

## SystemInfo Query Configuration

The SystemInfo Data Collector is configured through the System Info Data Collector Wizard, which
contains the following wizard pages:

- Welcome
- [SystemInfo: Category](/docs/accessanalyzer/11.6/admin/datacollector/systeminfo/category.md)
- [SystemInfo: Results](/docs/accessanalyzer/11.6/admin/datacollector/systeminfo/results.md)
- [SystemInfo: Shares List](/docs/accessanalyzer/11.6/admin/datacollector/systeminfo/shareslist.md)
- [SystemInfo: Probable Owner](/docs/accessanalyzer/11.6/admin/datacollector/systeminfo/probableowner.md)
- [SystemInfo: VIP Membership](/docs/accessanalyzer/11.6/admin/datacollector/systeminfo/vipmembership.md)
- [SystemInfo: File Types](/docs/accessanalyzer/11.6/admin/datacollector/systeminfo/filetypes.md)
- [SystemInfo: Options](/docs/accessanalyzer/11.6/admin/datacollector/systeminfo/options.md)
- [SystemInfo: Summary](/docs/accessanalyzer/11.6/admin/datacollector/systeminfo/summary.md)

![System Info Data Collector Wizard Welcome page](/images/accessanalyzer/11.6/admin/datacollector/systeminfo/welcome.webp)

Select the **Don't display this page the next time** checkbox to hide the Welcome page. The wizard
saves this setting with your configuration changes.
