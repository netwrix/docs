---
title: "Supported Data Sources"
description: "See which platforms and versions Netwrix Auditor can monitor, including Active Directory, Exchange, SQL Server, Oracle, and Microsoft 365."
sidebar_position: 10
---

# Supported Data Sources

This section lists platforms and systems that Netwrix Auditor can monitor.

## Active Directory

Auditor supports monitoring the following domain controller operating system versions:

- Windows Server 2025
- Windows Server 2022
- Windows Server 2019
- Windows Server 2016
- Windows Server 2012 R2
- Windows Server 2012

See the [Active Directory](/docs/auditor/10.9/configuration/activedirectory/overview.md) topic for additional
information.

## Active Directory Federation Services (AD FS)

Auditor supports monitoring the following AD FS operating system versions:

- AD FS 5.0 – Windows Server 2019
- AD FS 4.0 – Windows Server 2016
- AD FS 3.0 – Windows Server 2012 R2

See the [AD FS](/docs/auditor/10.9/configuration/activedirectoryfederatedservices/overview.md) topic for additional
information.

## Azure Files

Auditor supports monitoring Azure Files with the following requirements:

- Azure Storage Account with File Shares (Server Message Block (SMB) protocol)
- identity sources:
  - Active Directory Domain Services (AD DS)
  - Microsoft Entra Kerberos

See the [Azure Files](/docs/auditor/10.9/configuration/azurefiles/overview.md) topic for additional
information.

## Exchange

Auditor supports monitoring the following Exchange Server versions:

- Microsoft Exchange Server 2019
- Microsoft Exchange Server 2016
- Microsoft Exchange Server 2013

See the [Exchange](/docs/auditor/10.9/configuration/exchange/overview.md) topic for additional information.

## File Servers

#### Dell Data Storage

Auditor supports monitoring the following device versions:

- Dell Data Storage (Unity XT, UnityVSA) running any of the following operating environment
versions:
    - 5.5.x
    - 5.4.x
    - 5.2.x
    - 5.0.x
    - 4.5.x
    - 4.4.x
- Dell VNX/VNXe/Celerra families
- Dell PowerStore family

:::note
Netwrix Auditor supports only Common Internet File System (CIFS) configuration.
:::

See the [Dell Data Storage](/docs/auditor/10.9/configuration/fileservers/delldatastorage/overview.md) topic for
additional information.

#### Dell Isilon/PowerScale

Auditor supports monitoring the following device versions:

- Dell Isilon/PowerScale versions 7.2 – 9.14

:::note
Netwrix Auditor supports only CIFS configuration.
:::

> **IMPORTANT:** Netwrix Auditor doesn't support auditing of the _System_ zone. Dell designates this zone for configuration access only. Store current data in other access zones.

See the [Dell Isilon/PowerScale](/docs/auditor/10.9/configuration/fileservers/dellisilon/overview.md) topic for
additional information.

#### Dell PowerStore, Dell PowerScale, and Hitachi through Netwrix Activity Monitor

The supported device versions are those that Netwrix Activity Monitor supports. See the
[Activity Monitor requirements](/docs/activitymonitor/10.2/requirements/activityagent/activityagent.md)
topic for details. Required Activity Monitor version: {/* TODO: Q2 minimum Activity Monitor version */}

See the [Netwrix Activity Monitor Items](/docs/auditor/10.9/configuration/fileservers/activitymonitor/overview.md)
topic for additional information.

#### NetApp Data ONTAP

Auditor supports monitoring the following device versions:

- Clustered-Mode
    - 9.0 – 9.19
    - 8.3

:::note
Netwrix Auditor supports only CIFS configuration.
:::

See the [NetApp Data ONTAP](/docs/auditor/10.9/configuration/fileservers/netappcmode/overview.md) topic for
additional information.

#### Nutanix

Auditor supports monitoring the following device versions:

- Files 3.6 - 5.4

See the [Nutanix](/docs/auditor/10.9/configuration/fileservers/nutanix/overview.md) topic for additional
information.

#### Qumulo

Auditor supports monitoring the following device versions:

- Core 3.3.5 - 6.x.x

See the [Qumulo](/docs/auditor/10.9/configuration/fileservers/qumulo/overview.md) topic for additional information.

#### Synology

Auditor supports monitoring the following device versions:

- DSM (DiskStation Manager) 7.0 - 7.4.1
- DSM 6.2.3

See the [Synology](/docs/auditor/10.9/configuration/fileservers/synology/overview.md) topic for additional
information.

#### Windows File Servers

Auditor supports monitoring the following operating system versions:

- Windows Server 2025
- Windows Server 2022
- Windows Server 2019
- Windows Server 2016
- Windows Server 2012 R2
- Windows Server 2012

- Windows 11
- Windows 10 (32 and 64-bit)
- Windows 8.1 (32 and 64-bit)
- Windows 7 (32 and 64-bit)

