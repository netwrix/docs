---
title: "Quick Start"
description: "Try Password Policy Enforcer on one computer: create test accounts, create a password policy, configure five rules, and test the policy."
sidebar_position: 30
---

# Quick Start

Follow this quick start to create and test a working Password Policy Enforcer (PPE) password policy on one computer with two test accounts. Your users aren't affected.

## Prepare the computer

You only need one computer. Netwrix recommends a Windows Server 2016, 2019, or 2022 domain controller in its own domain. You can also use Windows 10 or 11 if you only need to enforce policies for local accounts.

1. [Disable the Windows password policy rules](../configuration/disable_windows_rules.md). If both the PPE and Windows password policies are enabled, users must comply with both. The Windows policy can stop users from reusing recent passwords or changing their password more than once a day, which makes testing difficult.
2. Create two user accounts: **PPETestUser** and **PPETestAdmin**. Make **PPETestAdmin** a member of the Domain Admins group if you are using a domain controller.

## Install PPE

1. [Install the server components](../install/installationserver.md) on each server and domain controller in the domain you are testing. Install the **Configuration Console** feature on at least one server. Installing PPE doesn't extend the Active Directory schema.
2. Optionally, [install the Password Policy Client](../install/installationclient.md) on each workstation you are testing. If a firewall sits between the workstations and the domain controllers, create a firewall exception. See [Password Policy Client](../password-policy-client/password_policy_client.md).

## Create a password policy

PPE doesn't enforce any policy until you create one.

1. Open the Configuration Console from **Start** > **Netwrix Password Policy Enforcer** > **PPE Configuration**, or double-click the **PPE Configuration** desktop shortcut.
2. Click **Add policy**.
3. Enter a unique policy name, for example **Eval Policy**.
4. Select a [policy template](../policies/policy_templates.md), or select **None** to start with a blank policy.
5. Click **Create policy**. The policy settings open on the **Rules** tab.
6. Click the context menu beside the policy name and select **Make default**.

## Configure the rules

Enable these rules on the **Rules** tab, then click **Save**:

| Requirement | Rule | Setting |
|---|---|---|
| At least seven characters | [Length](../policies/rules/length_rule.md) | **At least...** set to **7** |
| At least one lowercase character | [Characters (Complexity)](../policies/rules/complexity_rule.md) | **Must contain at least...** set to **1**, with **Lower Alpha (a-z)** selected |
| At least one uppercase character | [Characters (Granular)](../policies/rules/character_rules.md) | **Upper Alpha (A-Z)** set to contain **1** or more characters |
| Not similar to the user's logon name | [Similarity](../policies/rules/similarity_rule.md) | Select **User logon name** |
| Not in a dictionary of common passwords | [Dictionary](../policies/rules/dictionary_rule.md) | Browse to `\Program Files\Password Policy Enforcer` and select `Dict.txt` |

## Test the policy

1. In the policy settings, click **Test policy**.
2. Select **PPETestUser**. The details pane shows the policy that applies to the user.
3. Enter a password to test. A green check mark means the password complies. A red x means it fails. Hover over a failed requirement to see the rule.

You can also test real password changes:

- **Windows Change Password screen:** press **CTRL + ALT + DEL**, click **Change a password**, and enter the test user's old and new passwords. This shows exactly what your users see. With the Password Policy Client installed, the screen also shows the password policy.
- **Active Directory Users and Computers console** (or **Local Users and Groups** for local policies): right-click the user, click **Reset Password**, and enter a new password. These consoles reset passwords rather than change them, and PPE doesn't explain a rejection. Use **Test policy** to see the reason.

See [Test Policy](../policies/testpolicy.md) for more, including how [policy testing differs from real password changes](../policies/testpolicy.md#policy-testing-vs-password-changes).

## Next steps

- [Assign policies to users and groups](../policies/usersgroups.md) to enforce a stricter policy for administrators.
- Review the [rules](../policies/rules/rules.md) to tighten the policy.
- Read the [administration overview](../admin/administration_overview.md).
