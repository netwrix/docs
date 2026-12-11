---
title: "Box Data Collector"
description: "Learn how the Box Data Collector in Enterprise Auditor audits access, group membership, and content in a Box enterprise, including its wizard pages."
sidebar_position: 80
---

# Box Data Collector

The Box Data Collector audits access, group membership, and content within a Box enterprise.

:::note
If you use the Box Data Collector in a new job, outside of the Box Solution, deselect the
**Skip Hosts that don't respond to PING** option on the job’s **Properties** > **Performance** tab.
:::


Netwrix preconfigures the Box Data Collector within the Box Solution. Both this data collector and
the solution are available with a special Enterprise Auditor license. See the
[Box Solution](/docs/accessanalyzer/11.6/solutions/box/overview.md)
topic for additional information.

**Protocols**

- HTTP
- HTTPS

**Ports**

- TCP 80
- TCP 443

**Permissions**

- Box Enterprise Administrator

## Box Query Configuration

Configure the Box Data Collector through the Box Data Collector Wizard. The wizard contains the
following pages, which change based on the query category you select:

- Welcome
- [Box: Category](/docs/accessanalyzer/11.6/admin/datacollector/box/category.md)
- [Box: Exclusions Page](/docs/accessanalyzer/11.6/admin/datacollector/box/exclusions.md)
- [Box: Scope by User Page](/docs/accessanalyzer/11.6/admin/datacollector/box/scopebyuser.md)
- [Box: Additional Scoping](/docs/accessanalyzer/11.6/admin/datacollector/box/additionalscoping.md)
- [Box: Activity Timeframe Scope](/docs/accessanalyzer/11.6/admin/datacollector/box/activitytimeframescope.md)
- [Box: Activity Operation Scope](/docs/accessanalyzer/11.6/admin/datacollector/box/activityoperationscope.md)
- [Box: Authenticate](/docs/accessanalyzer/11.6/admin/datacollector/box/authenticate.md)
- [Box: Results](/docs/accessanalyzer/11.6/admin/datacollector/box/results.md)
- [Box: Summary](/docs/accessanalyzer/11.6/admin/datacollector/box/summary.md)

The Welcome page gives an overview of the data collector. To proceed through the pages, click
**Next** or use the Steps navigation pane to open another page in the wizard. Review the
introductory and caution information about the Box Data Collector before proceeding.

![Box DC Wizard Welcome page](/images/accessanalyzer/11.6/admin/datacollector/box/welcome.webp)

To hide the Welcome page, check the **Don't display this page the next time** box while the wizard
is open, and save the configuration settings.
