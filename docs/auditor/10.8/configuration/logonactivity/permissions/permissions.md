---
title: "Permissions for Logon Activity Auditing"
description: "Choose the domain account for Logon Activity data collection in Netwrix Auditor and set up minimum rights, including privileges and registry key permissions."
sidebar_position: 10
---

# Permissions for Logon Activity Auditing

Before creating a monitoring plan to audit the Logon Activity in your domain, determine
the domain account for data collection.

When selecting the domain account, consider the following:

- If network traffic compression is enabled, the account must belong to the Domain Admins group.
- If network traffic compression is disabled, the account can belong to the Domain Admins group or be a non-administrative account configured with minimum rights (see [Configure Account to Collect Logon Activity](#configure-account-to-collect-logon-activity)).
- For the data collection account, use a different account than the one Auditor uses to access the database.
- If you use a group Managed Service Account (gMSA), the data collection account must be a member of the local Administrators group on the Netwrix Auditor host.

## Configure Account to Collect Logon Activity

This section explains how to configure an account to collect Logon Activity with
minimum rights. These instructions apply only if you disable network traffic compression in the
monitoring plan and don't want to automatically adjust audit settings.

**NOTE:** If the account is a member of the Domain Admins group, you can skip these steps.

**Step 1 –** Create a domain user with the following privileges:

- Back up files and directories. See the
   [Configure the Back up Files and Directories Policy](/docs/auditor/10.8/configuration/fileservers/windows/configuration.md)
  topic for additional information.
- Access this computer from the network. See the
  [Configure Access this computer from the network Policy](/docs/auditor/10.8/configuration/logonactivity/permissions/networkaccess.md) topic for additional information.
- Manage auditing and security log. See the
  [Configure the Manage Auditing and Security Log Policy](/docs/auditor/10.8/configuration/activedirectory/permissions.md#configure-the-manage-auditing-and-security-log-policy)
  topic for additional information.

**Step 2 –** Grant the _Read_ permission on the following registry keys to this user:

- `HKEY_LOCAL_MACHINE\SYSTEM\CurrentControlSet\Control\SecurePipeServers\winreg`
- `HKEY_LOCAL_MACHINE\SYSTEM\CurrentControlSet\Services\EventLog\Security`

See the
[Assign Permission To Read the Registry Key](/docs/auditor/10.8/configuration/windowsserver/permissions.md#assign-permission-to-read-the-registry-key)
topic for instructions on using Registry Editor to assign permissions.

  
