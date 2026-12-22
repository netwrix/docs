---
title: "Alerts"
description: "Set up Endpoint Protector email alerts for system, Device Control, Content Aware, Enforced Encryption, and log events, and review each alert history."
sidebar_position: 100
---


# Alerts

From this section, you can define email alerts for the main events Endpoint Protector detects. The **Alerts** menu has three entries: **System Alerts** for server events, **Log Alerts** for Device Control and Content Aware Protection events, and **EasyLock Alerts** for Enforced Encryption events.

:::note
Before creating alerts, ensure you've configured the Endpoint Protector email server
settings from **System Configuration** > **System Settings**. You can verify
these settings by sending a test email.
:::


For each administrator to appear in the list of recipients for alerts, you must provide an email address
under the administrator details from **System Configuration** > **System Administrators**.

![Endpoint Protector E-mail Server Settings](emailserversettings.webp)

## System alerts

From this section, you can create system alerts for the Endpoint Protector Server itself, such as updates and support status, endpoint licenses used, server disk space, and stored logs. Endpoint Protector evaluates system alerts once a day at 08:00 appliance time.

![System Alerts Settings](systemalerts.webp)

### Create a system alert

1. Click **Create**, provide the required information, and then click **Save**.

   - **Event**—select the type of event that generates the alert:
     - **Updates and Support**—set an alert regarding each module's maintenance status (Device Control, Content Aware Protection, and eDiscovery)
     - **Endpoint Licenses**—set an alert for when the percentage of used Endpoint Licenses reaches 70%, 80%, or 90%
     - **Client Uninstall**—set an alert each time an uninstall command that you send from the console reaches a Client. The Client receives the command at its next communication with the Server, and the alert is sent at that point, not when the uninstall finishes. A user's local uninstall attempt raises the Device Control event **Uninstall Attempt**. See [Log alerts](#log-alerts).
     - **Server Disk Space**—set an alert for when disk space reaches 70%, 80%, or 90%. Select the partition to monitor (root, epp, or boot). To monitor several partitions, create one alert for each
     - **Device Control – Logs Amount**—set an alert when the number of Device Control logs stored reaches a specific amount
     - **Content Aware – Logs Amount**—set an alert when the number of Content Aware logs stored reaches a specific amount
     - **Not Seen Online**—set an alert when a protected endpoint hasn't come online within the number of days you select: 30, 60, 90, 120, 240, or 360, or a custom number of days

   :::note
   You can disable the Update and Support system alert from **General Dashboard** > **System Status**.
   :::

   :::note
   Endpoint Protector automatically e-mails each administrator whose password is about to expire (10, 5, or 1 day before expiration). You don't create an alert for it. To get a notification when a Client stops unexpectedly, create a Device Control [log alert](#log-alerts) with the **Unplanned Client Termination** event.
   :::

   :::warning
   Monitor the disk space of the EPP appliance, and create a **Server Disk Space** alert for each of the root and epp partitions, so that you're notified before the disk runs out of space. Endpoint Protector includes this alert, so you don't need an extra tool for it. Use the monitoring of your virtualization platform as well, to see how the disk usage grows over time.

   When the disk is full, the Server can't work normally. For example:

   - The log services (CrateDB and Redis) can't run properly. The Device Control and Content Aware log pages then show "Database connection failed", and the Server doesn't store new logs from the Clients.
   - The Server can't receive and process the data that the Clients send, such as logs and file shadows.
   - Backups, exports, and updates can fail.

   Free up space or add disk space before the partition is full.
   :::

   :::note
   The **Device Control – Logs Amount** and **Content Aware – Logs Amount** alerts are sent once, when the number of stored logs reaches or passes the threshold you set. They aren't repeated while the count stays above the threshold. For example, with a threshold of 1,000,000 logs and 3,000,000 stored logs, you receive one alert, not three. If you delete logs so the count falls to or below the threshold, the alert is sent again the next time the count reaches it.
   :::

2. Enter an **Alert Name**.
3. Configure the alert options based on the event type you selected.
4. Select the **Administrators** who will receive the alerts.

![Creating a System Alert](creatsystemalert.webp)

### System alerts history

From this section, you can view a history of the system alerts. Delete alerts you no longer need for
auditing purposes.

![System Alerts History](systemalertshistory.webp)

<a id="device-control-alerts"></a>
<a id="create-a-device-control-alert"></a>
<a id="device-control-alerts-history"></a>
<a id="content-aware-alerts"></a>
<a id="create-a-content-aware-alert"></a>
<a id="content-aware-alerts-history"></a>

## Log alerts

Log alerts provide event-driven alerting based on Device Control and Content Aware Protection logs stored in CrateDB. Log alerts replace and extend the legacy per-module alert types with a unified, priority-based alerting system.
Priority applies at the event type and event level, not at the alert level. The system assigns priority automatically based on the event type.

### How log alerts work

Endpoint Protector evaluates log alerts on a schedule. The evaluation frequency depends on the alert's **priority**, which the system assigns automatically based on the events you select in the alert — you can't set the priority manually.

