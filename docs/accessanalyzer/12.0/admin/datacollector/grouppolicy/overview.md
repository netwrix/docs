---
title: "GroupPolicy Data Collector"
description: "Configure the Group Policy Data Collector Wizard in Access Analyzer to retrieve the GPO list, where GPOs are linked, and policy parts."
sidebar_position: 240
---

# GroupPolicy Data Collector

The GroupPolicy Data Collector lets you retrieve the GPO’s list in the domain and
where they are linked, return information on configured policies and policy parts from the
individual policies you select, return information on selected policy parts from all
policies within the domain, and return effective security policies in effect at the individual
workstation.

The GroupPolicy Data Collector is a core component of Access Analyzer, but it comes preconfigured
within the Active Directory Solution and the Windows Solution. While the data collector is available
with all Access Analyzer license options, the Windows Solution is only available with a special
Access Analyzer licenses. See the following topics for additional information:

- [Active Directory Solution](/docs/accessanalyzer/12.0/solutions/activedirectory/overview.md)
- [Windows Solution](/docs/accessanalyzer/12.0/solutions/windows/overview.md)

**Protocols**

- LDAP
- RPC

**Ports**

- TCP 389
- TCP 135-139
- Randomly allocated high TCP ports

**Permissions**

- Member of the Domain Administrators group (if targeting domain controllers)
- Member of the Local Administrators group

## GroupPolicy Query Configuration

Configure the GroupPolicy Data Collector through the Group Policy Data Collector Wizard. The
available pages change based upon the query category selected. It contains the following wizard
pages:

- Welcome
- [GroupPolicy: Category](/docs/accessanalyzer/12.0/admin/datacollector/grouppolicy/category.md)
- [GroupPolicy: Target](/docs/accessanalyzer/12.0/admin/datacollector/grouppolicy/target.md)
- [GroupPolicy: Policies List](/docs/accessanalyzer/12.0/admin/datacollector/grouppolicy/policieslist.md)
- [GroupPolicy: Options](/docs/accessanalyzer/12.0/admin/datacollector/grouppolicy/options.md)
- [GroupPolicy: Summary](/docs/accessanalyzer/12.0/admin/datacollector/grouppolicy/summary.md)

![Group Policy Data Collector Wizard Welcome page](/images/accessanalyzer/12.0/admin/datacollector/grouppolicy/welcome.webp)

To hide the Welcome page, select the **Don't display this page the next time** checkbox while the
wizard is open; the wizard saves your configuration settings.
