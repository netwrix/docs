---
title: "Add and manage local users"
description: "Create local users that are stored in the Privilege Secure database, so people without Active Directory accounts can sign in and run sessions."
sidebar_position: 30
---

# Add and manage local users

A local user exists in the Privilege Secure database. A local user doesn't depend on Active Directory (AD) to sign in. You can assign a local user to roles and access policies the same way you assign a domain user.

## Prerequisites

You have the Administrator role.

## Add a local user

1. Select **Users & Groups** in the left navigation.
2. Click **Add** and select **New Local User**.
3. In **Enter Local User Name**, enter the name for the account, for example `contractor01`.
4. Enter a password in **Password** and again in **Confirm Password**.
5. To make the user choose a new password at the first sign-in, select **Change Password Next Login**. The checkbox is cleared by default, which keeps the password you entered.
6. Click **Save**. The button stays disabled until the entries are valid.

The account appears on the **Users & Groups** page with the type **Local User**. See [Users and groups](/docs/privilegesecure/26.12/admin/users-groups/users-groups.md).

![The New Local User form with the user name, Password, and Confirm Password fields and the Change Password Next Login checkbox.](/images/privilegesecure/26.12/admin/new-local-user-form.webp)

## Password rules

The password you enter must meet the local user password policy. Administrators change the policy in **System Settings** > **Local User Password**. The default policy requires:

- At least 8 characters. The length setting accepts 8 to 1024.
- At least 1 unique character. The setting accepts 1 to 12.
- At least one lowercase letter, one uppercase letter, one digit, and one non-alphanumeric character. Each requirement has its own setting.

Local user passwords also expire. The default is 90 days, and **Expiration (Days)** accepts 10 to 365. A user whose password has expired can't continue after signing in until the user sets a new password on the sign-in page. A password that you create with **Change Password Next Login** selected expires immediately, so the user sets a new password at the first sign-in. See [System settings reference](/docs/privilegesecure/26.12/configuration/system-settings/system-settings.md#local-user-password).

## Manage a local user

Select the user's name on the **Users & Groups** page to open the details page. A local user has these tabs: **Sessions**, **Policies**, **History**, **Authentication Connector**, **Properties**, and **User Roles**.

The header has these buttons:

- **Reset Password:** Sets a new password for the user. This button appears on local users only.
- **Lock Account:** Locks the account so the user can't sign in. It also locks the user's active, scheduled, and awaiting-approval sessions. When the account is locked, the button changes to **Unlock Account**.
- **Unlock Account:** Unlocks the account and the sessions that the lock affected. It also clears a sign-in lockout that came from repeated failed sign-ins.
- **Reset MFA:** Resets the user's multi-factor authentication (MFA) registration. A confirmation window titled **Reset MFA for user?** opens. When you confirm, Privilege Secure generates a new time-based one-time password (TOTP) secret, and the user registers an authenticator again. The button appears only when no external MFA connector is set for the user.

The **Properties** tab holds **Display Name**, **SamAccountName**, **Department**, **User Principal Name**, and **Email**. For details on each tab and on lockout, see [User and group details](/docs/privilegesecure/26.12/admin/users-groups/user-details.md).

## Keep a local administrator for emergency access

A local user checks its password in Privilege Secure. It still signs in when Active Directory, the identity provider, or a RADIUS server is unavailable. Set up a local administrator before you need one. A local user without the Administrator role can't give itself the role, so an existing local user doesn't help unless it already holds the role.

1. Add a local user, for example `nps-breakglass`. See [Add a local user](#add-a-local-user).
1. Give the user the Administrator role. Open the user, select the **User Roles** tab, click **Add**, select **Administrator**, and click **Add**. See [Assign administrators, reviewers, and auditors](/docs/privilegesecure/26.12/admin/roles/assign-roles.md).
1. On the **Authentication Connector** tab, select **Internal MFA**. Internal MFA is built in and doesn't depend on an external server. Don't select a RADIUS, OpenID Connect, or SAML connector for this account.
1. Sign out, and sign in as the new user to test it. Enter the user name and password, and select `<none>` in **Domain**. Register the authenticator app, and save the recovery codes.
1. Store the password and the recovery codes in a safe place that doesn't depend on Privilege Secure, Active Directory, or the identity provider.

To sign in with the account when a default connector hides the password fields, add `?adlogin=1` to the sign-in address, for example `https://<nps-server>:6500/?adlogin=1`. Then sign in with the password and `<none>` as the domain.

:::warning
An exclusive connector blocks every password sign-in, including this account. Don't set an exclusive connector unless you accept that risk. See [Default and exclusive connectors](/docs/privilegesecure/26.12/configuration/authentication/overview.md#default-and-exclusive-connectors).
:::

If no account in the Administrator role can sign in, the console has no way to restore access. Contact Netwrix Support. For lockouts, see [Keep a second administrator](/docs/privilegesecure/26.12/admin/users-groups/user-details.md#keep-a-second-administrator).

{/* TODO verify: lab-confirm (1) a local user with the Administrator role and Internal MFA signs in through https://<nps-server>:6500/?adlogin=1 with Domain <none> while a SAML connector is the default; (2) the same sign-in is refused with "Not an allowed login method." while a SAML connector is exclusive. */}

## Change your own password

Local users change their own passwords from **User Options** > **Settings** > **Change Password**. Enter **Old Password**, **Password**, and **Confirm Password**, then click **Save**. After a successful change, the console signs the user out and shows the sign-in page.
