---
title: "User Password Policy"
description: "Set password rules, expiration, and role-based policy types (Default, Personal, Service, Admin) for Change Tracker Hub users in on-premises deployments"
sidebar_position: 60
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
| Agent | Users who hold the `AgentPoll` permission. The Agent policy is derived from Default and is read-only. See [Agent policy](#agent-policy). | No |
| Personal | Everyday user accounts | Yes |
| Service | Accounts used by integrations, such as IT Service Management (ITSM) | Yes |
| Admin | Administrator accounts | Yes |

Personal, Service, and Admin policies apply only while they are switched on. Until you save your
own values, they use the defaults in [Initial values](#initial-values).

### How a user gets a policy type

A user's policy type comes from the roles they hold. Each role can carry marker
permissions that select a type:

| Marker permission | Policy type |
|---|---|
| `PasswordPolicyAdmin` | Admin |
| `PasswordPolicyService` | Service |
| `AgentPoll` | Agent |
| `PasswordPolicyPersonal` | Personal |

A role can carry more than one of the `PasswordPolicyAdmin`, `PasswordPolicyService`, and
`PasswordPolicyPersonal` markers. Only the highest in the following order applies. To keep the result
clear, give each custom role no more than one marker.

Change Tracker checks the types in the order Admin, Service, Agent, Personal. A user gets the first
type that applies to them and that is switched on. If none applies, the user gets the Default
policy. A user in several roles therefore gets the type that comes first in this order, even if another
type has stricter settings.

Built-in roles are read-only and carry their marker permission automatically:

| Built-in role | Policy type |
|---|---|
| Admin | Admin |
| Itsm | Service |
| User, ChangeApprover, LicenseUpdater, ReportAdmin, UserAdmin | Personal |

Change Tracker reapplies the marker permissions of built-in roles at every sign-in, so the roles
are read-only and you can't change their policy.

To set the policy of a custom role, see [Set the password policy of a role](#set-the-password-policy-of-a-role).

## Edit the password policies

You need the `ConfigManage` permission to change a policy. Users without it can view the table.

1. Select **Settings** > **System Settings**.
1. Scroll to the **User Password Settings** section.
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
- Four or more consecutive letters or numbers in ascending or descending order, such as `abcd` or `4321`
- Four or more adjacent keys on one keyboard row, such as `qwer` or `asdf`

### Initial values

| Type | Length | Mixed case | Numeric | Punctuation | Rejects sequences | Expiration | Warn |
|---|---|---|---|---|---|---|---|
| Default | 8 | On | On | Off | Off | 0 | 14 |
| Agent | 12 | On | On | Off | Off | 0 | 0 |
| Personal | 12 | On | On | Off | Off | 90 | 14 |
| Service | 16 | On | On | On | Off | 365 | 30 |
| Admin | 14 | On | On | On | On | 0 | 14 |

The Agent row is read-only. The [Agent policy](#agent-policy) defines its values.

### Agent policy

The Agent policy isn't configurable, and Change Tracker doesn't store it. It calculates the policy
from the Default row when it needs it, so a change to the Default row applies to Agent immediately.
The Agent policy has these values:

| Setting | Agent value |
|---|---|
| Length | The greater of the Default length and 12 |
| Mixed case, Numeric, and Punctuation | The same as Default |
| Rejects sequences | Off |
| Expiration | 0 (never expires) |
| Warn | 0 |

## Password expiration

Only the Personal, Service, and Admin policies expire passwords, and only while the policy is
switched on. The Expiration and Warn values in the Default row have no effect. The following
accounts never expire:

- The root administrator
- Users who sign in through AD, SSO, or OAuth
- Users whose policy has Expiration set to `0`

During the warning period, Change Tracker shows the user a message at sign-in. The message states
when the password expires. When a password expires, the user must change it at the next sign-in before
continuing.

:::note
A password that an administrator resets is temporary and must be changed within a time limit. The
limit is 12 hours by default. To change it, edit the `security:auth:tempPasswordExpiresIn` setting
in `Configs\appsettings.json` in the Hub installation folder, for example `1.00:00:00` for one day.
The format is `days.hours:minutes:seconds`. The minimum is one minute. The current limit appears
under the policy table.
:::

## Set the password policy of a role

You need the `RolesManage` permission to edit a custom role. Built-in roles are read-only.

1. Select **Settings** > **Users**.
1. Select the **Roles** tab.
1. Click **Edit** on the custom role.
1. In the **Permissions** list, select the marker permission for the policy type:
   `PasswordPolicyAdmin`, `PasswordPolicyService`, or `PasswordPolicyPersonal`.
1. Click **Update**.

To leave a custom role on the Default policy, select none of the marker permissions.

:::note
The **Agent** policy has no marker permission of its own. It applies to users who hold the
`AgentPoll` permission.
:::

## View the policy assigned to a user or role

Select **Settings** > **Users**. The **Password Policy** column on the Users grid and the Roles
grid shows the policy type each user or role resolves to. The column is read-only. A policy type
that is switched off doesn't apply, so users who hold its marker permission show the next type that
applies, or Default.
