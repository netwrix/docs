---
title: "Password rotation methods"
description: "Compare how Privilege Secure rotates passwords for Standard, Internal, and Service accounts, and which toolbar button starts each rotation."
sidebar_position: 30
---

# Password rotation methods

How an account rotates depends on its **Managed Type** and its **Method**. The **Credentials** page shows both columns. See [Credentials](/docs/privilegesecure/26.12/admin/credentials/overview.md).

## Rotation by account type

| Managed type | Dependencies | Method | How the password rotates |
| --- | --- | --- | --- |
| **Standard** | None | **Automatic** | Privilege Secure rotates the password on the platform's schedule. Select **Rotate PW Now** to rotate it now. |
| **Standard** | None | **Manual** | You update the password on the resource and in Privilege Secure. |
| **Standard** | None | **Not Managed** | Privilege Secure has never stored a password. Select **Manage** first. |
| **Internal** | None | **Automatic** | Privilege Secure rotates the password on the platform's schedule. Select **Rotate PW Now** to rotate it now. |
| **Internal** | None | **Manual** | You update the password on the resource and in Privilege Secure. |
| **Service** | One or more | **Manual** | Rotation starts from **Service Account Details**, because services and scheduled tasks must receive the new password. |
| **Service** | One or more | **Not Managed** | Privilege Secure has never stored a password. Rotate from **Service Account Details**. |

After you rotate a Not Managed Service account from **Service Account Details**, the account is managed. Its method is **Manual**, because any account with dependents shows the method **Manual**.

## Standard accounts

A Standard account is a local or domain user account, including the managed users that activity sessions create. For an Automatic account, the platform's **Scheduled Change Policy** sets the rotation schedule, unless a [credential policy override](/docs/privilegesecure/26.12/admin/credentials/policy-overrides.md) applies. See [Schedule policies](/docs/privilegesecure/26.12/resources/platforms/schedule-policies.md).

## Internal accounts

Privilege Secure itself uses an Internal account, which has no dependencies. Internal accounts rotate on the primary domain controller (PDC) of the domain. Privilege Secure finds the PDC through the DNS SRV record `_ldap._tcp.pdc._msdcs.<domain>`. If that lookup fails, Privilege Secure records a warning in the rotation job's action log (open it with **View Logs** on the **Events** page) and uses the domain name as the target instead.

{/* TODO verify: what happens when the DNS lookup finds the PDC but the PDC can't be reached. The scripts show no handling specific to that case, and the outcome depends on the environment. */}

To manage an Internal account, see [Manage internal service accounts](/docs/privilegesecure/26.12/admin/credentials/internal-service-accounts.md).

## Service accounts

A Service account is a local or domain account that one or more Windows services or scheduled tasks use. Internal accounts that have dependencies also show as Service. The **Dependents** column shows how many. A Service account rotates from the **Account Dependencies** dialog, which you open with **Service Account Details** on the **Credentials** page. The dialog updates each dependent after the password changes. See [Rotate service accounts and their dependencies](/docs/privilegesecure/26.12/admin/credentials/service-account-dependencies.md).

To rotate a Service account, use the **Account Dependencies** dialog. Privilege Secure keeps the account's password stable for its dependents:

- The scheduled rotation job is turned off for any account with dependents, whatever its platform schedule.
- **Rotate on Session Start** and **Rotate on Session End** don't run for the account.
- **Manage**, **Rotate PW Now**, and **Session PW Options** on the **Credentials** toolbar are disabled for the row.
- A credential-based access policy can't include the account.

To manage a privileged account, such as the built-in domain Administrator, with the other account types, move its services and scheduled tasks to another account first. See [Give approval-gated access to a privileged account](/docs/privilegesecure/26.12/admin/credentials/manage-credentials.md#give-approval-gated-access-to-a-privileged-account).

## Rotation rules

- A rotation doesn't run while a session on the account is active. See [Manage, rotate, and verify credentials](/docs/privilegesecure/26.12/admin/credentials/manage-credentials.md).
- **Rotate on Session Start** and **Rotate on Session End** rotate an account around its sessions. See [Manage, rotate, and verify credentials](/docs/privilegesecure/26.12/admin/credentials/manage-credentials.md#set-the-session-password-options).
- Privilege Secure keeps a limited password history for each managed account. See [View passwords and password history](/docs/privilegesecure/26.12/admin/credentials/password-history.md).
