---
title: "ADInventory Data Collector"
description: "See the protocol, ports, and permissions the Enterprise Auditor ADInventory Data Collector needs to catalogue user, group, and computer objects."
sidebar_position: 40
---

# ADInventory Data Collector

The extraction and correlation of user, group, and computer attributes drastically transforms the
meaning of data collected across the many systems and applications that are linked to Active
Directory. The ADInventory Data Collector is designed as a highly scalable and useful data
collection mechanism to catalogue user, group, and computer object information that other solutions
within Enterprise Auditor can use.

The ADInventory Data Collector is a core component of Enterprise Auditor. Netwrix preconfigures it
for use within the .Active Directory Inventory Solution. Both this data collector and the
solution are available with all Enterprise Auditor license options. See the
[.Active Directory Inventory Solution](/docs/accessanalyzer/11.6/solutions/activedirectoryinventory/overview.md)
topic for additional information.

**Protocols**

- LDAP

**Ports**

- TCP 389
- TCP 135-139
- Randomly allocated high TCP ports

**Permissions**

- Read access to directory tree
- List Contents & Read Property on the Deleted Objects Container

    :::note
    See the Microsoft
    [Searching for Deleted Objects](https://technet.microsoft.com/en-us/library/cc978013.aspx)
    article and the Microsoft
    [Dsacls](https://technet.microsoft.com/en-us/library/cc771151(v=ws.11).aspx) article for
    additional information.
    :::


## Functional Design of the ADInventory Data Collector

The ADInventory Data Collector updates incrementally. After it runs against a
domain controller, additional collections gather changes made since the last scan. This enables the
ADInventory Data Collector to function efficiently within large environments. Each time you run it
against different domain controllers, it restarts the cycle.

## ADInventory Query Configuration

Configure the ADInventory Data Collector through the Active Directory Inventory DC Wizard, which
contains the following wizard pages:

- Welcome
- [ADInventory: Category](/docs/accessanalyzer/11.6/admin/datacollector/adinventory/category.md)
- [ADInventory: Results](/docs/accessanalyzer/11.6/admin/datacollector/adinventory/results.md)
- [ADInventory: Options](/docs/accessanalyzer/11.6/admin/datacollector/adinventory/options.md)
- [ADInventory: Index Update Options](/docs/accessanalyzer/11.6/admin/datacollector/adinventory/indexupdateoptions.md)
- [ADInventory: Custom Attributes](/docs/accessanalyzer/11.6/admin/datacollector/adinventory/customattributes.md)
- [ADInventory: Summary](/docs/accessanalyzer/11.6/admin/datacollector/adinventory/summary.md)

![Active Directory Inventory DC Wizard Welcome page](/images/accessanalyzer/11.6/admin/datacollector/adinventory/welcome.webp)

To hide the Welcome page, select the **Don't display this page the next time** checkbox while the
wizard is open, and save the configuration settings.
