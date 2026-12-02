---
title: "Server Functionality"
description: "Log in to the Endpoint Protector server over HTTPS, use the Configuration Wizard, and review the dashboard, system status, and effective rights."
sidebar_position: 20
---

# Server Functionality

After the Endpoint Protector Hardware or Virtual Appliance setup is complete, access the User Interface from the assigned IP address.

Use your assigned Appliance IP address, for example, `https://192.168.0.201`.

:::note
Always use the IP address with HTTPS (Hypertext Transfer Protocol Secure).
:::


Use the default login credentials for the root account. To obtain the password, submit a support
ticket through the
[Netwrix Customer Portal](https://www.netwrix.com/sign_in.html?rf=my_products.html).

To configure settings or create administrators, see [System Configuration](/docs/endpointprotector/admin/systemconfiguration/overview.md).

![Page for default login credentials for the root account](serverlogin.webp)

## Configuration Wizard

The Conﬁguration Wizard provides you with several steps to deﬁne basic settings. These include
setting up the Server Time Zone, importing Licenses, Server Update or uploading Oﬄine Patches,
Global device rights, E-mail Server settings, Main Administrator details, etc. You can change these
settings at any time.

The Conﬁguration Wizard is available only if you have never conﬁgured the basic settings for
Endpoint Protector.

As an additional security measure, the session times out after 300 seconds (5 minutes) of
inactivity. If you aren't active for this amount of time, a notification appears indicating the session will expire,
and Endpoint Protector logs you out unless you select to continue the session.

:::note
You can customize the session timeout and timeout counter in [System Configuration](/docs/endpointprotector/admin/systemconfiguration/overview.md).
:::


![The Conﬁguration Wizard provides you with several steps to deﬁne basic settings](configwizard.webp)

## General Dashboard

In this section, you can view general information as graphics and charts related to the most
important activities Endpoint Protector logs.

You will view more speciﬁc dashboards on the Device Control, Content Aware Protection and eDiscovery
sections.

![View general information as graphics and charts related to the most important activities](dashboard.webp)

## System Status

In this section, you can view general information about the system’s functionality, alerts, and backup
status.

![View general information of the system’s functionality, alerts, and backup status](systemstatus.webp)

From the System Functionality section, you can enable Endpoint Protector or specific
modules (Device Control, Content Aware Protection, or eDiscovery).

![Enable EPP , as well as just speciﬁc modules](systemfunctionality.webp)

From the System Status subsection, you can enable the HDD Disk Space and Log Rotation.

:::note
If you enable this setting, when the Server’s disk space reaches a certain percentage
(starting from 50% up to 90%), new logs automatically overwrite the old ones.
:::


![Enable the HDD Disk Space and Log Rotation.](diskspace.webp)

From the System Alerts subsection, you can enable important alerts notifying the expiration of the
APNS Certiﬁcate, Updates, and Support or Passwords.

![Enable important alerts ](systemalerts.webp)

From the System Backup subsection, you can enable the System Backup.

![Enable the System Backup](systembackup.webp)


## Effective Rights

In this section you can view applied Device Control or Content Aware Protection policies.
Based on the options you select from the Effective Rights Criteria form, you can view information
based on rights, users, computers, device types, speciﬁc devices, report type (PDF or XLS),
including Outside Hours and Outside Network Policies, and more.

After Endpoint Protector generates the report, you can download or delete it from the Actions
column.