See the [Windows File Servers](/docs/auditor/10.9/configuration/fileservers/windows/overview.md) topic for
additional information.

## Group Policy

Auditor supports monitoring the following domain controller operating system versions:

- Windows Server 2025
- Windows Server 2022
- Windows Server 2019
- Windows Server 2016
- Windows Server 2012 R2
- Windows Server 2012

See the [Group Policy](/docs/auditor/10.9/configuration/grouppolicy/overview.md) topic for additional information.

## Logon Activity

Auditor supports monitoring the following domain controller operating system versions:

- Windows Server 2025
- Windows Server 2022
- Windows Server 2019
- Windows Server 2016
- Windows Server 2012 R2
- Windows Server 2012

See the [Logon Activity](/docs/auditor/10.9/configuration/logonactivity/overview.md) topic for additional
information.

## Microsoft 365

Exchange Online

Auditor supports monitoring the following versions:

- Exchange Online version provided within Microsoft Office 365
- Microsoft GCC (government community cloud) and GCC High

:::note
Netwrix Auditor doesn't support Department of Defense (DoD) tenant types.
:::

See the [Exchange Online](/docs/auditor/10.9/configuration/microsoft365/exchangeonline/overview.md) topic for
additional information.

Microsoft Entra ID (formerly Azure AD)

Auditor supports monitoring the following versions:

- Microsoft Entra ID version provided within Microsoft Office 365
- Microsoft GCC (government community cloud) and GCC High

:::note
Netwrix Auditor doesn't support DoD tenant types.
:::

See the
[Microsoft Entra ID (formerly Azure AD)](/docs/auditor/10.9/configuration/microsoft365/microsoftentraid/overview.md)
topic for additional information.

Microsoft Teams (MS Teams)

Auditor supports monitoring the following versions:

- Microsoft Entra ID version provided within Microsoft Office 365
- Microsoft GCC (government community cloud) and GCC High

:::note
Netwrix Auditor doesn't support DoD tenant types.
:::

See the [MS Teams](/docs/auditor/10.9/configuration/microsoft365/teams/overview.md) topic for additional
information.

SharePoint Online

Auditor supports monitoring the following versions:

- SharePoint Online version provided within Microsoft Office 365
- Microsoft GCC (government community cloud) and GCC High

:::note
Netwrix Auditor doesn't support DoD tenant types.
:::

See the [SharePoint Online](/docs/auditor/10.9/configuration/microsoft365/sharepointonline/overview.md) topic for
additional information.

## Network Devices

Cisco ASA Devices

Auditor supports monitoring the following device versions:

- ASA (Adaptive Security Appliance) 8 and above

See the [Configure Cisco ASA Devices](/docs/auditor/10.9/configuration/networkdevices/ciscoasa.md) topic for
additional information.

Cisco IOS Devices

Auditor supports monitoring the following device versions:

- IOS (Internetwork Operating System) 12, 15, 16, and 17

See the [Configure Cisco IOS Devices](/docs/auditor/10.9/configuration/networkdevices/ciscoios.md) topic for
additional information.

Cisco IOS XE Devices

Auditor supports monitoring the following device versions:

- IOS XE 17.3 (Amsterdam)

See the [Configure Cisco IOS XE Devices](/docs/auditor/10.9/configuration/networkdevices/ciscoiosxe.md) topic for
additional information.

Cisco NX-OS (Nexus) Devices

Auditor supports monitoring the following device versions:

- NX-OS 10.x

See the [Configure Cisco NX-OS (Nexus) Devices](/docs/auditor/10.9/configuration/networkdevices/cisconxos.md) topic
for additional information.

Cisco Meraki Dashboard

Auditor supports monitoring the following device versions:

- Netwrix recommends the latest version of the Meraki Dashboard

See the [Cisco Meraki Dashboard ](/docs/auditor/10.9/configuration/networkdevices/ciscomerakidashboard.md) topic for
additional information.

Cisco FTD

Auditor supports monitoring the following device versions:

- FTD (Firepower Threat Defense) 6.5

Fortinet FortiGate Devices

Auditor supports monitoring the following device versions:

- FortiOS 5.6 and above

See the [Configure Fortinet FortiGate Devices](/docs/auditor/10.9/configuration/networkdevices/fortinetfortigate.md)
topic for additional information.

HPE Aruba Devices

Auditor supports monitoring the following device versions:

- Aruba OS 6.46.4.x – 8.6.0.x (Mobility Master, Mobility Controller)

See the [Configure Pulse Secure Devices](/docs/auditor/10.9/configuration/networkdevices/pulsesecure.md) topic for
additional information.

Juniper Devices

Auditor supports monitoring the following device versions:

- vSRX with Junos OS 12.1, Junos OS 18.1, Junos OS 20.4R2
- vMX with Junos OS 17.1

