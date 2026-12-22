---
title: "Nutanix"
description: "Learn how to add a Nutanix Files host to Activity Monitor, from choosing the agent and network adapter to configuring operations and log file or Syslog output."
sidebar_position: 100
---

# Nutanix

**Understanding File Activity Monitoring**

The Activity Monitor can be configured to monitor the following:

- Ability to collect all or specific file activity for specific values or specific combinations of
  values

It lets you feed activity data to SIEM products. The following dashboards have been
specifically created for Activity Monitor event data:

- For IBM® QRadar®, see the
  [Netwrix File Activity Monitor App for QRadar](/docs/activitymonitor/10.2/integrations/siem/qradar/overview.md) for additional
  information.
- For Splunk®, see the [File Activity Monitor App for Splunk](/docs/activitymonitor/10.2/integrations/siem/splunk/overview.md) for
  additional information.

It also lets you feed activity data to other Netwrix products:

- Netwrix Access Analyzer
- Netwrix Threat Prevention
- Netwrix Threat Manager

Before adding a Nutanix files host to the Activity Monitor, the prerequisites for the target
environment must be met. See
[Nutanix Files Activity Auditing Configuration](/docs/activitymonitor/10.2/configuration/data-sources/nas/nutanix-activity.md) for more
information.

:::tip
Remember, the Activity Agent must be deployed to a Windows server that acts as a proxy for
monitoring the target environment.
:::


## Network Adapter for Nutanix File Server

Ensure that the correct network adapter is specified in the Network page for an agent before adding
a Nutanix file server to be monitored.

![nutanixnetworkadapter](/images/activitymonitor/9.0/admin/monitoredhosts/add/nutanixnetworkadapter.webp)

The agent registers the IP address of the network adapter in the Nutanix auditing configuration for
activity delivery. Nutanix Files server connects to the agent using the TCP port 4501. See the
[Network Tab](/docs/activitymonitor/10.2/admin/agents/properties/network.md) topic for additional information.

## Add Nutanix Host

**Step 1 –** In Activity Monitor, go to the Monitored Hosts & Services tab and click **Add**. The Add New Host
window opens.

![Choose Agent](/images/activitymonitor/9.0/admin/monitoredhosts/add/addagent01.webp)

**Step 2 –** On the Choose Agent page, select the Agent to monitor the file server from the
dropdown list. Click **Next**.

![Add Host](/images/activitymonitor/9.0/admin/monitoredhosts/add/addhost02.webp)

**Step 3 –** On the Add Host page, select the **Nutanix Files** radio button and enter the file
server name. Click **Next**.

![Nutanix Options](/images/activitymonitor/9.0/admin/monitoredhosts/add/nutanixoptions_04.webp)

**Step 4 –** On the Nutanix Options page, enter the user name and password.

:::note
The credentials used on the Nutanix Options page are for the Nutanix user having REST API
access.
:::


- Protocol – Select from the following options in the dropdown list:
    - Auto Detect
    - HTTPS
    - HTTPS, ignore certificate errors
- Connect – Click **Connect** to connect to the Nutanix device using the selected protocol and
  validate the connection.

Click **Next**.

![Configure Operations](/images/activitymonitor/9.0/admin/monitoredhosts/add/nutanixoptions_05.webp)

**Step 5 –** On the Configure Operations page, select the File Operations and Directory Operations
to be monitored.

Click **Next**.

![Configure Operations](/images/activitymonitor/9.0/admin/monitoredhosts/add/nutanixoptions_06.webp)

**Step 6 –** On the Configure Basic Operations page, choose which settings to enable. The “Log
files” are the activity logs created by the activity agent on the agent's server. Select one of the
following options:

- Report account names: Adds an Account Name column in the generated TSV files.
- Add C:\ to the beginning of the reported file paths: Adds ‘C:\” to file paths to be displayed like
  a Windows file path:
    - Display example if checked: C:\Folder\file.txt
    - Display example if unchecked: /Folder/file.text
