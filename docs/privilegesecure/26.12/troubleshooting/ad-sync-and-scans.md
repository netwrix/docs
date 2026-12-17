---
title: "Active Directory sync and scan problems"
description: "Fix a stale Failed sync status, a stuck or failing Active Directory sync, hosts that aren't scanned, and Active Directory lockouts caused by host scans."
sidebar_position: 50
---

# Active Directory sync and scan problems

Active Directory (AD) sync reads users, groups, and computers from a domain. A host scan reads the operating system and other details from each resource. This page lists the symptoms you can see when either one fails, with the cause and the fix for each.

To check a sync, open the domain from **Resources** and read the **History** and **Sync Errors** tabs. To check a scan, open the resource and read its history. See [Active Directory domains](/docs/privilegesecure/26.12/resources/domains.md).

## The Sync AD task shows Failed but the domain synchronizes

**Symptom:** On **Configuration** > **Scheduled Tasks**, the task **Sync AD** `<domain>` shows the Last Status **Failed** and an old Last Run time. **View Logs** for the task shows only information lines. The **Sync Errors** tab for the domain shows **None**. The **History** tab for the domain shows a more recent successful sync than the task's last run.

**Cause:** The status is stale. No sync error was logged. An upgrade can leave the task in this state.

**Fix:**

1. Select **Resources**, and open the domain.
1. Change the **At** time of the schedule, for example from `02:00` to `03:00`, and click **Save**. The status of the task changes from **Failed** to **Scheduled**.
1. Click **Sync**. Don't click **Full Sync**.
1. On the **History** tab, check for the entry "Domain `<domain>` sync complete."
1. Change **At** back to the original time, and click **Save**.

