---
title: "Manage, rotate, and verify credentials"
description: "Manage accounts in Privilege Secure, rotate passwords, verify them, set session password options, and give approval-gated access to privileged accounts."
sidebar_position: 20
---

# Manage, rotate, and verify credentials

Use the **Credentials** page to bring an account under Privilege Secure management, rotate its password, and verify that the stored password still works. For the columns and filters, see [Credentials](/docs/privilegesecure/26.12/admin/credentials/overview.md).

## Toolbar buttons and row states

The toolbar buttons stay disabled until you select a row. The selected row decides which buttons are enabled.

| Selected row | Enabled buttons |
| --- | --- |
| **Not Managed**, managed type **Standard** or **Internal** | **Manage** |
| **Managed**, managed type **Standard**, method **Automatic** | **Unmanage**, **Rotate PW Now**, **Verify PW**, **PW History**, **Session PW Options** |
| **Managed**, managed type **Standard**, method **Manual** | **Unmanage**, **Verify PW**, **PW History** |
| **Managed**, managed type **Internal**, method **Automatic** or **Manual** | **Unmanage**, **Rotate PW Now**, **Verify PW** |
| **Not Managed**, managed type **Service** | **Service Account Details** |
| **Managed**, managed type **Service** | **Unmanage**, **Service Account Details**, **Verify PW**, **PW History** |

A button also needs the role permission for its action. **PW History** isn't available for Internal accounts. **Session PW Options** is available only for accounts with method **Automatic**, and not for accounts on Cisco, website, secret vault, Microsoft SQL Server, or Oracle platforms.

**PW History** works on one managed row at a time. See [View passwords and password history](/docs/privilegesecure/26.12/admin/credentials/password-history.md).

### When Manage is unavailable

On the **Credentials** page, **Manage** stays disabled when any of these is true:

- Your role doesn't have the **[C] Manage** permission.
- A selected row has managed type **Service**. The account has one or more dependents.
- Every selected row is already managed.

Group membership doesn't change this. Members of Domain Admins, Enterprise Admins, or Schema Admins, and the built-in domain Administrator, follow the same rules as any other account. Privileged accounts often run Windows services or scheduled tasks, so a host scan records dependents for them and their managed type becomes **Service**. Check the **Dependents** column of the row.

What you can do instead:

