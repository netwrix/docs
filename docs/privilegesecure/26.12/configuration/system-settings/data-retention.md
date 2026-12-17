---
title: "Configure data retention"
description: "Delete old SIEM, email, and session recording data, and archive old audit data to a file share or SFTP server before Privilege Secure deletes it."
sidebar_position: 40
---

# Configure data retention

Data retention removes old records from the Privilege Secure database on a schedule. It covers four data types:

- SIEM records, email records, and session recordings (input and output logs). Retention deletes these records and doesn't archive them. Export anything you need to keep before you turn retention on.
- Audit data. Retention writes old audit records to an archive location first, and deletes them from the database only after the archive copy is verified.

Retention is off for every data type by default, so nothing is deleted until you turn it on.

## Retention settings

| Data type | Checkbox | Days field | Default days | Allowed range |
| --- | --- | --- | --- | --- |
| SIEM records | **Enable SIEM Retention** | **SIEM Retention Days** | 90 | 1-3650 |
| Email records | **Enable Email Retention** | **Email Retention Days** | 90 | 1-3650 |
| Session recordings (input and output logs) | **Enable I/O Log Retention** | **I/O Log Retention Days** | 90 | 1-3650 |
| Audit data | **Enable Audit Retention** | **Audit Retention Days** | 365 | 30-3650 |

The days field is available after you select its checkbox. Privilege Secure reads a stored value outside the allowed range as the default.

Audit retention also needs two more fields:

| Field | Description |
| --- | --- |
| **Audit Archive Path** | The folder that receives the archive files. Use a network share (`\\server\share\folder`) or an SFTP address (`sftp://server[:port]/folder`). At most 227 characters. |
| **Service Account** | The Privilege Secure service account that signs in to the share or the SFTP server. |

## Turn on retention for SIEM, email, and session recordings

:::warning
Deleted data can't be recovered. Privilege Secure deletes records older than the number of days you enter at the next cleanup run. Lowering the number of days can delete a large amount of data at once.
:::

1. Select **System Settings** > **Data Retention**.
1. Select the checkbox for each data type to delete.
1. Enter the number of days to keep in the matching days field. For example, enter `365` in **Email Retention Days** to keep one year of email.
1. Click **Save**.

![The Data Retention panel with its three options and their days fields.](/images/privilegesecure/26.12/configuration/system-settings-data-retention.webp)

{/* TODO screenshot: the Data Retention panel with the audit fields (Enable Audit Retention, Audit Retention Days, Audit Archive Path, Service Account, Validate Path). */}

## Archive and remove old audit data

Audit data is the record of configuration changes that the **DB Change History** page shows. Audit retention keeps the database small by moving old audit records to an archive. The archive is the only copy of the records after Privilege Secure deletes them, and the console doesn't read it back. See [What the archive contains](#what-the-archive-contains).

Privilege Secure never deletes audit data unless all of these are true: audit retention is on, an archive path and a service account are set, and the archive location passes verification. With audit retention on and no archive path or service account, the panel shows "Audit data will not be deleted until an archive path and a service account are set".

### Prerequisites