| Priority | Evaluation frequency | Assigned when |
|---|---|---|
| High | Every two minutes | The alert includes the **Uninstall Attempt** event (Device Control alerts only) |
| Medium | Every 12 hours (00:00 and 12:00 server time) | The alert includes any other events, including every Content Aware Protection event |
| Low | Daily at midnight | **Placeholder priority level, reserved for future use.** No event carries Low priority. |

If an alert includes several events, the highest priority among them applies to the whole alert—for example, including the **Uninstall Attempt** event alongside any other event makes the entire alert High priority.

On each evaluation, if new log entries match the alert since the last notification, Endpoint Protector emails the selected administrators a ZIP attachment containing a CSV of the matching log entries. If no new entries match, the system doesn't send an email.

#### Priority by event type

| Log type | Event | Priority |
|---|---|---|
| Device Control | Uninstall Attempt | High |
| Device Control | All other events—for example, Connected, Disconnected, Enabled, Disabled, Blocked, Device TD, Forced Uninstall Attempt, Client Integrity Fail, Transfer Limit Reached, Offline Temporary Password Used | Medium |
| Content Aware Protection | Content Threat Detected, Content Threat Blocked, Content Remediation Session Active, Content Remediation Request Canceled by User, DPI Bypassed Traffic, Application Start | Medium |
| — | None assigned | Low (placeholder) |

### Create a log alert

1. Navigate to **Alerts** > **Log Alerts**.
2. Click **Create** and provide the required information:
   - **Alert Name**—enter a descriptive name for the alert (2 to 255 characters)
   - **Log Type**—select whether the alert applies to Device Control or Content Aware Protection logs. The log type decides which events and fields are available.
   - **Events**—select at least one event. Without one, the console shows "At least one event must be selected for the alert."
   - **Device Types** and **Devices**—for Device Control alerts, limit the alert to specific device types or devices
   - **Content Policies** and **Severity**—for Content Aware Protection alerts, limit the alert to specific policies or severities. See [Filter log alerts](#filter-log-alerts).
   - **Monitored Entities**—filter the alert by specific machine names, user names, or groups
   - **Administrators**—select the administrators who will receive the alert notifications
3. Click **Save**.

Device Control events include Connected, Disconnected, File Read, File Write, Uninstall Attempt, and Unplanned Client Termination. **Unplanned Client Termination** means that the EPP Client stopped without a regular shutdown, for example because someone ended the process or forced it to stop. Content Aware Protection events are Content Threat Detected, Content Threat Blocked, Content Remediation Session Active, Content Remediation Request Canceled by User, DPI Bypassed Traffic, and Application Start.

:::note
Before you create a Content Aware Protection alert, ensure that you've enabled the selected Content Aware policy on the chosen computer, user, group, or department.
:::

### Filter log alerts

You can scope log alerts to specific entities:

- **Machine names**—alert only on events from specific computers
- **User names**—alert only on events generated by specific users
- **Groups**—alert only on events from computers or users in specific groups
- **Severity**—for Content Aware Protection log alerts, you can also filter by severity. Select one or more severities in **Severity**. For example, select the highest severity levels to receive an alert only for the most serious events. If you select no severity, the alert applies to events of any severity. Severity comes from the **Severity** setting of the policy that produced the event. See [Threshold ranges and severity](/docs/endpointprotector/configuration/cap_module/cappolicies.md#threshold-ranges-and-severity).

![Log alert for Content Aware Protection with the Severity list](alertslogseverity.webp)

### Log alerts history

The Log Alerts History section provides a full audit trail of triggered alerts. From this section, you can:

- View the date and time of each triggered alert
- View the alert details and the matching log entries
- View the status of each run: **Success**, **Partial** (the e-mail reached only some recipients), **Failed**, or **Skipped** (for example, when the alert has no recipients)
- Download the alert attachment (a ZIP file with the CSV report)
- Delete alert history entries you no longer need

A cleanup job runs daily at 20:00 and deletes history entries older than the number of days set in **Keep Log Backups For (days)** in **System Configuration** > **System Settings** (1 to 29 days, default 29).

The legacy Device Control and Content Aware alert histories appear only while **Show old logs structure** is on in **System Settings**.

### Migration from legacy alerts

A one-time background job migrates the Device Control and Content Aware alerts of earlier versions to Log Alerts. The migration preserves the original alert configurations.

## Enforced Encryption alert

From this section (**Alerts** > **EasyLock Alerts**), you can create Enforced Encryption alerts for events such as password changes and messages sent.

![Enforced Encryption Alert](enforcedencryptionalert.webp)

### Create an Enforced Encryption alert

1. Click **Create** and provide the required information:
   - **Event**—select the type of event:
     - Send Message
     - Change Master Password
     - Change User's Password
     - Reset Device
     - Change Settings – Installation and Execution
     - Re-deploy Client
     - Master Password Login Success
     - Password Login Failure
     - Password Login Exceeded
   - **Alert Name**—enter a name for the alert
   - **Administrators**—select the administrators who will receive the alerts
2. Click **Save**.

![Creating an Enforced Encryption Alert](createeealert.webp)

### Enforced Encryption alert history

From this section, you can view the history of the Enforced Encryption alerts. Delete alerts you no
longer need for auditing purposes.

![Enforced Encryption Alert History](eealerthistory.webp)
