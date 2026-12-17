---
title: "Server details"
description: "Review a server's settings, ports, and certificate trust options, and use its tabs to see sessions, policies, accounts, services, and installed software."
sidebar_position: 30
---

# Server details

The server details page shows the settings of one server and what Netwrix Privilege Secure for Access Management (Privilege Secure) found on it. To open the page, select **Resources** in the left navigation, then select the name of a server in the **Resource** column. The **Type** filter calls servers **Host**.

![The header of a server details page with the buttons, fields, ports, Trust on Discovery, and Action on Fingerprint Mismatch.](/images/privilegesecure/26.12/resources/server-details.webp)

## Header buttons

| Button | What it does |
| --- | --- |
| **Test** | Tests whether Privilege Secure can connect to the server. A window shows the status and any messages. The button appears only for Windows and Hyper-V servers. |
| **Scan Now** | Scans the server for local users, groups, services, scheduled tasks, and databases. On a Windows server, the scan also collects the installed Windows features. |
| **WinRM Config** | Opens the **Configure Secure WinRM Connection** window. The button appears only for Windows servers. See [Configure a secure WinRM connection](/docs/privilegesecure/26.12/resources/secure-winrm.md). |

## Settings

Change a setting and select **Save**, or select **Cancel** to discard the change.

| Field | Description |
| --- | --- |
| **DNS Host Name** | The DNS name of the server. |
| **OS Version** | The operating system that the last scan found. |
| **Last Scanned** | The date and time of the last scan. |
| **Active** | The number of active sessions on the server. Read-only. |
| **Scheduled** | The number of sessions scheduled for the server. Read-only. |
| **Platform** | The platform that defines how Privilege Secure manages the server. See [Platforms](/docs/privilegesecure/26.12/resources/platforms/platforms.md). |
| **Service Account** | The service account that Privilege Secure uses to reach the server. See [Service accounts](/docs/privilegesecure/26.12/configuration/service-accounts/service-accounts.md). |
| **IP Address** | The IP address of the server. |
| **SSH Port** | The SSH port. The default is 22. |
| **RDP Port** | The Remote Desktop Protocol (RDP) port. The default is 3389. |
| **WinRM Port** | The Windows Remote Management (WinRM) HTTP port. The default is 5985. |
| **WinRM HTTPS Port** | The WinRM HTTPS port. The default is 5986. |
| **WinRM Disabled** | When selected, Privilege Secure doesn't connect to the server through WinRM. The first scan sets this value, and later scans don't change it. |

If a server uses other ports, change the port fields on its details page. Open the ports between the Privilege Secure service nodes and the server. See [Ports](/docs/privilegesecure/26.12/requirements/ports.md).

### Certificate trust

These settings control how Privilege Secure trusts the certificate or host key that a server presents.

| Field | Description |
| --- | --- |
| **Trust on Discovery** | When selected, Privilege Secure trusts the certificate or host key that the server presents the first time it connects, and saves its thumbprint as the trusted thumbprint. This option is selected by default. When cleared, the first connection is blocked until an administrator approves the thumbprint. |
| **Action on Thumbprint Mismatch** or **Action on Fingerprint Mismatch** | Sets what happens when the thumbprint a server presents differs from the trusted thumbprint. The label reads **Thumbprint** on Windows servers and **Fingerprint** on SSH servers. |

**Trust on Discovery** applies to every kind of certificate or host key that Privilege Secure checks on the server: the WinRM HTTPS certificate, the RDP certificate, and the SSH host key. A server keeps one trusted thumbprint.

The action dropdown has these values:

| Value | Behavior |
| --- | --- |
| **Allow Connection** | Allows the connection. When the thumbprint differs from the trusted thumbprint, records a Warning event. The resource details page doesn't show the mismatch icon. |
| **Log event and allow** | Allows the connection. When the thumbprint differs from the trusted thumbprint, records a Warning event and shows the mismatch icon on the resource details page. This value is the default. |
| **Log event and block** | Blocks the connection and records an Error event. |

