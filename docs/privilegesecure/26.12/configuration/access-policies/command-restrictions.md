---
title: "Restrict SSH commands"
description: "Create a Privilege Secure command restriction that logs, blocks, locks, or terminates an SSH session on a regex match, and apply it to a connection profile."
sidebar_position: 60
---

# Restrict SSH commands

A command restriction is a named set of rules. When a user enters a command that matches a rule, the proxy takes the action that you chose for that rule. You apply a command restriction to a connection profile.

Command restrictions apply to SSH sessions that go through the Privilege Secure proxy. They don't apply to RDP or website sessions.

Use command restrictions for monitoring and deterrence. They aren't a security boundary. See [Limitations](#limitations).

:::note
If the **Command Restriction** page or list doesn't appear, contact Netwrix support.
:::

## Create a command restriction

1. Select **Access Policy** > **Command Restriction**.
1. Click the plus (**+**) button above the list.
1. In **Name**, enter a name for the set of rules.
1. (Optional) In **Email Recipient**, enter the address that receives notifications.
1. In the **Settings** section, fill in the first rule row. See [Command restriction fields](#command-restriction-fields).
1. To add another rule, click the plus icon at the end of the row.
1. Click **Save**.

![The new Command Restriction form with one rule row showing Active, Match (regex), Action to Perform set to Block, and Email.](/images/privilegesecure/26.12/configuration/command-restriction-new-form.webp)

### Example

This restriction blocks a command and sends an email:

- **Name**: Block shutdown
- **Email Recipient**: the address of a security mailbox
- Rule: **Active** selected, **Match (regex)** set to `shutdown`, **Action to Perform** set to **Block**, and **Email** selected

**Match (regex)** takes a regular expression in Go (RE2) syntax. The proxy tests the command line that the user typed when the user presses Enter. The expression matches if it matches any part of the line, so `shutdown` matches `sudo shutdown -h now`. To match the whole line, anchor the expression with `^` and `$`. If more than one rule matches, only the first match that the proxy finds applies. That isn't necessarily the first matching rule in the console list. Avoid rules whose expressions overlap.

The proxy skips a rule whose expression isn't valid.

The match is case-sensitive. `shutdown` doesn't match `SHUTDOWN`. To ignore case, start the expression with `(?i)`, as in `(?i)shutdown`.

:::note
Go (RE2) syntax isn't the same as the POSIX extended regular expressions that `sudoers` rules use. A `sudoers` expression must match the whole command path or argument string. For `sudoers` patterns, see [Sudoers pattern reference](/docs/privilegesecure/26.12/configuration/service-accounts/sudoers-pattern-reference.md).
:::

## Command restriction fields

| Field | Description |
| --- | --- |
| **Name** | The name of the command restriction. |
| **Email Recipient** | The email address that receives a message when a rule with **Email** selected matches. |
| **Active** | Turns the rule on or off. New rules are active. |
| **Match (regex)** | The text that identifies the commands to act on. |
| **Action to Perform** | What the proxy does when a command matches. The default is **Block**. |
| **Email** | Sends an email to the email recipient when the rule matches, regardless of the action. New rules have it selected. |
| **Custom Lock Message** | The message shown to the user when the session is locked. It appears only when the action is **Block And Lock**. |

### Actions

| Action | Result |
| --- | --- |
| **Log Only** | Privilege Secure records the command. The command runs. |
| **Block** | The proxy doesn't run the command. |
| **Block And Lock** | The proxy doesn't run the command and locks the session. The user sees the custom lock message. |
| **Terminate** | The proxy ends the session. |

The **Custom Lock Message** field is empty and shows `Locked by NPS Command Restrictions Rule` as placeholder text. If you leave it empty, the user sees that text.

## Limitations

The proxy builds the command line from the characters that the user types, and it tests that line against the rules when the user presses Enter. A command can run without matching a rule when the user:

- Recalls the command from the shell history
- Completes the command with the Tab key
- Runs the command through an alias
- Runs the command from a script

The proxy checks commands only in an interactive SSH session that has a terminal. It doesn't check a command that the SSH client runs without a terminal, such as `ssh <host> <command>`, or file transfers over SCP or SFTP.

{/* TODO verify: whether a command pasted together with its line break in one paste bypasses the rule. The proxy tests the text typed before the Enter key, not the text that arrives with it. */}

Use command restrictions to log commands, to discourage unwanted ones, and to alert your security team. To limit what a user can run, also restrict the account's privileges. See [Sudoers pattern reference](/docs/privilegesecure/26.12/configuration/service-accounts/sudoers-pattern-reference.md).

## Apply a command restriction

1. Select **Access Policy** > **Connection Profiles**.
1. Select the connection profile.
1. In the **Proxy** section, select the restriction in the **Command Restriction** list. The default is `<none>`.
1. Click **Save**.

See [Connection profiles](/docs/privilegesecure/26.12/configuration/access-policies/connection-profiles.md).

Privilege Secure copies the rules into a session when the session is created. A change to a command restriction or to the connection profile applies to new sessions only. A session that already exists keeps the rules it started with.

## Check what a rule did

Each time a rule matches, Privilege Secure writes a Warning event that starts with `Command Restriction Action:`. The event names the user, the resource, the command line, and the action. Find it on the **Events** page. See [Events](/docs/privilegesecure/26.12/admin/audit-reporting/events.md).

When the rule has **Email** selected, the Email Service sends a message to the **Email Recipient** with the subject `NPS Command Restriction Action On: <user>`. The message names the user, the activity, the resource, the action, and the command line.

## Troubleshoot a rule that doesn't act

If a command runs without being blocked, or no email arrives, check these items:

1. **The session uses the connection profile that has the restriction.** The session uses the connection profile of the access policy that Privilege Secure picked for it. When more than one policy matches, the policy whose name sorts first wins. See [Policy selection for a session](/docs/privilegesecure/26.12/configuration/access-policies/overview.md#policy-selection-for-a-session).
1. **The session started after the change.** Start a new session to test a rule.
1. **The rule is active.** The proxy ignores rules with **Active** cleared.
1. **The expression matches the case of the command.** Add `(?i)` to ignore case.
1. **The user typed the command at a terminal prompt.** See [Limitations](#limitations).
1. **A Warning event exists.** If the event exists but no email arrived, the match worked and the problem is in email delivery.
1. **Email is set up.** The rule needs **Email** selected and the restriction needs an **Email Recipient**. The SMTP server must be set on the Email Service. Check the **Email Queue** tab for the message. See [Configure email notifications](/docs/privilegesecure/26.12/configuration/system-settings/email.md).

{/* TODO verify: what happens when Email is selected and Email Recipient is empty (expected: no message is sent). */}

## Delete a command restriction

Point to a restriction in the list, click the trash icon, and confirm.

## Related topics

- [Connection profiles](/docs/privilegesecure/26.12/configuration/access-policies/connection-profiles.md)
- [Access policies](/docs/privilegesecure/26.12/configuration/access-policies/overview.md)
