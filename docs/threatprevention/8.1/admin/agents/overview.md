---
title: "Agents Interface"
description: "Deploy Threat Prevention Agents to domain controllers, then view Agent status, versions, and FSMO roles, and manage logging and auto deploy settings."
sidebar_position: 40
---

# Agents Interface

Use the Agents interface to deploy Agents to the targeted domain controllers in a domain, and to
view and manage them from a centralized location. You must deploy the Agent on all domain
controllers that you want to receive event data for. After you deploy one or more Agents to a
domain, it becomes known as a targeted domain.

You can deploy the Threat Prevention Agent through any of the following methods:

- Deploy the Agent to servers through the Administration Console – You can deploy the Agent to one
  or multiple servers through the Administration Console

  :::info
  This is the recommended method for deploying the Agent.
  :::


- Manually through the Windows Agent Setup Wizard – Run the Agent executable to launch this wizard

See the [Deploy Agents](/docs/threatprevention/8.1/admin/agents/deploy/overview.md) and
[Manual Agent Deployment](/docs/threatprevention/8.1/install/agent/manual.md) topics for additional information.

Click **Agents** in the left pane to open the Agents interface.

![Agents Interface](/images/threatprevention/8.1/admin/agents/agentsinterface.webp)

## Agents Data Grid

The Agents data grid displays information on each domain where an Agent is deployed.

The upper-right corner of the data grid displays the Agent tally, indicating the number of active
Agents as well as the total number of deployed Agents. The data grid displays the following
information for an Agent:

- Domain – Targeted Active Directory domain
- Machine – Server where the Agent is deployed. Hover over data in this column to view the following
  date/time stamps:

  - Last Agent to Manager Communication – Last change event sent from the Agent to the Enterprise
    Manager
  - Last Agent Heartbeat – Last time the Enterprise Manager received a heartbeat from the Agent

    ![Warning Symbol for an Agent](/images/threatprevention/8.1/admin/agents/warningsymbol.webp)

  - AD Event Latency – Time difference between when the Agent detected the event and when
    the Enterprise Manager received it

    :::note
    When the **Send Latency Alerts** option is enabled in the
    [Event Filtering Configuration Window](/docs/threatprevention/8.1/configuration/eventfilteringconfiguration.md), a
    warning symbol appears to indicate excessive latency. This warning symbol also appears when
    the Agent fails to load the instrumentation DLL, SI.ActiveDirectoryMonitor.dll (commonly
    known as ADMonitor DLL), into the LSASS process or when it fails to load the instrumentation
    DLL to MS Exchange.
    :::


- FSMO Roles – The FSMO (Flexible Single Master Operation) roles assigned to the domain
  controller where the Agent is deployed. The column displays role names as abbreviations. For
  example, it displays 'SM' for the Schema Master role. Hover over data in this column to view the
  full names.

  :::note
  You can use the FSMO roles information in combination with a policy created for the
  [FSMO Role Monitoring Event Type](/docs/threatprevention/8.1/admin/policies/configuration/eventtype/fsmorolemonitoring.md) to view events
  about which machine acquired a FSMO role and which machine relinquished it.
  :::


- Operating System – Operating system for the machine where the Agent is deployed with version
  information, including service pack details. For example, Windows Server 2022 Standard.. For
  example, Windows Server 2019 Standard

  ![Agents Interface - Agent Statuses](/images/threatprevention/8.1/admin/agents/agentstatuses.webp)

- Status – the Agent’s current status:

  - Active (green) – The Agent is actively monitoring/blocking events and communicating with the
    Enterprise Manager
  - Active (Modules Pending) – The Agent is active, but the Windows AD Events module hasn't
    loaded due to Safe Mode. See the [Agent Safe Mode](/docs/threatprevention/8.1/admin/agents/safemode.md) topic for additional
    information.
  - Stopped (orange) – The Agent is stopped and isn't monitoring/blocking events
  - Lost Connection (red) – The Agent isn't actively communicating with the Enterprise Manager
  - No Agent (gray) – Threat Prevention found a domain controller within the targeted domain
    where the Agent isn't yet deployed

- Address – IP address of the server where the Agent is deployed. Hover over data in this column to
  view the IP address with port
