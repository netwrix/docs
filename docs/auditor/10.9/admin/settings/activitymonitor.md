---
title: "Netwrix Activity Monitor"
description: "Connect Netwrix Activity Monitor agents to Netwrix Auditor with an enrollment code, review registered agents, and remove agents that you no longer use."
sidebar_position: 75
---

# Netwrix Activity Monitor

The **Netwrix Activity Monitor** tab connects Netwrix Activity Monitor agents to Netwrix Auditor. After
an agent enrolls, Auditor receives file activity that the agent collects from Dell PowerStore, Dell
PowerScale, and Hitachi devices. For details, see
[Netwrix Activity Monitor Items](/docs/auditor/10.9/configuration/fileservers/activitymonitor/overview.md).

To modify these settings, you must have the _Global administrator_ role. See
[Role-Based Access and Delegation](/docs/auditor/10.9/configuration/monitoring-plans/delegation.md) for more information.

## Tab settings

The **Netwrix Activity Monitor Integration** page contains the following elements:

| Element | Description |
| --- | --- |
| **Server address in SERVER[:PORT] format** | Address that Activity Monitor agents use to connect to the Auditor Server. The default port is 4507 (TCP, TLS). Click the copy icon to copy the address. |
| **Enrollment code** | One-time code that an agent uses to enroll. The code is masked. Click the copy icon to copy it. |
| **Generate enrollment code** | Creates a new enrollment code. The state text next to the button, for example **Not generated**, shows the status of the code. An expiration timer shows the time that remains before the code expires. |
| **Copy connection string** | Copies the server address and the enrollment code as one string. |
| **Open NAM Console** | Opens the Netwrix Activity Monitor console installed on the Auditor computer. |
| **Registered agents** | List of the agents that enrolled in Auditor. |
| **Agent name** | Name of the registered agent. |
| **Status** | Connection status of the agent. |
| **Last connection time** | Date and time when the agent last connected to Auditor. |
| **Remove** | Removes the agent from the list. |

## Connect an Activity Monitor agent

Complete the following steps in Auditor, and then in Activity Monitor.

**Step 1 –** In Auditor, navigate to **Settings**.

**Step 2 –** Select **Netwrix Activity Monitor**.

**Step 3 –** Click **Generate enrollment code**.

**Step 4 –** Click **Copy connection string**. Alternatively, copy **Server address in SERVER[:PORT] format** and **Enrollment code** separately.

:::note
The enrollment code is valid for 60 minutes. A new code invalidates the previous one. Auditor shows
the connection string only once, right after it generates the code. The UI displays this message: "The connection string is shown only once, right after the enrollment code is generated. Generate a new enrollment code to get it."
:::

**Step 5 –** In the Netwrix Activity Monitor console, navigate to the **Monitored Hosts & Services** tab and select the agent.

**Step 6 –** Add the Netwrix Auditor output in one of the following ways:

- On the toolbar, expand the **Add Output** list and select **Netwrix Auditor**.
- Right-click the agent and select **Add Netwrix Auditor Output**.

**Step 7 –** In the dialog box that opens, paste the connection string into the **Enrollment code** field. Click the paste button at the end of the field or use the right-click menu.

**Step 8 –** Click **Enroll**, and then click **Add Output**.

The **Netwrix Auditor** output appears in the output list of the selected agent. After the agent enrolls, it appears in **Registered agents**. Check **Status** and **Last connection
time** to verify the connection.

For example, if the Auditor Server is `auditor01.corp.local` and uses the default port, the server
address is `auditor01.corp.local:4507`. For the firewall rule, see
[Netwrix Activity Monitor Items](/docs/auditor/10.9/configuration/fileservers/activitymonitor/overview.md#ports).
## Remove an agent

To remove an agent that you no longer use:

**Step 1 –** In **Registered agents**, find the agent.

**Step 2 –** Click **Remove** in the agent row.

Auditor disconnects the agent. To connect it again, generate a new enrollment code and enroll the
agent.

## Open the Activity Monitor console

Click **Open NAM Console** to start the Netwrix Activity Monitor console installed on the Auditor
computer or to bring it to the front.

The console doesn't have to be installed on the Auditor computer. If Activity Monitor is installed
on another computer, open its console there yourself.

To configure the devices and the agents, see
[Netwrix Activity Monitor Items](/docs/auditor/10.9/configuration/fileservers/activitymonitor/overview.md).