- For a **Service** account, select **Service Account Details** and rotate the account from the **Account Dependencies** dialog. See [Rotate service accounts and their dependencies](/docs/privilegesecure/26.12/admin/credentials/service-account-dependencies.md).
- To manage the account like any other account, move its services and scheduled tasks to another account, and then scan the resources again. When **Dependents** shows 0, the managed type changes to **Standard** and **Manage** is available. See [Give approval-gated access to a privileged account](#give-approval-gated-access-to-a-privileged-account).
- If you selected several rows, clear the **Service** rows from the selection.

The **Users** tab of a domain or resource adds one more rule. **Manage** is disabled there when every selected account has a Privilege Secure role, is already managed, or has dependents. See [Domains](/docs/privilegesecure/26.12/resources/domains.md).

## Prerequisites

- The account appears on the **Credentials** page.
- You're an Administrator, or you hold a custom role with the **Credentials** target and the permission for the action: **[C] Manage**, **[C] Unmanage**, **[C] Schedule Rotation** (Rotate PW Now), or **[C] Verify**. See [Create a custom role](/docs/privilegesecure/26.12/admin/roles/custom-roles.md).

## Manage an account

1. In the left navigation, select **Credentials**.
2. Select the row of a **Not Managed** account. For example, select the `<local-admin>` account on `<server-name>`.
3. Select **Manage**.
4. In the **Manage Account** window, wait for Privilege Secure to search for a matching user.
5. When it lists the account under **Found matching user:** or **Credentials:**, select **Automatic** or **Manual**.

Select **Cancel** to close the window without changes. If no match exists, the window shows **No matching user found.**

The row's **Method** changes to **Automatic** or **Manual**. Both choices are available for Standard and Internal accounts.

For an Internal account, a dialog searches for a matching user. See [Manage internal service accounts](/docs/privilegesecure/26.12/admin/credentials/internal-service-accounts.md).

![The Manage Account dialog for a Standard account, with the Automatic, Manual, and Cancel buttons.](/images/privilegesecure/26.12/admin/manage-account-dialog.webp)

To stop managing an account, select its row, and then select **Unmanage**.

### Passwords of manually managed accounts

For a manually managed account, the **Set Password for Credential** window records the account's password in Privilege Secure. It doesn't change the password on the resource, so change it there first. Administrators and users who hold the **[C] Manage** permission can set the password.

When you manage an account as **Manual**, the **Set Password for Credential** window opens for it. To set the password again later, select the **Set Password** icon (a wrench) beside the account name. It appears in the **Account** column on the **Credentials** page and in the **User Name** column on the **Users** tab of a resource. It appears only for Standard accounts with method **Manual**. The toolbar has no Set Password button.

## Rotate an account

1. Select the row of a **Managed** account with method **Automatic**, or an **Internal** account with method **Manual**.
2. Select **Rotate PW Now**.

Privilege Secure schedules a rotation job that runs right away. The console shows a message such as **1 credential rotation scheduled.** If it schedules only some of the selected accounts, the message reads, for example, **1/2 rotations scheduled.** When the job changes the password on the resource, Privilege Secure stores the new value, and **Password Changed**, **Age**, and **Next Change** update. The list refreshes every 5 seconds, so the row updates after the job finishes. How long the job takes depends on the resource.

For example, rotate `<local-admin>` on `<server-name>` after a person who knew the password leaves the team.

Automatic accounts also rotate on the schedule of their platform or [credential policy override](/docs/privilegesecure/26.12/admin/credentials/policy-overrides.md).

:::note
A rotation doesn't run while a session on the account is active. This applies to manual and scheduled rotation. The console doesn't block the **Rotate PW Now** button. The rotation job stops, marks the rotation as failed, and logs that it aborted because the account has active sessions. Wait until the session ends, then select **Rotate PW Now** again.
:::

To rotate a service account that services or scheduled tasks use, see [Rotate service accounts and their dependencies](/docs/privilegesecure/26.12/admin/credentials/service-account-dependencies.md). Internal accounts rotate on the primary domain controller (PDC). See [Password rotation methods](/docs/privilegesecure/26.12/admin/credentials/rotation-methods.md).

## Verify an account

1. Select the row of a managed account.
2. Select **Verify PW**.

Privilege Secure checks that the password on the resource matches the stored password. The **Status** and **Last Checked** columns update. For the status values, see [Credentials](/docs/privilegesecure/26.12/admin/credentials/overview.md).

For example, verify `<local-admin>` after someone reports a failed sign-in. **Status** shows **Verified** when the passwords match.

## Set the session password options

The session password options decide what happens to a managed account's password and state around a session:

| Option | Effect |
| --- | --- |
| **Rotate on Session Start** | Changes the password when a session checks the account out. |
| **Rotate on Session End** | Changes the password when the session releases the account. |
| **Keep Enabled (Credential Release only)** | Leaves the account enabled after a credential release. When cleared, Privilege Secure disables the account after the release. |

A newly managed account has **Rotate on Session Start** and **Rotate on Session End** selected and **Keep Enabled** cleared.

The rotate options apply only to accounts with method **Automatic** and no dependents. Privilege Secure doesn't rotate an account with dependents at the start or end of a session. The session's action log records "Not triggering password rotation for service account" instead. When several credential-release sessions use the same account at once, only the first session rotates the password at the start. At the end, the account is rotated and disabled only when the last of those sessions ends.

Privilege Secure also changes the state of a managed account around a session. In a resource-based session, the account is enabled when the session starts and disabled when it ends. In a credential-release session, the account is disabled again after the release by default.

You can set the options on the **Credentials** page or on the **Users** tab of the resource, domain, or database that holds the account.

1. In the left navigation, select **Credentials**.
2. Select the rows of one or more managed accounts with method **Automatic**.
3. Select **Session PW Options**.
4. Select the options you need:
   - **Rotate on Session Start**
   - **Rotate on Session End**
   - **Keep Enabled (Credential Release only)**
5. Select **Okay**.

With one row selected, the dialog shows the account's current options. With several rows selected, it starts from the defaults, and your choices replace the options of every selected account. If the change fails, the console shows "Could not modify session PW options".

The **Rotate Start | End** and **Keep Enabled** columns then show the options. For example, an account with both rotate options selected and **Keep Enabled** cleared shows **Yes | Yes** and **No**.

To set the options from a resource instead, open the resource, domain, or database, select the **Users** tab, select the account, and select **Session PW Options**.

![The Session PW Options dialog with Rotate on Session Start, Rotate on Session End, and Keep Enabled options.](/images/privilegesecure/26.12/admin/password-reset-options-dialog.webp)

:::note
These options belong to the account on the resource. You can't set them for each requesting user.
:::

{/* TODO verify: whether the built-in domain Administrator is left enabled after a credential release on a domain resource when Keep Enabled is cleared. The built-in account check runs only when the session has a host, and it compares the account name with the Built-in Account of the Active Directory platform. */}

When the last credential-release session that uses the account ends, Privilege Secure disables the account. It doesn't disable a vaulted account or the built-in administrator account of a server. With **Keep Enabled** selected, it leaves the account enabled instead. To keep any other account enabled, including the built-in domain Administrator, select **Keep Enabled**. **Keep Enabled** is cleared by default, so the account is disabled after the release. Privilege Secure reads the setting only for credential-release sessions, so it has no effect on resource-based sessions.

## Give approval-gated access to a privileged account

Use a credential-based access policy to give audited, approval-gated access to a privileged account, such as the built-in domain Administrator. Users request the account, an approver approves the request, and Privilege Secure records the session.

The account's managed type decides what's possible:

| Managed type | Credential-based policy | Rotation | Disabled after a release |
| --- | --- | --- | --- |
| **Service** (one or more dependents) | Can't be added. The **Add Credentials** window lists only managed accounts without dependents. | Only from **Service Account Details**. No scheduled rotation, no rotation around sessions, and **Rotate PW Now** on the toolbar is disabled. | Not applicable, because no credential-release session uses the account. |
| **Standard**, method **Manual** | Can be added. | You change the password on the resource, then record it in Privilege Secure. | Yes, except the built-in administrator account of a server. **Session PW Options** isn't available for method **Manual**, so **Keep Enabled** stays cleared. |
| **Standard**, method **Automatic** | Can be added. | On schedule, with **Rotate PW Now**, and at session start or end if those options are selected. | Only when **Keep Enabled** is cleared. |

An account that must never be disabled therefore needs managed type **Standard**, method **Automatic**, and **Keep Enabled** selected.

### Prerequisites

- The services and scheduled tasks that ran as the account now run as a different account, such as a dedicated service account or a group Managed Service Account (gMSA). An account that Windows services and scheduled tasks use shouldn't also be an interactive account.
- A connection profile with a **Tiered** approval workflow. See [Configure approval workflows](/docs/privilegesecure/26.12/configuration/access-policies/approval-workflows.md).

### Set up the account

1. Scan each resource that held a dependent. In the **Account Dependencies** dialog, select the resources on the **Resources** tab, and then select **Scan**. See [Scan resources for dependents](/docs/privilegesecure/26.12/admin/credentials/service-account-dependencies.md#scan-resources-for-dependents).
2. On the **Credentials** page, check that **Dependents** shows 0 and **Managed Type** shows **Standard**.
3. If **Method** shows **Manual**, select the row, and then select **Unmanage**.
4. If the account isn't managed, select the row, select **Manage**, and then select **Automatic**.
5. Select **Session PW Options**, select **Keep Enabled (Credential Release only)**, and select the rotate options you need. Select **Okay**.
6. Add the account to a credential-based access policy whose connection profile requires approval. See [Create a credential-based access policy](/docs/privilegesecure/26.12/configuration/access-policies/credential-based-policy.md).

For example, with **Rotate on Session Start** cleared and **Rotate on Session End** and **Keep Enabled** selected, the row shows **No | Yes** in **Rotate Start | End** and **Yes** in **Keep Enabled**. After each release, the domain Administrator stays enabled and gets a new password.

{/* TODO verify: after the last dependent is removed and the resources are rescanned, whether a Service account that was managed from Service Account Details shows method Manual or Automatic, and whether Unmanage is needed before Manage. */}

If the account must keep its services and scheduled tasks, leave it as a **Service** account. Rotate it from **Service Account Details** so that each dependent receives the new password, and don't use it for interactive access.

For how policy types treat the account, see [Key concepts](/docs/privilegesecure/26.12/getting-started/key-concepts.md) and [Create a credential-based access policy](/docs/privilegesecure/26.12/configuration/access-policies/credential-based-policy.md).