- Agent Version – Installed Agent build version

  - If the Agent’s version is older than the current version available in Threat Prevention, the
    grid highlights it to indicate that Netwrix recommends an upgrade.
  - Hover over data in this column to view a listing of the Agent’s configured settings. This
    displays information on modules that are running and those that are pending (for Safe Mode).

- Available Version – Latest Agent version available in Threat Prevention
- ADMonitor Version – The installed SI.ActiveDirectoryMonitor.dll version

  (commonly known as ADMonitor DLL). The Agent and the ADMonitor DLL should have the same
  major/minor version, such as 8.1.x.x, where x.x for the DLL can be equal or higher than that of
  the Agent. Example: Agent 8.1.0.123 and DLL 8.1.0.777

- UTC Offset – Local server time zone relationship to the Universal Time (UTC)
- Last Events – Number of events reported by the Agent in the last notification to the Enterprise
  Manager
- Events In Queue – Count of events the Agent is waiting to send to the Enterprise Manager
- AD Agent – Indicates if the Agent is running in Normal Mode or Safe Mode
- Is Signed – Indicates if the Agent is signed or unsigned
- Free Space – Amount of free space on the drive the Agent is installed on
- Agent Last Stopped – Date timestamp for when the Agent was last stopped
- Build Time Stamp – Date timestamp for when the Agent version was created
- Certificate Thumbprint – The certificate used by the Agent to communicate with Enterprise Manager
- Features – Features available for the Agent and its configured modules
- FQDN – Fully-qualified domain name of the machine where the Agent is deployed
- Last Registration – The date and time when the Agent successfully connected to the Enterprise
  Manager (became Active)
- Modules – Event sources loaded and running on the Agent
- Platform – Operating system platform for the machine where the Agent is deployed, for example,
  Windows

This data grid employs features for sorting, filtering, searching, and more. See the
[ Data Grid Functionality](/docs/threatprevention/8.1/admin/navigation/datagrid.md) topic for additional information.

## Agents Action Buttons

Use the following icons above the data grid to perform various actions on the Agents
interface