- Report operations with millisecond precision - Changes the timestamps of events being recorded in
  the TSV log file for better ordering of events if multiple events occur within the same second.
    - Access Analyzer 8.1+ is required to use this feature.

Click **Next**.

![Where to log the activity](/images/activitymonitor/9.0/admin/monitoredhosts/add/nutanixoptions_07.webp)

**Step 7 –** On the Where To Log The Activity page, select whether to send the activity to either a
Log File or Syslog Server. Click **Next**.

:::note
An option must be selected before moving to the next step.
:::


![File Output](/images/activitymonitor/9.0/admin/monitoredhosts/add/nutanixoptions_08.webp)

**Step 8 –** If Log File is selected on the Where To Log The Activity page, configure the File
Output page.

- Specify output file path – Specify the file path where TSV log files are saved on the agent's
  server. Click the ellipses button (...) to open the Windows Explorer to navigate to a folder
  destination. Click **Test** to test if the path works.
- Period to keep Log files – The system deletes log files after the number of days you enter elapses.
  The default is 10 days. Use the dropdown to specify whether to keep the Log files for a
  set amount of Minutes, Hours, or Days. This setting applies to both the local files on the agent's
  server and to the archived files.
- This log file is for Access Analyzer – Enable this option to have Access Analyzer collect this
  monitored host configuration

    :::info
    Identify the configuration to be read by Access Analyzer when integration is
    available.
    :::


    :::note
    While Activity Monitor can have multiple configurations for log file outputs per host,
    Access Analyzer can only read one of them.
    :::


- Add header to Log files – Adds headers to TSV files. This is used to feed data into Splunk.

    :::note
    Access Analyzer doesn't support log files with the header.
    :::


Click **Next**.

![Syslog Output](/images/activitymonitor/9.0/admin/monitoredhosts/add/nutanixoptions_09.webp)

**Step 9 –** If Syslog Server is selected on the Where To Log The Activity page, configure the
Syslog Output page.

- Syslog server in SERVER[:PORT] format – Enter the **Syslog server name** with a SERVER:Port format
  in the textbox.
    - The server name can be short name, fully qualified name (FQDN), or IP Address, as long as the
      organization’s environment can resolve the name format used.
- Syslog Protocol – Identify the **Syslog protocol** to be used for the Event stream. The dropdown
  menu includes:

    - UDP
    - TCP
    - TLS

    The TCP and TLS protocols add the **Message framing** dropdown menu. See the
    [Syslog Tab](/docs/activitymonitor/10.2/configuration/outputs/syslog/syslog.md) topic for additional information.

- The Test button sends a test message to the Syslog server to check the connection. A green check
  mark or red will determine whether the test message has been sent or failed to send. Messages vary
  by Syslog protocol:

    - UDP – Sends a test message and doesn't verify connection
    - TCP/TLS – Sends test message and verifies connection
    - TLS – Shows error if TLS handshake fails

    See the [Syslog Tab](/docs/activitymonitor/10.2/configuration/outputs/syslog/syslog.md) topic for additional information.

Click **Finish**.

![nutanixoptions_10](/images/activitymonitor/9.0/admin/monitoredhosts/add/nutanixoptions_10.webp)

The added Nutanix host is displayed in the monitored hosts/service table. Once a host has been added for
monitoring, configure the outputs you want. See the [Output for Monitored Hosts](/docs/activitymonitor/10.2/configuration/monitored-hosts/output/output.md) topic
for additional information.

## Host Properties for Nutanix

Configuration settings can be edited through the tabs in the host’s Properties window. The
configurable host properties are:

- [Nutanix Tab](/docs/activitymonitor/10.2/configuration/monitored-hosts/properties/nutanix.md)
- [Inactivity Alerts Tab](/docs/activitymonitor/10.2/configuration/monitored-hosts/properties/inactivityalerts.md)

See the [Host Properties Window](/docs/activitymonitor/10.2/configuration/monitored-hosts/properties/overview.md) topic for additional information.