- A folder on a Server Message Block (SMB) network share or on an SFTP server. SMB archive paths work only when the web service runs on Windows.
- The archive host is on the list of allowed archive hosts. See [Allow the archive host](#allow-the-archive-host).
- A Privilege Secure service account with a stored password. Other authentication methods aren't accepted. See [Service accounts](/docs/privilegesecure/26.12/configuration/service-accounts/service-accounts.md).
- The service account can list, create, read, and delete files in the archive folder. Privilege Secure deletes a test file during verification and cleans up after a failed write, so it needs the delete permission.
- Enough free space in the archive folder. Verification doesn't check free space.

### Allow the archive host

Privilege Secure sends the service account's password only to hosts that a server administrator allows. The list lives in the web service configuration, not in the console, so you can't change it from the console or the API.

1. On each Privilege Secure server, open the web service configuration file.
1. Add the archive host under `AuditArchive`. Use `SmbHosts` for a network share. Use `SftpHosts` for an SFTP server, with the SHA-256 fingerprint of the server's host key.
1. Restart the web service. It reads the list only when it starts.

{/* TODO verify: the exact configuration file to edit (for example, appsettings.user.json in the Stealthbits ProgramData folder) and its full path. */}

For example, this configuration allows one file server and one SFTP server:

```json
{
  "AuditArchive": {
    "SmbHosts": [ "<file-server>.example.com" ],
    "SftpHosts": [
      { "Host": "<sftp-server>.example.com", "Fingerprint": "SHA256:<host-key-fingerprint>" }
    ]
  }
}
```

The host in the archive path must match an entry exactly. Privilege Secure doesn't match a DNS name to its IP address. To get the fingerprint, run `ssh-keygen -lf /etc/ssh/ssh_host_ed25519_key.pub` on the SFTP server. An SFTP entry without a fingerprint counts as not allowed. If the SFTP server's host key doesn't match the fingerprint, Privilege Secure refuses the connection.

### Turn on audit retention

:::warning
After the archive copy is verified, Privilege Secure deletes the audit records from the database. The **DB Change History** page and other reports that read audit data, such as session history, no longer show the archived records.
:::

1. Select **System Settings** > **Data Retention**.
1. Select **Enable Audit Retention**.
1. In **Audit Retention Days**, enter the number of days of audit data to keep in the database.
1. In **Audit Archive Path**, enter the archive folder.
1. In **Service Account**, select the account that signs in to the archive location.
1. Click **Validate Path**.
1. When the console shows "Archive path is valid", click **Save**.

For example, enter `730` in **Audit Retention Days** and `\\<file-server>\AuditArchive\nps` in **Audit Archive Path**. The next cleanup run archives and deletes the audit records that are more than two years old.

The archive path formats are:

| Location | Format | Example |
| --- | --- | --- |
| Network share (SMB) | `\\server\share\folder` | `\\<file-server>\Archive\audit` |
| SFTP server | `sftp://server[:port]/folder`. The default port is 22. | `sftp://<sftp-server>:2222/srv/archive` |
| SFTP server on Windows | The path can start with a drive. | `sftp://<sftp-server>/C:/archive` |

The path can't contain `.` or `..` segments, wildcards, or control characters. Use a DNS name instead of an IPv6 address.

### Verify the archive path

**Validate Path** checks the path and the service account before you save. You must validate the path before you can save a new path or service account. Privilege Secure runs the same check at the start of every archive run.

The check confirms that the path format is valid, that the host is allowed, and that the service account exists and has a stored password. It then lists the folder, writes a small test file, reads it back, and deletes it. Each step must finish within 10 seconds.

When a step fails, the console shows "Archive path could not be validated" and the reason:

| Failed check | Cause | What to do |
| --- | --- | --- |
| Path | The path isn't a network share path or an `sftp://` address. | Correct the format. |
| Host | The host isn't on the list of allowed hosts, its SFTP entry has no fingerprint, or the SFTP host key doesn't match the fingerprint. | Ask the server administrator to fix the list. See [Allow the archive host](#allow-the-archive-host). |
| Credential | The service account was deleted, has no stored password, or its password can't be decrypted. | Correct the service account, or select another one. |
| Access | Access was denied, the host or share can't be reached, or it didn't respond within 10 seconds. | Check the permissions, the host, the share, and the folder name. |

An unknown host, a missing share, and a missing folder give the same message. This keeps the check from revealing the layout of your network.

If the service account saved for the archive is deleted later, the panel shows "The service account saved for the audit archive no longer exists. Pick another one, or archiving will fail".

### How archiving runs

Archiving runs as part of the cleanup. See [When the cleanup runs](#when-the-cleanup-runs). Each run works through the audit records older than the retention period, oldest first:

1. Privilege Secure takes a batch of up to 2,000 audit records from the same day (UTC).
1. It writes the batch to the archive folder as a ZIP file.
1. It reads the file back and compares its SHA-256 checksum with the local copy.
1. When the checksums match, it writes a `.sha256` file next to the ZIP file.
1. It deletes the batch from the database.

If any step fails, the batch stays in the database. The run stops and logs the error, and the next run starts again from the oldest remaining record. A run that stops after the upload and before the delete rewrites the same file on the next run.

The first run after you turn on audit retention can take many hours on a database with years of audit data. To limit the load on the database and the archive location, Privilege Secure pauses after each batch for as long as the batch took. For example, about 10 million audit records take roughly 9 hours. The run resumes after a restart.

When several Privilege Secure servers share one database, only one server archives at a time. The others log "Audit data is being archived by another node; skipping".

{/* TODO verify: audit archiving was tested on PostgreSQL. Confirm that it's supported on SQL Server, including with more than one Privilege Secure server. */}

### What the archive contains

The archive folder receives one ZIP file and one checksum file for each batch:

```text
audit-2026-10-28-001.zip
audit-2026-10-28-001.zip.sha256
audit-2026-10-28-002.zip
audit-2026-10-28-002.zip.sha256
audit-2026-10-29-001.zip
audit-2026-10-29-001.zip.sha256
```

- The date in the name is the UTC day of the records. A day with more than 2,000 records has several numbered parts.
- The `.sha256` file holds one line in `sha256sum` format: the checksum and the ZIP file name. To check a folder of archives on Linux, run `sha256sum -c *.sha256` in it. A ZIP file without a `.sha256` file wasn't fully written.
- Each ZIP file holds two CSV files. `audit_change_row.csv` has one line for each changed object, with when the change was recorded, the object type and name, the type of change, and who made it. `audit_change_column.csv` has one line for each changed property, with the new and old values. Its `audit_row_change_id` column links to the `id` column of `audit_change_row.csv`.
- The CSV files are UTF-8 and comma separated, with a header line of database column names. Times are UTC in ISO 8601 format. A null value and an empty string both appear as an empty field.

Privilege Secure never deletes files from the archive. Keep or remove them according to your own retention rules. An interrupted write can leave a `.tmp` file in the folder. You can delete a `.tmp` file when no archive run is in progress.

## When the cleanup runs

By default, the cleanup runs on each Privilege Secure server when the web service starts and then every 24 hours. Each run deletes a limited number of records, so a large backlog takes several days to clear. The run deletes SIEM and email records in batches, up to 500,000 rows for each table. From Privilege Secure 26.07.3, deletion runs faster than in earlier releases. Audit data follows its own batches. See [How archiving runs](#how-archiving-runs).

{/* TODO verify: Support to confirm whether changing the data-retention cleanup interval is a supported customer setting. The cleanup interval is a configuration value in the web service. The default is 1440 minutes, and the service limits any value to the range 60 to 1440. Don't document the setting until Support approves it. */}

## Session recording retention

Session recording (input and output log) retention deletes session recordings from disk when they are older than the number of days you set. The session proxy reads this setting from the web service. By default, it checks for expired recordings about once an hour and deletes the input and output log files that are older than the cutoff. The web service cleanup job doesn't handle session recordings. Each proxy deletes only the recordings stored on its own server.

## Related topics

- [Session recording](/docs/privilegesecure/26.12/admin/sessions/session-recording.md)
- [Database change history](/docs/privilegesecure/26.12/admin/audit-reporting/db-change-history.md)
- [System settings reference](/docs/privilegesecure/26.12/configuration/system-settings/system-settings.md)