For the task list, see [Scheduled tasks](/docs/privilegesecure/26.12/admin/service-nodes/scheduled-tasks.md). For the same issue after an upgrade, see [Upgrade Privilege Secure](/docs/privilegesecure/26.12/install/upgrade.md#the-scheduled-active-directory-sync-fails-after-the-upgrade).

## The sync fails with a duplicate key error on group membership

**Symptom:** The **Sync Errors** tab or the logs show a message such as "problem inserting group membership" with a duplicate key violation on `IX_active_directory_group_host_user_group_id_member_id`.

**Cause:** On a SQL Server database, a sync that can't get its database lock within 3 seconds continues without it. Two sync runs can then write the same group membership at the same time, and the second insert fails. PostgreSQL waits for the lock, so it doesn't have this problem.

**Fix:** Upgrade to 26.07.3 or later. From 26.07.3, a sync on SQL Server waits for the lock, and a domain that is already syncing skips a second run. If the error continues after the upgrade, contact [Netwrix Support](https://www.netwrix.com/support.html) with the **Sync Errors** text.

## A full sync stops at "Processing group members"

**Symptom:** A **Full Sync** stays at the "Processing group members" step for a long time.

**Cause:** Each synchronization reads the membership of every group that changed since the last run (every group on a full sync), plus Domain Admins and Enterprise Admins. It resolves nested groups down to 10 levels. A very large group with deep nesting makes this step slow.

**Fix:** Wait, and check the **History** tab for progress entries such as "Synchronized N group member relationships for domain". If no entries appear for an extended period, upgrade to 26.07.3 or later. Release 26.07.3 looks up nested groups in batches of up to 200 groups per directory query, instead of one query for each group. For how the sync finds group members, see [How Active Directory synchronization works](/docs/privilegesecure/26.12/resources/ad-sync.md#how-group-members-are-found).

## Objects with a long distinguished name are missing after a sync on SQL Server

**Symptom:** On a Privilege Secure database that runs on SQL Server, a user, group, computer, or service account that exists in Active Directory doesn't appear in Privilege Secure after a sync. The sync itself completes.

**Cause:** This is a known issue in 26.12. SQL Server stores a distinguished name of up to 850 characters in the indexed columns that Privilege Secure uses. When an object's distinguished name is longer, the sync skips that object and continues with the rest. PostgreSQL databases don't have this limit.

The `PAM-Web` log records each skipped object with a warning such as:

```text
AD Sync skipped computer in domain example.com: its distinguished name is 912 characters, over the 850-character limit on SQL Server. DN: CN=...
```

The object type in the message is `user`, `group`, `computer`, or `service account`.

**Fix:** Shorten the distinguished name of the object in Active Directory to 850 characters or fewer. For example, move it to an OU with a shorter path or rename it. Then run **Sync** on the domain. To find the skipped objects, search the `PAM-Web` log for `AD Sync skipped`. See [Log files](/docs/privilegesecure/26.12/admin/audit-reporting/log-files.md).

{/* TODO verify: that Support has confirmed this known issue for publication, and that the sync writes the warning to the PAM-Web log on every install. */}

## A host scan fails with a null platform ID error

**Symptom:** A scan or sync fails with the error "Cannot convert null to type 'System.Guid'" for the platform ID. A Windows resource added from Active Directory can also keep a blank operating system and IP address after its first scan.

**Fix:** Upgrade to 26.07.3 or later. On an earlier release, set the platform on the resource: select **Resources**, select the checkbox of the resource, select **Change Platform**, choose the platform, and select **Okay**. Then scan the resource again. See [Change the platform of resources](/docs/privilegesecure/26.12/resources/overview.md#change-the-platform-of-resources) and [An error mentions a null PlatformID](/docs/privilegesecure/26.12/install/troubleshoot-installation.md#an-error-mentions-a-null-platformid).

## Host scans cause Active Directory account lockouts

**Symptom:** Active Directory locks out the accounts that Privilege Secure manages again and again. For the affected resources, the operating system is blank after a host scan. Logoff and monitor steps fail for those resources with the message "Unsupported OS". Password rotation can then run while a user still has a live session that uses the old password.

**Cause:** The host scan connects to the resource with PowerShell remoting, and the resource then has to contact a domain controller. This second network hop is a double hop. It fails when Kerberos delegation between the resource and the domain controller isn't possible, so the scan doesn't record the operating system. Without an operating system, the logoff and monitor steps fail with "Unsupported OS". Password rotation still runs while a user's session uses the old password, and the old password then locks the account.

**Fix:** Configure Kerberos delegation between the resource and the domain controllers. One method that Microsoft documents for Windows Server 2012 and later is resource-based constrained delegation. With it, you configure each domain controller to accept delegated credentials from the resource's computer account. See [Making the second hop in PowerShell Remoting](https://learn.microsoft.com/en-us/powershell/scripting/security/remoting/ps-remoting-second-hop). Accounts that have **Account is sensitive and cannot be delegated** selected can't be delegated. See [Kerberos delegation](/docs/privilegesecure/26.12/requirements/target-environments.md#kerberos-delegation). Then scan the resource again and check that the operating system appears.

:::note
These lockouts are on accounts in Active Directory. They are separate from the lockout that blocks a user from signing in to the Privilege Secure console. For the console lockout, see [Sign-in lockout and unlocking](/docs/privilegesecure/26.12/admin/users-groups/user-details.md#sign-in-lockout-and-unlocking).
:::

## Linux resources fail to scan

**Symptom:** Scans of Linux resources fail, even though the platform is set correctly on the resource.

**Cause:** The sudoers file on the Linux resource doesn't allow every command the scan runs for the service account. The scan fails when sudo refuses one of them.

**Fix:** Check the sudoers file for the service account against the commands that Privilege Secure needs. Allow only those commands. Don't grant the account unrestricted sudo access. For the policy, see [Configure a least-privilege sudoers policy for Linux and BSD](/docs/privilegesecure/26.12/configuration/service-accounts/linux-bsd-sudoers.md).

If the scan still fails after the account has every listed command, contact [Netwrix Support](https://www.netwrix.com/support.html).

In 26.07.3, the Linux command plans run these commands through `sudo`: `getent`, `id`, `useradd`, `usermod`, `userdel`, `groupadd`, `gpasswd`, `chpasswd`, `pkill`, `who`, `w`, `last`, `write`, `find`, `test`, `md5sum`, `/bin/rm`, `/usr/sbin/adcli`, `/bin/sh`, and `/bin/bash`. The plan that adds a sudoers file also runs `visudo`, `tee`, `/bin/mv`, `/bin/chmod`, `/bin/grep`, `/bin/sed`, and `stat`. The plans call the commands shown with a full path by that exact path. Sudoers rules match on the command path, so write those rules with the full path. The plans resolve the other commands through the target's PATH.

The account scan runs `/bin/bash` through `sudo`, and the SSH key certificate operations run `/bin/sh` through `sudo`. A shell that `sudo` allows gives the account full root access. Grant these only on resources where you use those operations, and accept that the service account then has unrestricted root. On other resources, ensure the sudoers file allows each command that the operations on that resource need.

### What a Linux scan runs

A scan of a Linux resource connects as the service account over SSH and runs these steps in order:

1. **System information.** Checks the installed packages, the service account, its sudoers file, and the network, through `sudo -n /bin/sh -c`. The results appear on the **System Information** tab of the server. This step never fails the scan. See [System Information tab](/docs/privilegesecure/26.12/resources/servers.md#system-information-tab).
1. **Version.** Reads `/etc/os-release`, `uname -r`, and the addresses from `ip`, without `sudo`.
1. **Accounts and groups.** Runs `getent passwd` and `getent group` without `sudo`. It then runs `/bin/bash -c` through the **Elevation Command** of the service account (`sudo` by default) to read `/etc/login.defs`, `/etc/shadow`, the last sign-in of each account, and the sudoers files.

The SSH session requests a terminal, and the account step runs `sudo` without `-n`. When `sudo` asks for a password, Privilege Secure stops the command and reports that the account is missing a `NOPASSWD` grant. See [A Linux action fails because the account has no NOPASSWD grant](/docs/privilegesecure/26.12/troubleshooting/sessions.md#a-linux-action-fails-because-the-account-has-no-nopasswd-grant).

### Scans fail although the account has NOPASSWD: ALL

**Symptom:** The service account has a rule such as `svc_sbpam ALL=(ALL) NOPASSWD: ALL`, but scans of the Linux resource still fail.

**Cause:** One of these is common:

- A later rule in the sudoers files also matches the account and has no `NOPASSWD` tag. For example, the account is in the `sudo` or `wheel` group, and a rule such as `%sudo ALL=(ALL:ALL) ALL` comes after the account's rule. When several rules match, `sudo` uses the last one, so it asks for a password.
- The **Elevation Command** of the service account isn't `sudo`, or the command it names doesn't allow `/bin/bash -c`. See [Service accounts](/docs/privilegesecure/26.12/configuration/service-accounts/service-accounts.md).
- `/bin/bash` doesn't exist on the resource. The account scan calls it by that path.

**Fix:**

1. On the resource, sign in as the service account and run the same kind of command that the scan runs:

   ```bash
   sudo -n /bin/bash -c 'head -1 /etc/shadow' >/dev/null && echo OK
   ```

   If the command prints `OK`, `sudo` allows the scan's shell command without a password. Any other output names the problem.

1. As root, run `sudo -l -U <service-account>` and check that the last rule listed for the account has `NOPASSWD`.
1. Move the account's rule after any group rule that matches it, or put it in its own file in `/etc/sudoers.d`, which `/etc/sudoers` reads at the end on most distributions. Check the file with `visudo -cf <file>`.
1. Select **Scan Now** on the server, then read the **Summary** and **Checks** on the **System Information** tab.

The sudoers check on the **System Information** tab reads the file `/etc/sudoers.d/<service-account>`. If the account's rule is in another file, that check reports the file as not found, even when `sudo` works.

{/* TODO verify: in a lab, reproduce a scan failure with a NOPASSWD: ALL rule followed by a %sudo rule, and capture the error text in the scan history and the action log. */}

## Related topics

- [Active Directory domains](/docs/privilegesecure/26.12/resources/domains.md)
- [How Active Directory synchronization works](/docs/privilegesecure/26.12/resources/ad-sync.md)
- [Log files](/docs/privilegesecure/26.12/admin/audit-reporting/log-files.md)
- [Troubleshoot installation and upgrade](/docs/privilegesecure/26.12/install/troubleshoot-installation.md)
