---
title: "Scanning configuration"
description: "Configure automatic scan scheduling, user-initiated scan settings, and scan targets"
sidebar_position: 52
---


# Scanning configuration

This section covers the configuration options for eDiscovery scan scheduling, user-initiated scans, and scan resource management.

## Automatic scanning

eDiscovery supports automatic scan scheduling, so you can run scans at regular intervals without manual intervention.

To configure automatic scanning:

1. Navigate to **eDiscovery** > **Policies and Scans**.
2. In the **eDiscovery Scans** table, select one or more computers and click **Automatic Scanning**.
3. Set **Run**, **Start date**, and the other options, and click **Schedule**.

Each computer can have only one automatic scan. A new schedule replaces the existing one. A scheduled scan always starts as an incremental scan, and it starts up to two minutes after the start time.

The following scheduling options are available:

| Option | Description |
|--------|-------------|
| **One time** | The scan runs once at the specified date and time |
| **Weekly (every 7 days)** | The scan runs every seven days from the configured start date and time |
| **Monthly (every 30 days)** | The scan runs every 30 days from the configured start date and time |

### Scan priorities

**Scheduled Scan Priority** accepts **Low**, **Medium**, and **High**. It sets the processing priority of the scan on the endpoint. **Low** has the least effect on users. **High** can finish the scan faster but can slow the computer. The EPP Server doesn't queue scans by priority. A manual **Start clean scan** runs at **Low** priority, without pause conditions.

### Resource-aware constraints

To minimize disruption to endpoint users, you can configure the following resource-aware scan constraints:

- **Pause on Battery Use**—pauses the scan while the computer isn't connected to AC power
- **Pause When Battery is Below**—enter a percentage from 1 to 100. Required when **Pause on Battery Use** is on.
- **Pause on User Activity**—pauses the scan while the user was active within the **User Activity Timeout**
- **User Activity Timeout**—enter the number of seconds (1 to 3600)

A paused scan resumes by itself when the condition clears. Each time a scan pauses, the Notifier shows one of these messages: "Warning! Please connect your power cable to continue your scan.", "Warning! Please charge your battery to at least N% to continue your scan!", or "Warning! User activity detected, scan suspended."

## User-initiated scan settings

User-initiated scans let end users start data-at-rest scans directly from the Endpoint Protector Client on their endpoint. Configure user-initiated scan settings from **Device Control** > **Global Settings** > **eDiscovery: User-Initiated Scan Settings**.

Turn on **User-Initiated Scans** to let users start scans from the endpoint. The toggle is off by default, and the other settings in this section appear only after you turn it on.

### Scan retention

Limit how many user-initiated scan results the endpoint can hold:

- **Number of Scans**—enter a number from 1 to 10
- **OR Number of Days**—enter a number from 1 to 30

Both fields are empty by default. When **User-Initiated Scans** is on, enter exactly one of them. The EPP Client doesn't start a new user-initiated scan when the scan database on the computer already holds that many scans, or that many days of scans. It shows "Maximum Number of Scans Reached! Please Delete Some Scans." or "Maximum Number of Days Reached! Please Delete Some Scans." The user must delete old scans before starting a new one.

<a id="log-rollover"></a>

### Log size limits

Set limits that keep eDiscovery logs from filling the disk of the endpoint:

- **Log File Rollover Size (MB)**—turn on and enter a **Log File Size** from 0 to 10,240 MB. This is the maximum size of the eDiscovery scan database on the computer.
- **Log Disk Space Threshold (%)**—turn on and enter a **Log Disk Space** percentage from 1 to 25. This is the minimum free disk space that the EPP Client requires on the drive that holds the eDiscovery logs.

Both limits are off by default. The EPP Client doesn't start a new user-initiated scan when the scan database has reached the size limit ("Maximum Scan Database Size Reached! Please Delete Scans.") or when the free disk space is below the threshold ("Insufficient Disk Space! Please Delete Some Scans and/or Other Files."). A user-initiated scan that is already running stops when it reaches one of the limits, and the user sees the same message with "Scan Aborted!". The EPP Client doesn't archive or roll over the logs.

### Send events to server

The **Send User-Initiated Scan Events** toggle controls whether user-initiated scan results are sent to the EPP server. This setting is **off** by default.

:::warning
User-initiated scans generate many event entries that consume significant database space. Enable this only if you need server-side visibility into user-initiated scan activity.
:::

### Server-initiated scan priority

The **Prioritize Server-Initiated Scans** toggle is off by default. When it's off, a user-initiated scan takes precedence: a server scan that arrives while a user scan is running is ignored, and a user scan stops a running server scan. When it's on, a server scan stops a running user scan, and the user sees "A server-initiated scan is already in progress. Please wait for it to complete." if they try to start one meanwhile.

## Log rotation

eDiscovery scan results are stored in CrateDB alongside Device Control and Content Aware Protection logs. Log rotation applies to eDiscovery logs automatically based on the retention period configured in **System Configuration** > **System Settings** > **Logs Settings**.

The log rotation process runs every five minutes and deletes eDiscovery logs and log details older than the configured retention period. Both the `sdr_logs` and `sdr_log_details` tables in CrateDB are covered by log rotation.
