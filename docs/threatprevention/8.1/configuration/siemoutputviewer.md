---
title: "SIEM Output Viewer"
description: "View, verify, and troubleshoot the real-time event data Threat Prevention sends to syslog (SIEM), including host, port, protocol, SSL, and error status."
sidebar_position: 70
---

# SIEM Output Viewer

The SIEM Output Viewer window displays the event data (messages) that Threat Prevention writes to
syslog (SIEM) in real time.

- Threat Prevention sends event data generated for a policy to SIEM if you select the 'Send to SIEM'
  option for that policy on the Actions tab. See the
  [Send to SIEM](/docs/threatprevention/8.1/admin/policies/configuration/actions/overview.md#send-to-siem) topic for additional information.
- Threat Prevention sends event data generated for an analytic to SIEM if you select the 'Send Raw
  Data to SIEM' option for that analytic on the Actions tab. See the
  [Send to SIEM](/docs/threatprevention/8.1/admin/policies/configuration/actions/overview.md#send-to-siem) topic for additional information.
- Threat Prevention sends event data generated for an event/incident/policy to SIEM if you assign a
  SIEM profile to it on the [SIEM Tab](/docs/threatprevention/8.1/configuration/systemalerting/siem.md) of the System Alerting Window.

While you can also use third-party tools like
[Kiwi Syslog Server](https://www.solarwinds.com/free-tools/kiwi-free-syslog-server) to view the
output, the SIEM Output Viewer window may serve as a troubleshooting tool to view and verify the
actual data Threat Prevention sends to syslog (SIEM) in real time.

To view real time data (messages) that Threat Prevention sends to SIEM:

**Step 1 –** Click **Configuration** > **SIEM Output Viewer** on the menu; the SIEM Output Viewer
window opens. This window is only available to Threat Prevention administrators.

![SIEM Output Viewer window](/images/threatprevention/8.1/admin/configuration/siemoutputviewer.webp)

**Step 2 –** Click **Start**. As events occur and Threat Prevention writes to syslog (sends
event/policy/analytics data to SIEM) in real time, the window displays them.

**Step 3 –** The **Autoscroll** checkbox enables or disables automatic scrolling of the log display.

- When enabled, the SIEM Output Viewer window automatically scrolls down to show the latest incoming
  messages in real time.
- When disabled, you must scroll manually and review log entries without the display
  automatically jumping to the newest message.

**Step 4 –** For each message, the window displays the following:

- Event: Time Logged – Timestamp for when the event was monitored/blocked. The specified time is the
  local time for the server where the Agent is deployed.Hover over the data in this column to view
  the local time (of the Enterprise Manager) and UTC time simultaneously.
- Host – The IP address or name of the SIEM server, configured in the SIEM server settings
- Port – The port number to communicate with the SIEM server, configured in the SIEM server settings
- Protocol – The protocol set when configuring the SIEM server, i.e., TCP or UDP
- SSL – Shows whether Threat Prevention uses SSL when sending data to SIEM (applies if TCP is set as the protocol)
- Message – The actual data sent to syslog
- Status – This field is empty if the message sends successfully. Otherwise, it contains the
  text of the received error, for example, 'Connection timeout'

You can select a row and use Ctrl+C to copy the data displayed in it. Then paste it to another
application like Notepad to examine it in detail.

:::note
The host, port, protocol, and SSL columns display the settings configured for the SIEM
server where the respective message is sent. See the
[Configure a SIEM Server ](/docs/threatprevention/8.1/configuration/systemalerting/siem.md#configure-a-siem-server) topic for additional
information.
:::


This data grid employs features for sorting, filtering, searching, and more.

- Right-click anywhere in the column header to get a menu with several options to sort the data in
  the grid. See the
  [Data Grid Right-Click Menu](/docs/threatprevention/8.1/admin/navigation/rightclickmenus.md#data-grid-right-click-menu) topic
  for additional information.
- The Group by Box ribbon above the header row affects how much data the grid displays. See the
  [Sort Data](/docs/threatprevention/8.1/admin/navigation/datagrid.md#sort-data) topic for additional information.
- You can reorder columns and remove them from the data grid. You can add removed columns back
  through the [Customization Window](/docs/threatprevention/8.1/admin/navigation/datagrid.md#customization-window).
- The Search icon opens the **Enter text to search…** textbox where you can search for the required
  data in the data grid. See the [Search Data](/docs/threatprevention/8.1/admin/navigation/datagrid.md#search-data) topic for
  additional information.

**Step 5 –** Click **Save** to save the displayed data to a text file or **Clear** to clear the
data.

When you click **Save**, the Save As dialog box opens, where you can select a location to save
the text file.
