---
title: "Upgrade Procedure"
description: "Learn how to upgrade Threat Manager to the latest version, check Netwrix Activity Monitor compatibility, and stop Threat Manager services before upgrading."
sidebar_position: 70
---

# Upgrade Procedure

This topic describes the steps needed for upgrading Threat Manager to the latest version.


## Considerations

Configure integration with one or more Netwrix products to feed the type of data you want into Threat
Manager:

- [Netwrix Activity Monitor Documentation](https://helpcenter.netwrix.com/category/activitymonitor)
- [Netwrix Threat Prevention Documentation](https://helpcenter.netwrix.com/category/threatprevention)
- [Netwrix Access Analyzer Documentation](https://helpcenter.netwrix.com/category/accessanalyzer)

If Netwrix Activity Monitor is used to send data to Threat Manager, the versions of both products
must be compatible.

:::note
Upgrading the Activity Monitor to the latest version isn't required when upgrading
Threat Manager, but Netwrix recommends the upgrade to take full advantage of the new
features.
:::


| Netwrix Activity Monitor Version | Compatibility with Threat Manager v3.2  |
| --- | --- |
| 7.1 | Fully compatible for monitoring of: <br /><ul><li>File System Data</li><li>Active Directory Data</li><li>Microsoft Entra ID Data</li></ul> Threat Manager also supports file copy event type and file size information. <br />**NOTE:** SharePoint, SharePoint Online, Exchange Online, Linux, and SQL monitoring aren't supported  |
| 7.0 | Fully compatible for monitoring of: <br /><ul><li>File System Data</li><li>Active Directory Data</li><li>Microsoft Entra ID Data</li></ul> Threat Manager also supports file copy event type and file size information. <br />**NOTE:** SharePoint, SharePoint Online, Exchange Online, Linux, and SQL monitoring aren't supported. |
| 6.0 | Fully compatible for monitoring of: <br /><ul><li>File system Data</li><li>Active Directory Data</li></ul> Threat Manager also supports file copy event type and file size information. <br />**NOTE:** SharePoint, SharePoint Online, Exchange Online, Microsoft Entra ID, Linux, and SQL monitoring aren't supported |

## Threat Manager Services

Stop all Threat Manager services.

**Step 1 –** Go to Services in the Windows Services Management Console (`services.msc`) on the
server where Netwrix Threat Manageris installed.

**Step 2 –** Right-click each Threat Manager service and click Stop in the following order:

- Netwrix Threat Manager Web Service
- Netwrix Threat Manager Action Service
- Netwrix Threat Manager Active Directory Service
- Netwrix Threat Manager Azure Service
- Netwrix Threat Manager Email Service
- Netwrix Threat Manager Event Service
- Netwrix Threat Manager Integration Service
- Netwrix Threat Manager Job Service
- Netwrix Threat Manager License Service
- Netwrix Threat Manager SIEM Service

## Upgrade Cases

You can:

- [Upgrade PostgreSQL from 14 To 18](/docs/threatmanager/3.2/install/upgrade/upgrade_pg14_to_pg18.md)
- [Upgrade Threat Manager from 3.1 to 3.2](/docs/threatmanager/3.2/install/upgrade/upgrade3.2.md)