| Icon                                                                                                                                           | Label                   | Action                                                                                                                                                                                                                                                                                                                                 |
| ---------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| ![Agents Interface - Export Agent List icon](/images/threatprevention/8.1/admin/agents/exporticon.webp)                 | Export Agent List…      | Save the information to an XML file for export                                                                                                                                                                                                                                                                                         |
| ![Agents Interface - Refresh Agent List icon](/images/threatprevention/8.1/admin/agents/refreshicon.webp)               | Refresh Agent List…     | Refresh the Agent information                                                                                                                                                                                                                                                                                                          |
| ![Agents Interface - Update Logging Levels icon](/images/threatprevention/8.1/admin/agents/updateloggingicon.webp)      | Update Logging Levels…  | Configure the log levels for the Agents. It opens the [Log Level Configuration Window](/docs/threatprevention/8.1/admin/agents/agents-windows/loglevelconfiguration.md).                                                                                                                                                                     |
| ![Agents Interface - Get Agent Log icon](/images/threatprevention/8.1/admin/agents/getagentlogicon.webp)                | Get Agent Log…          | Download a ZIP archive of the Agent log folders, `logs` and `ADMonitor_logs`, from the selected server. See the [Access Agent Log Files](/docs/threatprevention/8.1/admin/agents/agents-windows/loglevelconfiguration.md#access-agent-log-files) topic for additional information.                                                                                                                                             |
| ![Agents Interface - Update Agent Installer icon](/images/threatprevention/8.1/admin/agents/updateinstallericon.webp)   | Update Agent Installer  | Check with Netwrix for a newer version of the Agent Installer according to the version in use. It opens the [Agent Installer Update Window](/docs/threatprevention/8.1/admin/agents/agents-windows/agentinstallerupdate.md).                                                                                                                   |
| ![Agents Interface - Configure Auto Deploy icon](/images/threatprevention/8.1/admin/agents/autodeployicon.webp)         | Configure Auto Deploy   | If enabled, the Agent is automatically deployed to all domain controllers without an Agent. This feature requires at least one Agent to be present in the domain to detect additional domain controllers. It opens the [Configure Auto Deploy Window](/docs/threatprevention/8.1/admin/agents/agents-windows/configureautodeploy.md). |
| ![Agents Interface - Agent Enrollment Secret icon](/images/threatprevention/8.1/admin/agents/enrollmentsecreticon.webp) | Agent Enrollment Secret | Generate the enrollment secret used to deploy the Agent. Opens the [Enrollment Secret Configuration Window](/docs/threatprevention/8.1/admin/agents/agents-windows/enrollmentsecretconfiguration.md).                                                                                                                                          |
| ![Agents Interface - Deploy Agent icon](/images/threatprevention/8.1/admin/agents/deployagent.webp)                     | Deploy Agent            | Deploy the Agent to selected servers. It opens the Deploy Agents wizard. See the [Deploy Agents](/docs/threatprevention/8.1/admin/agents/deploy/overview.md) topic for additional information.                                                                                                                                         |

## Right-Click Menu

Each row in the data grid has a right-click menu. Options that don't apply to the
selected Agent are grayed out.

![Agents Interface - Right-Click Menu](/images/threatprevention/8.1/admin/agents/rightclickmenu.webp)

The right-click menu contains the following selections:

| Right-Click Command      | Description                                                                                                                                                                                                                                                                                                                                                                                                            |
| ------------------------ | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Install Agent            | Deploys the Agent to the selected machines. Opens the Deploy Agent wizard. See the [Deploy Agents](/docs/threatprevention/8.1/admin/agents/deploy/overview.md) topic for additional information.                                                                                                                                                                                                                        |
| Uninstall Agent          | Uninstalls a previously deployed Agent from its server. See the [Uninstall Agent](/docs/threatprevention/8.1/install/upgrade/uninstallagent.md) topic for additional information.                                                                                                                                                                                                                                      |
| Upgrade Agent            | Upgrades the Agent to a newer version. See the [Upgrade Agent](/docs/threatprevention/8.1/install/upgrade/agent.md) topic for additional information.                                                                                                                                                                                                                                                                  |
| Upgrade ADMonitor        | Updates the SI.ActiveDirectoryMonitor.dll (LSASS module) only rather than the entire Agent. See the [Upgrade ADMonitor](/docs/threatprevention/8.1/admin/agents/agent-management/upgradeadmonitor.md) topic for additional information.                                                                                                                                                                                      |
| Update Agent Settings    | Allows for modification of the Agent settings, such as the modules, Enterprise Manager address, or enabling/disabling the DNS Host Name Resolution option. It opens the Deploy Agent wizard. See the [Update Agent Settings](/docs/threatprevention/8.1/admin/agents/deploy/overview.md#update-agent-settings) topic for additional information.                                                                       |
| Start Agent              | Starts the Agent service on the selected machines. See the [Start Agent](/docs/threatprevention/8.1/admin/agents/agent-management/start.md) topic for additional information.                                                                                                                                                                                                                                              |
| Stop Agent               | Stops the Agent service on the selected machines. See the [Stop Agent](/docs/threatprevention/8.1/admin/agents/agent-management/stop.md) sections for additional information.                                                                                                                                                                                                                                              |
| Start Pending Modules    | Starts Agent service modules that didn't start with the Agent due to a change in LSASS (only available on Agents configured to use Safe Mode). See the [Agent Safe Mode](/docs/threatprevention/8.1/admin/agents/safemode.md) topic and the [Start Pending Modules](/docs/threatprevention/8.1/admin/agents/agent-management/startpendingmodules.md) topic for additional information.                                      |
| Harden Agent             | Prevents anyone from altering, stopping, or starting an Agent from within the local Service Control Manager. See the [Harden Agent](/docs/threatprevention/8.1/admin/agents/agent-management/harden.md) topic for additional information.                                                                                                                                                                                        |
| Soften Agent             | Unlocks the Agent so it can be controlled from within the local Service Control Manager. See the [Soften Agent](/docs/threatprevention/8.1/admin/agents/agent-management/soften.md) topic for additional information.                                                                                                                                                                                                        |
| Remove Server from List  | Removes a server from the Agent data grid. If the server has a deployed Agent, Threat Prevention adds the server back to the list the next time the Agent sends information to the Enterprise Manager. See the [Remove Server from List](/docs/threatprevention/8.1/admin/agents/agent-management/removeserver.md) topic for additional information.                                                                                          |
| Clear SQLite Agent Queue | When the Agent is unable to communicate with the Enterprise Manager, Agent events queue up in the Agents local SQLite database until the Enterprise Manager is available to accept events. The Clear SQLite Agent Queue option dumps the queue and discards all pending events. See the [Clear SQLite Agent Queue](/docs/threatprevention/8.1/admin/agents/agent-management/clearqueue.md) topic for additional information. |

For certain actions, you can select multiple Agents in the data grid and perform that action
on all of them. When multi-selection is available for an action, its right-click menu option isn't
grayed out. Agents must be in the same state to
complete a multi-select action (for example, all selected Agents must be stopped to use the Start
action).

To perform centralized Agent maintenance from the Administration Console, you must have WMI enabled
on the machine where the Agent is installed. The Soften Agent, Harden Agent, and Remove Server from
List actions are an exception. When executing the other commands, the Administration Console uses
WMI to remotely query the registry on the target Agent machines to understand where the Agent
configuration files are located (install path). Next, it uses WMI to stop the Agent service, modify
the configuration files, and restart the Agent.

See the [Firewall Ports](/docs/threatprevention/8.1/requirements/ports.md) topic for default ports required for WMI
communication. See the Microsoft
[WMI Diagnosis Utility](<https://docs.microsoft.com/en-us/previous-versions/tn-archive/ff404265(v=msdn.10)?redirectedfrom=MSDN>)
article for additional information.

## Additional Agent Considerations

Consider the following:

- Occasionally a Microsoft Security Bulletin impacting LSASS can interfere with the Agent
  instrumentation resulting in LSASS shutting down. The Agent is configured to monitor for an LSASS
  process termination shortly after a server reboot. The
  [LSASS Process Terminated](/docs/threatprevention/8.1/troubleshooting/lsass.md) alert (Operations alert) triggers
  in this event and the Agent stops. As a result, all monitoring/blocking by that Agent stops.
  To resolve the issue, either upgrade to the latest version of the Agent or upgrade
  SI.ActiveDirectoryMonitor.dll - commonly known as ADMonitor DLL (recommended). See the
  [Upgrade ADMonitor](/docs/threatprevention/8.1/admin/agents/agent-management/upgradeadmonitor.md)topic for additional information.

  :::info
  Activate an email notification for the _LSASS process terminated_ alert. See
  the
  [Enable the 'LSASS Process Terminated' Email Alert](/docs/threatprevention/8.1/troubleshooting/lsass.md#enable-the-lsass-process-terminated-email-alert)
  topic for additional information.
  :::


- In addition to the LSASS process termination check, you can configure the Agent for a Safe Mode.
  In Safe Mode, the Agent records the version of the LSASS DLLs that it hooks into during
  installation. When you restart an Agent, it compares the DLL versions with the recorded list. If
  the versions don't match, the Windows AD Events monitoring module doesn't load. The Agent’s
  status in the Agents interface changes to Active (Modules Pending), and all Active Directory
  monitoring/blocking by that Agent stops. The 'Agent Started in AD Monitor pending mode' alert
  (Operations alert) triggers in this event. To resolve the issue temporarily, the Threat
  Prevention administrator should start the pending modules. See the
  [Start Pending Modules](/docs/threatprevention/8.1/admin/agents/agent-management/startpendingmodules.md) topic for additional information. Netwrix
  also recommends upgrading SI.ActiveDirectoryMonitor.dll (commonly known as ADMonitor DLL) to
  resolve the issue permanently. See the [Upgrade ADMonitor](/docs/threatprevention/8.1/admin/agents/agent-management/upgradeadmonitor.md)
  topic for additional information.

  :::info
  Activate an email notification for this alert. See the
  [Enable Agent Started in AD Monitor Pending Mode Email Alert](/docs/threatprevention/8.1/admin/agents/safemode.md#enable-agent-started-in-ad-monitor-pending-mode-email-alert)
  topic and the [Agent Safe Mode](/docs/threatprevention/8.1/admin/agents/safemode.md) topic for additional information.

  :::
