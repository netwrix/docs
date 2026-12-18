---
title: "Service accounts"
description: "Find the service account each platform needs, and add, edit, or delete the service accounts that Privilege Secure uses to manage resources."
sidebar_position: 10
---

# Service accounts

A service account is the credential that Privilege Secure uses to connect to a resource, directory, or database and manage its accounts. Each resource, domain, database, and Microsoft Entra ID tenant uses one service account. This page lists what each platform needs and how to add one.

Open the list from **Configuration** > **Service Accounts** in the left navigation.

## Service account requirements by platform

Each platform needs different permissions. The permissions are the minimum the service account must hold on the target. For the full list, see [Target environments](/docs/privilegesecure/26.12/requirements/target-environments.md).

| Platform | Account the service account represents | Notes |
| --- | --- | --- |
| Active Directory | A domain account in the Domain Administrators group of the target domains. | Set **Domain** and **Username**. See [Active Directory permissions](#active-directory-permissions). |
| Windows | A domain account, or a local account in the local Administrators group on each server or desktop. | A server outside a domain can reject remote PowerShell. See [Target environments](/docs/privilegesecure/26.12/requirements/target-environments.md). |
| Linux | A local account on each server, or a central domain account for hosts bridged to Active Directory. The account is root, or has delegated sudo permissions. | Authenticate with a password, an SSH certificate, or both. For a least-privilege account, see [Configure a least-privilege sudoers policy for Linux and BSD](/docs/privilegesecure/26.12/configuration/service-accounts/linux-bsd-sudoers.md). Azure Linux resources need extra preparation. See [Prepare an Azure Linux resource](/docs/privilegesecure/26.12/configuration/service-accounts/prepare-azure-linux.md). |
| Cisco | An account with Level 15 Privileged EXEC access, or a lower-level account with an **Enable Password** that raises it to Privileged EXEC mode. | The form requires **Enable Password** for every Cisco service account. |
| Microsoft Entra ID | An app registration with Microsoft Graph application permissions and Entra roles. | Enter the application ID and secret. See [Register an app in Microsoft Entra ID](/docs/privilegesecure/26.12/configuration/service-accounts/entra-id-app-registration.md). |
| Microsoft SQL Server | An account with `sysadmin` privileges. | See the SQL Server note after this table. |
| Oracle | An account with `SYSDBA` privileges. | |
| BSD | A local account on each host with `sudo` rights to run the user, group, and sudoers management commands, such as `pw`. This is effectively root access through `sudo`. For a narrower policy, see [Configure a least-privilege sudoers policy for Linux and BSD](/docs/privilegesecure/26.12/configuration/service-accounts/linux-bsd-sudoers.md). | The Add form doesn't offer **Elevation Command** for BSD, so Privilege Secure runs the commands with `sudo`. |
| Palo Alto PAN-OS | A PAN-OS administrator account whose admin role profile enables the XML API for configuration, operational requests, and commit. | Privilege Secure reads and changes administrator accounts through the PAN-OS XML API over HTTPS, using the username and password of this account. |

:::note
If a Cisco device has both an enable secret and an enable password, enter the enable secret in **Enable Password**. Cisco IOS ignores the enable password when an enable secret is set. Privilege Secure sends `enable` and answers the password prompt with this value, and skips that step when the device goes straight to the privileged prompt.
:::

:::note
Before 26.07.3, SQL Server actions for a domain user created a local SQL login. From 26.07.3, they create a Windows authentication login named `DOMAIN\username`, and the disable and role-change actions look the login up by that name. The service account setup doesn't change: it still needs `sysadmin` privileges.
:::

## Active Directory permissions

The documented requirement for an Active Directory service account is membership in Domain Admins. The setup wizard checks this for the first domain and stops with "User `<username>` is not a member of Domain Admins" if the account isn't a member.

{/* TODO verify: whether Netwrix supports a delegated (non-Domain Admins) service account for a domain added after setup, used only to manage existing accounts. The console doesn't run the Domain Admins check when you add a domain from the Resources page. */}

### Rights each operation uses

Privilege Secure changes domain accounts with the Active Directory module for Windows PowerShell. It connects to a domain controller through Active Directory Web Services on TCP port 9389. See [Ports](/docs/privilegesecure/26.12/requirements/ports.md). The table lists the operations and the Active Directory rights they use on the objects that Privilege Secure manages. Membership in Domain Admins is the documented way to grant these rights.

| Operation | When it runs | Active Directory right |
| --- | --- | --- |
| Read users, groups, and computers | Domain synchronization | Read access to the objects and their attributes |
| Reset a password | Rotation, **Rotate PW Now**, and rotation around a session | **Reset password** on the user objects, and read `pwdLastSet` |
| Enable or disable an account | Start and end of a session | Write `userAccountControl` on the user objects |
| Add or remove a group member | Activities that add the account to a group | Write **Members** on the groups |
| Create or delete an account | Activities with **Create Account** or **Delete After Use** | Create and delete user objects in the target organizational unit (OU) |

For example, to rotate the passwords of existing accounts in one OU, a delegated account needs **Reset password** and the right to read and write `userAccountControl` on the user objects in that OU. It needs no rights to create users or to change groups.

{/* TODO verify: test a delegated service account with only these rights for domain sync, Manage, Rotate PW Now, Verify PW, and a credential-release session. */}

:::warning
Delegated rights on an OU don't reach protected accounts. Active Directory protects the members of groups such as Domain Admins, Enterprise Admins, Schema Admins, and Administrators, and the built-in Administrator account. Every hour it replaces their permissions with the permissions of the AdminSDHolder object. A delegated service account can't reset their passwords unless the AdminSDHolder object grants it the right. See [Protected accounts and groups in Active Directory](https://learn.microsoft.com/en-us/windows-server/identity/ad-ds/plan/security-best-practices/appendix-c--protected-accounts-and-groups-in-active-directory).
:::

## Add a service account

1. Select **Configuration** > **Service Accounts**.
1. Click the **+** button above the list. The tooltip reads **Add Service account**.
1. Enter a name in **Enter Service Account Name**, for example `svc-ad-sync`.
1. Enter a **Description**.
1. Select the **Platform**. The default is **None Specified**.
1. Enter the **Domain** and **Username**\*.
1. Enter the **Password**\*. Select the eye icon to show the value you typed.
1. To check the credential out of a vault, select a **Vault Connector**. The list holds `<none>` and one entry for each integration connector.
1. Click **Save**.

The account appears in the list. Select a name in the list to see and edit the details. Click **Save** to keep an edit, or **Cancel** to discard it.

![The Add Service account form with the Platform list open.](/images/privilegesecure/26.12/configuration/service-account-add-form.webp)

## Service account fields

| Field | Applies to | Description |
| --- | --- | --- |
| **Name** | All | The name shown in the list. |
| **Description** | All | A description of the account. |
| **Platform** | All | **None Specified**, **Active Directory**, **BSD**, **Cisco**, **Entra ID**, **Linux**, **Microsoft SQL Server**, **Oracle**, or **Palo Alto PanOS**. |
| **Domain** | All except Entra ID | The domain of the account. |
| **Username** | All except Entra ID | The account name. |
| **Password** | All except Entra ID | The account password. |
| **Vault Connector** | All | The integration connector that supplies the credential. See [Vault connectors](/docs/privilegesecure/26.12/integrations/vaults/vault-connectors.md). |
| **App ID** | Entra ID | The application (client) ID of the app registration. |
| **App Secret** | Entra ID | The client secret of the app registration. |
| **Elevation Command** | Linux | The command that raises the account's privileges on the host, such as `sudo`, `pbrun`, `pmrun`, or `dzdo`. |
| **Authentication Method** | Linux and Cisco | **Password**, **SSH Certificate**, or **SSH Certificate and Password**. |
| **Private Key** and **SSH Passphrase** | Linux and Cisco with an SSH certificate method | The key and passphrase for certificate authentication. |
| **Enable Password** | Cisco, required | Raises the account to `Privileged EXEC` mode. The account can be any Cisco user at privilege level 1 to 15. Release 26.07.1 and later support Cisco devices that are configured with both an enable secret and an enable password. |
| **Address**, **Safe**, and **Folder** | CyberArk vault connector | The CyberArk address, and the safe and folder that hold the login account. |
| **Library** | HashiCorp vault connector | The library that holds the login account. |

## Delete a service account

Point to the account in the list and click the trash icon. Confirm the deletion.

Check which resources use the account first. Use **Change Service Account** on the **Resources** page to move them to another account.

## Managed service accounts

Privilege Secure can also manage a service account. A chip on the account shows **Service Account is Managed by Netwrix Privilege Secure**. See [Credentials](/docs/privilegesecure/26.12/admin/credentials/overview.md).
