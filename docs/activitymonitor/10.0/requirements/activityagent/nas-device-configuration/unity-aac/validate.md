---
title: "Validate Setup"
description: "Check the Dell CEE registry key settings and services for Activity Monitor when events aren't registering, and collect CEE debug logs for Netwrix Support."
sidebar_position: 30
---

# Validate Setup

After the Activity Monitor agent is configured to monitor the Dell device, the automated
configuration must be validated to ensure events are being monitored.

## Validate CEE Registry Key Settings

:::note
See the
[Configure Dell Registry Key Settings](/docs/activitymonitor/10.0/requirements/activityagent/nas-device-configuration/celerra-vnx-aac/installcee.md#configure-dell-registry-key-settings)
topic for information on manually setting the registry key.
:::


After you deploy and configure the Activity Monitor activity agent to monitor the Dell device, it automatically configures the Dell CEE if the CEE is on the same server. If the Dell CEE is on a different server, configure it manually in the rare situations where you must deploy the CEE to a separate Windows proxy server.

If the monitoring agent isn't registering events, validate that the EndPoint is accurately set.
Open the Registry Editor (run regedit). For the synchronous real-time delivery mode (AUDIT), use the
following steps.

**Step 1 –** Navigate to the following windows registry key:

**HKEY_LOCAL_MACHINE\SOFTWARE\EMC\CEE\CEPP\Audit\Configuration**

![registryeditorendpoint](/images/activitymonitor/9.0/config/dellunity/registryeditorendpoint.webp)

**Step 2 –** Ensure that the Enabled parameter is set to 1.

**Step 3 –** Ensure that the EndPoint parameter contains an address string for the Activity Monitor
agent in the following formats:

- For the RPC protocol, `StealthAUDIT@'ip-address-of-the-agent'`

- For the HTTP protocol,` StealthAUDIT@http://'ip-address-of-the-agent':'port'`

:::note
All protocol strings are case sensitive. The EndPoint parameter may also contain values
for other applications, separated with semicolons.
:::


**Step 4 –** If you changed any of the settings, restart the CEE Monitor service.

**For Asynchronous Bulk Delivery Mode**

For the asynchronous bulk delivery mode with a cadence based on a time period or a number of events
(VCAPS), use the following steps.

**Step 1 –** Navigate to the following windows registry key:

**HKEY_LOCAL_MACHINE\SOFTWARE\EMC\CEE\CEPP\VCAPS\Configuration**

**Step 2 –** Ensure that the Enabled parameter is set to 1.

**Step 3 –** Ensure that the EndPoint parameter contains an address string for the Activity Monitor
agent in the following formats:

- For the RPC protocol, `StealthVCAPS@'ip-address-of-the-agent'`
- For the HTTP protocol, `StealthVCAPS@http://'ip-address-of-the-agent':'port'`

:::note
All protocol strings are case sensitive. The EndPoint parameter may also contain values
for other applications, separated with semicolons.
:::


**Step 4 –** Ensure that the FeedInterval parameter is set to a value between 60 and 600; the
MaxEventsPerFeed - between 10 and 10000.

**Step 5 –** If you changed any of the settings, restart the CEE Monitor service.

Set the following values under the Data column:

- Enabled – 1
- EndPoint – StealthAUDIT

If this is configured correctly, validate that the Dell CEE services are running. See the Validate
Dell CEE Services are Running topic for additional information.

## Validate Dell CEE Services are Running

After the Activity Monitor Activity Agent has been configured to monitor the Dell device, the Dell
CEE services should be running. If the Activity Agent isn't registering events and the EndPoint is
set accurately, validate that the Dell CEE services are running. Open the Services (run
`services.msc`).

![services](/images/activitymonitor/9.0/config/dellpowerstore/services.webp)

The following services laid down by the Dell CEE installer should have Running as their status:

- Dell CAVA
- Dell CEE Monitor

## CEE Debug Logs

If an issue arises with communication between the Dell CEE and the Activity Monitor, the debug logs
need to be enabled for troubleshooting purposes. Follow the steps.

**Step 6 –** In the Activity Monitor Console, change the **Trace level** value in the lower right
corner to Trace.

**Step 7 –** In the Activity Monitor Console, select all Dell hosts from the Monitored Hosts & Services tab
and Disable monitoring.

**Step 8 –** Download and install the Debug View tool from Microsoft on the CEE server:

**> [https://docs.microsoft.com/en-us/sysinternals/downloads/debugview](https://docs.microsoft.com/en-us/sysinternals/downloads/debugview)**

**Step 9 –** Open the Registry Editor (run regedit). Navigate to following location:

**HKEY_LOCAL_MACHINE\SOFTWARE\EMC\CEE\Configuration**

**Step 10 –** Right-click **Debug** and select Modify. The Edit DWORD Value window opens. In the
Value data field, enter the value of 3F. Click OK, and the Edit DWORD Value window closes.

:::note
If the Debug DWORD Value doesn't exist, it needs to be added.
:::


**Step 11 –** Right-click **Verbose** and select Modify. The Edit DWORD Value window opens. In
the Value data field, enter the value of 3F. Click OK, and the Edit DWORD Value window closes.

:::note
If the Verbose DWORD Value doesn't exist, it needs to be added.
:::


**Step 12 –** Run the Debug View tool (from Microsoft). In the Capture menu, select the following:

- Capture Win32
- Capture Global Win32
- Capture Events

**Step 13 –** In the Activity Monitor Console, select all Dell hosts from the Monitored Hosts & Services tab
and Enable monitoring.

**Step 14 –** Generate some file activity on the Dell device. Save the Debug View Log to a file.

**Step 15 –** Send the following logs to [Netwrix Support](https://www.netwrix.com/support.html):

- Debug View Log (from Dell Debug View tool)
- Use the **Collect Logs** button to collect debug logs from the activity agent

:::info
After the logs have been gathered and sent to Netwrix Support, reset these
configurations.

:::
