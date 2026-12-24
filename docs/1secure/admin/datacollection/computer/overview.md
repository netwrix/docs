---
title: "Computer Auditing"
description: "Plan the data collection account for a Computer source in 1Secure, including the required policies, Read permissions, and gMSA support."
sidebar_position: 60
---

# Computer Auditing

Before adding a Computer source, plan for the account that will be used for data collection. You
will provide this account when adding the source.

## Required permissions on the Netwrix Cloud Agent host

The data collecting account must be a member of the local Administrators group on the computer where
Netwrix Cloud Agent is installed. This requirement applies to both regular domain accounts and group
Managed Service Accounts (gMSA).

:::warning
Without this membership, 1Secure can't collect State-in-Time data from your file servers.
:::

For example, to add the `MYDOMAIN\svc-1secure` account, run the following PowerShell command as an
administrator on the Netwrix Cloud Agent host:

```powershell
Add-LocalGroupMember -Group "Administrators" -Member "MYDOMAIN\svc-1secure"
```

For a gMSA, add `$` to the end of the account name, for example, `MYDOMAIN\ncagmsa$`.

## Required permissions on the monitored computer

Data Collection Accounts should meet the following policies and permissions:

- The \_**\_Manage auditing and security log\_\_**and Backup files and directories policies must be
  defined for this account. See the
  [Configure the Manage Auditing and Security Log Policy](/docs/1secure/admin/datacollection/activedirectoryauditing/manageauditingsecuritylog.md)
  and [Configure the Back up Files and Directories Policy](/docs/1secure/admin/datacollection/computer/backupfilesdirectories.md) topics for
  additional information.
- The **Read** share permission on the audited shared folders.
- The **Read** NTFS permission on all objects in the audited folders.

:::note
To use network traffic compression, the data collecting account on the target server must be a member of the local Administrators group.
:::


## Use a gMSA

You can also use a gMSA as a data collecting account. The gMSA must meet all the requirements on this
page, including membership in the local Administrators group on the Netwrix Cloud Agent host. For more
information on gMSA, see the following:

- [Using Group Managed Service Account (gMSA)](/docs/1secure/admin/datacollection/gmsa.md)

- Microsoft article:
  [Group Managed Service Accounts Overview](https://docs.microsoft.com/en-us/windows-server/security/group-managed-service-accounts/group-managed-service-accounts-overview)
