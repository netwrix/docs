---
title: "User Password Policy"
description: "Configure the Default, Agent, Personal, Service, and Admin password policies for Change Tracker Hub users in on-premises deployments"
sidebar_position: 10
---

# User Password Policy

Netwrix Change Tracker enforces password rules for users who sign in with a Hub account. Five
password policy types let you apply stricter rules to accounts with more access. This applies to
on-premises Hub deployments. Users who sign in through Active Directory (AD), single sign-on (SSO),
or OAuth use their identity provider's password rules instead.

## Password policy types

| Type | Applies to | Can be switched off |
|---|---|---|
| Default | Any user who doesn't fall under another type or whose type is switched off. Default implements the organization-wide password rules. | No |
| Agent | Users who hold the `AgentPoll` permission. The Agent policy always matches Default and is read-only. | No |
| Personal | Everyday user accounts | Yes |
| Service | Accounts used by integrations, such as IT Service Management (ITSM) | Yes |
| Admin | Administrator accounts | Yes |

Personal, Service, and Admin policies apply only while they are switched on. Their values are
pre-populated until you save your own.

### How a user gets a policy type

A user's policy type comes from the roles they hold. Each role should carry only one marker
permission that selects a type:

| Marker permission | Policy type |
|---|---|
| `PasswordPolicyAdmin` | Admin |
| `PasswordPolicyService` | Service |
| `AgentPoll` | Agent |
| `PasswordPolicyPersonal` | Personal |

A role should carry only one of the `PasswordPolicyAdmin`, `PasswordPolicyService`, and
`PasswordPolicyPersonal` markers. Change Tracker rejects an attempt to add or update a role that
carries more than one. Earlier versions allowed several, so a role saved in an earlier version can
still carry more than one. Such a role applies the highest in the order below, and the others have
no effect.

Change Tracker checks the types in the order Admin, Service, Agent, Personal. A user gets the first
type that applies to them and that is switched on. If none applies, the user gets the Default
policy. A user in several roles therefore gets the strictest policy.

Built-in roles carry their marker permission automatically:

| Built-in role | Policy type |
|---|---|
| Admin | Admin |
| Itsm | Service |
| User, ChangeApprover, LicenseUpdater, ReportAdmin, UserAdmin | Personal |

Change Tracker reapplies the marker permissions of built-in roles at every sign-in, so you can't
change them.

A role carries at most one of the Admin, Service, and Personal markers. To set the policy of a
custom role, see [Set the password policy of a role](#set-the-password-policy-of-a-role).

## Edit the password policies

You need the `ConfigManage` permission to change a policy. Users without it can view the table.

1. Select **Settings** > **System Settings**.
1. Go to **User Password Settings**.
1. Edit the values in the row for the policy type.
1. Click **Save** on that row. Click **Cancel** to discard your edits.

You can edit a type's values while it's switched off. To switch Personal, Service, or Admin on or
off, use the switch in its row. Default and Agent are always on, and their switches are locked.

### Policy settings

| Setting | Description | Allowed values |
|---|---|---|
| Length | Minimum number of characters | 1 to 128 |
| Mixed case | Requires upper-case and lower-case letters | On or off |
| Numeric | Requires at least one number | On or off |
| Punctuation | Requires at least one punctuation character | On or off |
| Rejects sequences | Rejects repeated characters, sequences, and keyboard patterns | On or off |
| Expiration | Days until a password expires. `0` means the password never expires. | 0 to 3650 |
| Warn | Days before expiration that the user starts seeing a warning | 0 to 365 |

The **Rejects sequences** setting rejects a password that contains:

- Three or more identical characters in a row, such as `aaa`
- Four or more consecutive letters or numbers, ascending or descending, such as `abcd` or `4321`
- Four or more adjacent keys on one keyboard row, such as `qwer` or `asdf`

### Initial values

| Type | Length | Mixed case | Numeric | Punctuation | Rejects sequences | Expiration | Warn |
|---|---|---|---|---|---|---|---|
| Personal | 12 | On | On | Off | Off | 90 | 14 |
| Service | 16 | On | On | On | Off | 365 | 30 |
| Admin | 14 | On | On | On | On | 0 | 14 |

## Password expiration

Only the Personal, Service, and Admin policies expire passwords, and only while the policy is
switched on. The following accounts never expire:

- The root administrator
- Users who sign in through AD, SSO, or OAuth
- Users whose policy has Expiration set to `0`

During the warning period, Change Tracker shows the user a message at sign-in that states when the
password expires. When a password expires, the user must change it at the next sign-in before
continuing.

:::note
A password that an administrator resets is temporary and must be changed within a time limit. The
`security:auth:tempPasswordExpiresIn` setting in `appsettings.json` controls the limit. The limit
appears under the policy table.
:::

## Set the password policy of a role

You need the `RolesManage` permission to edit a custom role. Built-in roles are read-only.

1. Select **Settings** > **Users**.
1. Select the **Roles** tab.
1. Click **Edit** on the custom role.
1. In the **Password Policy** column, select **Default**, **Personal**, **Service**, or **Admin**.
1. Click **Update**.

Change Tracker stores the choice as the matching marker permission on the role and removes the other
two. **Default** removes all three. The marker permissions don't appear in the **Permissions** list,
so the **Password Policy** dropdown is the only way to set them. Change Tracker rejects a role that
carries more than one marker.

:::note
The **Agent** policy isn't in the list. It's read-only and applies to users who hold the `AgentPoll`
permission.
:::

## View the policy assigned to a user or role

Select **Settings** > **Users**. The **Password Policy** column on the Users grid shows the policy
type each user resolves to and is read-only. On the Roles grid, the column shows the policy chosen
for the role. When that policy type is switched off, the cell also shows the policy that applies, for
example "Admin (applies as Default: Admin is off in Settings)".

To change the policy a user gets, change the policy of the roles the user holds.
