---
title: "Server Functionality"
description: "Log in to the Endpoint Protector server, run the Configuration Wizard, check system status, apply software and security updates, and view effective rights."
sidebar_position: 20
---

# Server Functionality

After the Endpoint Protector Hardware or Virtual Appliance setup is complete, access the User
Interface from the assigned IP address. For more information, refer to the dedicated chapter [Configuring EPP Server IP](/docs/endpointprotector/admin/appliance.md#ip-configuration).

:::note
Always use the IP address with HTTPS (Hypertext Transfer Protocol Secure).
:::

Use the default login credentials for the root account. To obtain the password, submit a support
ticket through the
[Netwrix Customer Portal](https://www.netwrix.com/sign_in.html?rf=my_products.html).

For detailed information on settings change or creating additional administrators, refer to the
[System Configuration](/docs/endpointprotector/admin/systemconfiguration/overview.md) topic.

![Page for default login credentials for the root account](login.webp)

## Configuration Wizard

The Conﬁguration Wizard has several steps to deﬁne basic settings. These include
setting up the Server Time Zone, importing Licenses, Server Update or uploading Oﬄine Patches,
Global device rights, E-mail Server settings, Main Administrator details, etc. You can change these
settings at any time.

The Conﬁguration Wizard is available only if no one has conﬁgured the basic settings for Endpoint
Protector yet.

As an additional security measure, Endpoint Protector ends the session after 300 seconds (5 minutes)
of inactivity. If you aren't active for this amount of time, Endpoint Protector notiﬁes you that the
session will expire and logs you out unless you select to continue the session.

:::note
You can customize the session timeout and timeout counter from the
[System Configuration](/docs/endpointprotector/admin/systemconfiguration/overview.md) topic.
:::


![The Conﬁguration Wizard provides you with several steps to deﬁne basic settings](configwizard.webp)

## General Dashboard

In this section, you can view general information as graphics and charts related to the most
important activities logged by Endpoint Protector.

The Device Control, Content Aware Protection, and eDiscovery sections have more speciﬁc
dashboards.

![View general information as graphics and charts related to the most important activities](general.webp)

## System Status

In this section you can view general information of the system’s functionality, alerts, and backup
status.

![View general information of the system’s functionality, alerts, and backup status](systemstatus.webp)

From the System Functionality section, you can enable Endpoint Protector, as well as specific
modules (Device Control, Content Aware Protection, or eDiscovery).

![Enable EPP , as well as just speciﬁc modules](systemfunctionality.webp)

From the System Status subsection, you can enable the HDD Disk Space and Log Rotation.

:::note
If you enable this setting, when the Server’s disk space reaches a certain percentage
(starting from 50% up to 90%), new logs automatically overwrite the old ones.
:::


![Enable the HDD Disk Space and Log Rotation.](diskspace.webp)

From the System Alerts subsection, you can enable the **Update and Support** and **Password Expiration** alerts.

![Enable important alerts ](systemalerts.webp)

From the System Backup subsection, you can enable the System Backup.

![Enable the System Backup](systembackup.webp)

## Server Update

From this section, you can apply Endpoint Protector Server Offline Patches and backend security updates. The full procedure, including prerequisites and troubleshooting, is in [Update the EPP Server](/docs/endpointprotector/install/update.md).

![Check and apply the latest security and  Server updates](ServerUpdatePage.png)

### Software Update

Use the Offline Patch upload option to select the Offline Patches from your computer and install them. See [Software Update](/docs/endpointprotector/install/update.md#software-update).

### Security Updates

Use this section to check and apply backend security updates. See [Security Updates](/docs/endpointprotector/install/update.md#security-updates).

## Effective Rights

In this section you can view applied Device Control or Content Aware Protection policies.
Based on the options you select from the Effective Rights Criteria form, you can view information
based on rights, users, computers, device types, speciﬁc devices, report type (PDF or XLS),
including Outside Hours and Outside Network Policies, and more.

After Endpoint Protector generates the report, you can download or delete it from the Actions column.