See the [Configure Juniper Devices](/docs/auditor/10.9/configuration/networkdevices/juniper.md) topic for additional
information.

PaloAlto Devices

Auditor supports monitoring the following device versions:

- PAN-OS 7.0, 8.0, 9.0, 10.0

See the [Configure PaloAlto Devices](/docs/auditor/10.9/configuration/networkdevices/paloalto.md) topic for
additional information.

Pulse Secure Devices

Auditor supports monitoring the following device versions:

- 9.1R3 and above

See the [Configure Pulse Secure Devices](/docs/auditor/10.9/configuration/networkdevices/pulsesecure.md) topic for
additional information.

SonicWall Devices

Auditor supports monitoring the following device versions:

- WAF 2.0.0.x / SMA v9.x & v10.x
- NS 6.5.х.х with SonicOS 6.5.х and 7.0.x
- SMA 12.2

See the [Configure SonicWall Devices](/docs/auditor/10.9/configuration/networkdevices/sonicwall.md) topic for
additional information.

WatchGuard Firebox Devices

Auditor supports monitoring the following device versions:

- Fireware OS 12.x and above

See the [Configure WatchGuard Firebox Devices](/docs/auditor/10.9/configuration/networkdevices/watchguard.md) topic
for additional information.

## Oracle

Auditor supports monitoring the following versions:

- Database 12c On-Premise
- Database 18c On-Premise
- Database 19c On-Premise
- Database 21c On-Premise
- Database 23c On-Premise
- Oracle Database Cloud Service (Enterprise Edition)

See the [Oracle Database](/docs/auditor/10.9/configuration/oracle/overview.md) topic for additional information.

## SharePoint

Auditor supports monitoring the following versions:

- Microsoft SharePoint Server Subscription Edition
- Microsoft SharePoint Server 2019
- Microsoft SharePoint Server 2016
- Microsoft SharePoint Foundation 2013 and SharePoint Server 2013
- Microsoft SharePoint Foundation 2010 and SharePoint Server 2010

See the [SharePoint](/docs/auditor/10.9/configuration/sharepoint/overview.md) topic for additional information.

## SQL Server

Auditor supports monitoring the following versions:

- Microsoft SQL Server 2025
- Microsoft SQL Server 2022
- Microsoft SQL Server 2019
- Microsoft SQL Server 2017
- Microsoft SQL Server 2016
- Microsoft SQL Server 2014
- Microsoft SQL Server 2012

:::note
Netwrix Auditor doesn't support Linux-based versions.
:::

See the [SQL Server](/docs/auditor/10.9/configuration/sqlserver/overview.md) topic for additional information.

## User Activity

Auditor supports monitoring the following versions:

- Windows Server 2025
- Windows Server 2022
- Windows Server 2019
- Windows Server 2016

- Windows 11
- Windows 10 (32 and 64-bit)

User Activity data source can support around 300 targets with one user session per target without
scalability issues:

- Depending on user activity density, the number may be higher for servers and lower for workstations.
- 50-100 concurrent sessions per terminal server.

Netwrix recommends User Activity auditing only for sensitive or critical infrastructure areas. Applicable usage scenarios
include:

- Terminal servers where users can log in from external locations
- Areas accessible by contractor personnel
- Servers with sensitive information
- Sessions with elevated privileges

See the [User Activity](/docs/auditor/10.9/configuration/useractivity/overview.md) topic for additional information.

## VMware Servers

Auditor supports monitoring the following versions:

- VMware ESX/ESXi: 6.0 – 6.7, 7.0, 8.0
- VMware vCenter Server: 6.0 – 6.7, 7.0, 8.0

See the [VMware](/docs/auditor/10.9/configuration/vmware/overview.md) topic for additional information.

## Windows Servers

Windows Servers & Desktops

Auditor supports monitoring the following operating system versions:

- Windows Server 2025
- Windows Server 2022
- Windows Server 2019
- Windows Server 2016

- Windows 11
- Windows 10 (32 and 64-bit)

DNS & DHCP

Auditor supports monitoring the following operating system versions:

- Windows Server 2025
- Windows Server 2022
- Windows Server 2019
- Windows Server 2016

Internet Information Services (IIS)

Auditor supports monitoring the following operating system versions:

- IIS 7.0 and above.

See the [Windows Server](/docs/auditor/10.9/configuration/windowsserver/overview.md) topic for additional
information.

## Netwrix Integration API

In addition to the data sources the product monitors, Auditor supports technology integrations
that use its API. Download free add-ons from
[Netwrix Auditor Add-on Store](https://www.netwrix.com/netwrix_addons.html) to add activity from
other systems and applications to your audit trails.

Add-ons are also available to export the data that Auditor collects to other systems (e.g., ArcSight and ServiceNow).

See the [Integration API](/docs/auditor/10.9/integrations/api/overview.md) topic for additional information.