With **Allow Connection**, the resource details page doesn't show the mismatch icon. Privilege Secure still compares the thumbprint and records the Warning event when it differs.

When a server presents a different host key and the action is **Log event and allow** or **Log event and block**, the resource details page shows a fingerprint icon with the tooltip **SSH key fingerprint mismatch**. Select it to open the mismatch window, which shows the cached key and the new key, and an **Update** button to trust the new key.

Privilege Secure writes the event to the Events table. If you configured a Security Information and Event Management (SIEM) connection, Privilege Secure also sends the event to the SIEM. See [Events](/docs/privilegesecure/26.12/admin/audit-reporting/events.md).

## Tabs

A Windows server has 10 tabs. A Linux server has 7: **Sessions**, **Access Policies**, **Protection Policies**, **Users**, **Groups**, **History**, and **Installed Software**. The **Services**, **Scheduled Tasks**, and **Databases** tabs appear only for Windows servers. Linux and BSD servers also get a **System Information** tab after a scan collects their system information. See [System Information tab](#system-information-tab). Each tab shows a count. If the tab strip doesn't fit the window, use the arrow to scroll it.

| Tab | Shows |
| --- | --- |
| **Sessions** | Sessions on the server. Columns: **Requested**, **Requested By**, **Login Account**, **Activity**, **Start**, **End**, **Status**. Select a row and select **View Logs** to open the session logs. |
| **Access Policies** | The access policies that include the server. Columns: **Name**, **Description**. |
| **Protection Policies** | The protection policies that include the server. Columns: **Name**, **Description**. See [Protection policies](/docs/privilegesecure/26.12/resources/protection-policies.md). |
| **Users** | The local users on the server, with buttons to manage them. See [Users tab](#users-tab). |
| **Groups** | The local groups on the server. Columns: **Group Name**, **Members**. |
| **Services** | The services on the server. Columns: **Service Name**, **Display Name**, **Description**, **Startup Type**, **Log On As**. Filter by **Type**. |
| **Scheduled Tasks** | The scheduled tasks on the server. Columns: **Task Name**, **Run As Account**, **Managed**, **Description**. Filter by **Type**. |
| **Databases** | The database instances that the scan found. Columns: **Instance Name**, **Full Name**, **Type**, **Product**, **Version**. Filter by **Type**. |
| **History** | Session events on the server. Columns: **Status**, **Time**, **User**, **Access Policy**, **Event Message**, **Session ID**. Select **View Logs** to open the session logs. |
| **Installed Software** | The Windows features that the last scan found installed on the server. Columns: **Software Name**, **Version**, **Description**. |
| **System Information** | Linux and BSD servers only. The readiness checks and system details that the last scan collected. See [System Information tab](#system-information-tab). |

Every tab has a search box, and most have a **Refresh** button. You can sort and resize the columns.

The **Type** filter on the **Services** and **Scheduled Tasks** tabs offers **All**, **Unmanaged**, and **Managed**. On the **Databases** tab, the **Type** filter lists **All**, **Unknown**, **PostgreSQL**, **SQL Server**, **SQLite**, **Oracle**, and **MySQL**.

### Users tab

The **Users** tab lists the local accounts on the server. Use its buttons to bring accounts under management and to rotate and verify their passwords.

| Button | What it does |
| --- | --- |
| **Manage** | Brings the selected account under Privilege Secure management. |
| **Unmanage** | Stops managing the selected account. |
| **Rotate PW Now** | Queues a password rotation for the selected managed account. |
| **Verify PW** | Checks that the account password matches the password that Privilege Secure stores. |
| **PW History** | Shows the password history of the account. |
| **Session PW Options** | Sets whether Privilege Secure rotates the password before or after a session, and whether the account stays enabled when credentials are released through a credential-based access policy. |

The tab has a **Search** box and a **Type** filter. The columns are **Name**, **User Name**, **Privilege**, **Last Login**, **Password Changed**, **Age**, **Managed**, **Rotate Start | End**, **Keep Enabled**, **Dependents**, **Status**, **Last Checked**, **Next Change**, and **Schedule**.

**Keep Enabled** shows **No** or **Yes**. The default is **No**. With **No**, Privilege Secure disables the account when the last credential-based release of it ends. It doesn't disable the platform's built-in account. With **Yes**, the account stays enabled. To change the setting, select the account and select **Password Reset Options**, then select or clear **Keep Enabled (Credential Release only)**.

The **Status** column shows the result of the last verification:

| Status | Meaning |
| --- | --- |
| Unspecified | No verification has run. |
| Verified | The password matches the one that Privilege Secure stores. |
| Mismatch | The password doesn't match. This status appears only when the platform has **Reset On Mismatch** turned off. |
| Changed | Privilege Secure reset the password to match. This status appears only when **Reset On Mismatch** is on. |
| Failed | The reset didn't succeed. This status appears only when **Reset On Mismatch** is on. |

For rotation methods, password history, and verification schedules, see [Manage, rotate, and verify credentials](/docs/privilegesecure/26.12/admin/credentials/manage-credentials.md).

### System Information tab

The **System Information** tab shows what the last scan of a Linux or BSD server found when it checked that the server is ready for the Privilege Secure service account. The checks cover the installed packages, the service account, its sudoers rules, and the network. Use the tab to find why scans or password changes fail on a server, without signing in to it.

The tab appears after a scan of the server collects this information. It's the last tab on the page. Select **Scan Now** to collect it again.

The scan runs these checks with `sudo -n /bin/sh -c`, so the service account needs `/bin/sh -c *` without a password for the tab to show complete results. The checks never fail the scan. The sudoers check reads the file `/etc/sudoers.d/<service-account>` on Linux, or `/usr/local/etc/sudoers.d/<service-account>` on FreeBSD. If the account's rule is in another file, the check reports the file as not found.

{/* TODO verify: whether the tab appears for every Linux and BSD server, or only for servers scanned through command plans, and which role it needs (the endpoint that serves it allows administrators). */}

The tab has a sub-tab for each section of the results, with **Property** and **Value** columns. The sub-tabs appear in this order:

| Sub-tab | Shows |
| --- | --- |
| **General** | The platform the check found, the account it used, and the host and port it connected to. |
| **Network** | The network details that the check read on the server. |
| **Checks** | The result of each readiness check. |
| **Warnings** | Problems that don't stop Privilege Secure from managing the server. Appears only when there are warnings. |
| **Errors** | Problems that stop a check from passing. Appears only when there are errors. |
| **Summary** | The number of checks that passed, failed, and warned, and the number of errors and warnings. |

Any other section that the scan returns appears before **Summary**. Nested values show as dotted names.

{/* TODO verify: the property names on the Network and Checks sub-tabs, from a scan of a real Linux server. */}

To save the results, select **Export** under the table on the **Summary** sub-tab. Privilege Secure downloads a Markdown file named `SystemInformation-<server>.md` that holds every section.

For example, if scans of a Linux server fail, open the **System Information** tab and read **Summary**. If it counts failed checks, select **Checks** to find them, and **Errors** to read the messages. For sudoers problems, see [Linux resources fail to scan](/docs/privilegesecure/26.12/troubleshooting/ad-sync-and-scans.md#linux-resources-fail-to-scan).

{/* TODO screenshot: the System Information tab of a Linux server with the Checks sub-tab selected. */}

## Test connectivity to a server

Test connectivity to one server at a time from its details page. **Test** appears only for Windows and Hyper-V servers. The Resources list has no **Test** button.

1. Open the details page of the server.
1. Select **Test**.
1. Review the status and messages in the window.

## Scan a server

1. Open the details page of the server.
1. Select **Scan Now**. A confirmation window opens.
1. Confirm the scan. While the scan runs, a **Cancel** button stops it.

Set platform scan schedules on the platform. See [Schedule policies](/docs/privilegesecure/26.12/resources/platforms/schedule-policies.md).
