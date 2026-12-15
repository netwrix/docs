---
title: "Output for Monitored Hosts"
description: "Add File and Syslog outputs to a monitored host in Activity Monitor to send its event stream to TSV or JSON activity logs or to a SIEM server."
sidebar_position: 30
---

# Output for Monitored Hosts

After you start monitoring a host, you can send the event stream to multiple outputs.

![Output Properties Overview](/images/activitymonitor/7.1/admin/monitoredhosts/outputpropertiesoverview.webp)

Configured outputs are grouped under the host. You can have multiple outputs configured for a host.
The host event outputs are:

- File – Creates an activity log as a TSV or JSON file for every day of activity
- Syslog – Sends activity events to the configured SIEM server or Netwrix Threat Manager, where
  supported

## Add File Output

**Step 1 –** On the Monitored Hosts tab, select the host you want to configure and click **Add Output**.

**Step 2 –** Select **File** from the dropdown menu. The Add New Output window opens.

![addnewoutputfile](/images/activitymonitor/7.1/admin/monitoredhosts/addnewoutputfile.webp)

**Step 3 –** Configure the tabs as desired.

**Step 4 –** Click **Add Output** to save your settings. The Add New Output window closes.

The new output displays in the table. Click the **Edit** button to open the Output properties window
to modify these settings. See the
[Output Types](/docs/activitymonitor/7.1/admin/outputs/overview.md) topic
for additional information.

## Add Syslog Output

**Step 1 –** On the Monitored Hosts tab, select the host you want to configure and click **Add Output**.

**Step 2 –** Select **Syslog** from the dropdown menu. The Add New Output window opens.

![addnewoutputsyslog](/images/activitymonitor/7.1/admin/monitoredhosts/addnewoutputsyslog.webp)

**Step 3 –** Configure the tabs as desired.

**Step 4 –** Click **Add Output** to save your settings. The Add New Output window closes.

The new output displays in the table. Click the **Edit** button to open the Output properties window
to modify these settings. See the
[Output Types](/docs/activitymonitor/7.1/admin/outputs/overview.md) topic
for additional information.
