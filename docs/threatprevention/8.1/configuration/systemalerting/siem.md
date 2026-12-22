---
title: "SIEM Tab"
description: "Configure a SIEM server and profiles in Netwrix Threat Prevention, assign them to events, set suppression times, and add custom SIEM mapping files."
sidebar_position: 30
---

# SIEM Tab

Alert notification via SIEM sends event notifications to a SIEM product using UDP or TCP protocol.
Before you can enable SIEM alerting, you must configure the SIEM server.

To set up what events receive notifications:

**Step 1 –** Click **Configuration** > **Alerts** on the menu. The Netwrix Threat Prevention System
Alerting window opens.

**Step 1 –** Click the **SIEM** tab.

**Step 2 –** Click **Configure** to configure a SIEM server. See the Configure a SIEM Server topic
for additional information.

**Step 3 –** After you configure the server, click **Events** on the **SIEM** tab.

![Netwrix Threat Prevention System Alerting window - SEIM tab](/images/threatprevention/8.1/admin/configuration/systemalerting/seim.webp)

**Step 4 –** Click the button next to Disabled to toggle the setting to **Enabled**.

**Step 5 –** Select an event category (Security, Operations, Configuration, Analytics, Policies) in
the left pane.

You can set a SIEM mapping file for each type of event category, as discussed in the Configure a
SIEM Server topic.

**Step 6 –** Check the checkbox for the event/incident/policy for which you want to trigger SIEM
notifications.

**Step 7 –** Click the **Select Profile, please** dropdown menu for an event/incident/policy and
select a SIEM Profile to assign to it. When Threat Prevention generates an alert for the
event/incident/policy, it sends a notification to the SIEM server specified in the SIEM Profile.

- For policies, you can assign multiple profiles by either checking the profiles you want or the
  Select All option. Click **OK** in the dropdown menu to confirm the selection.

You can assign a profile to as many events as required.

**Step 8 –** For the Security, Operations, and Configuration event categories, the Suppression time
option is also available for each event. Use it to prevent Threat Prevention from generating alerts
for an event for a specified time period. This limits the volume of repeat alerts for the respective
event.

Click **Suppression time** for an event and select an option from the dropdown menu:

- A duration ( 1 min, 2 min, 5 min, 10 min, 30 min, 60 min) – After Threat Prevention generates an
  alert for the event, it doesn't generate another alert for it during the next X minutes (X is
  the duration you selected) even if the event occurs.
- Disabled – Threat Prevention doesn't suppress alerts

**Example**

You select a suppression time of 30 minutes for an event. Threat Prevention then generates an alert
for that event. If the event occurs again within the next 30 minutes, Threat Prevention doesn't
generate another alert.

Use the suppression time feature to handle situations where an event such as Agent Latency generates
numerous alerts and freezes the Enterprise Manager and Administration Console.

**Step 9 –** For Analytics, choose whether to enable Ongoing Attack Alerts. When checked,
Threat Prevention sends periodic reminders of an ongoing attack if it continues after the initial
notification.

**Step 10 –** Click **OK** to save the settings.

Threat Prevention now sends SIEM notifications for the selected events/incidents/policies to the
SIEM product configured in the assigned SIEM profile. The
[SIEM Output Viewer](/docs/threatprevention/8.1/configuration/siemoutputviewer.md) window also displays all notifications sent to SIEM.

## Configure a SIEM Server

You can create multiple profiles across SIEM servers to serve different alerting functions. Follow
the steps to configure one or more SIEM servers for alerting.

![Netwrix Threat Prevention System Alerting window – SEIM tab – Configure SEIM Server](/images/threatprevention/8.1/admin/configuration/systemalerting/seimserver.webp)

**Step 1 –** Click **Configuration** > **Alerts** on the menu. The Netwrix Threat Prevention System
Alerting window opens.

**Step 1 –** On the SIEM tab, click **Configure**.

**Step 2 –** In the SIEM Profiles area, click the Add (+) button to create a new SIEM profile. To
rename the default text, select the name string and enter the new profile name.

:::info
For each profile, use a unique name for easy identification.
:::


**Step 3 –** Use the Protocol dropdown menu to select either protocol:

- UDP
- TCP – If selected, the Require SSL/TLS checkbox displays. If needed, check this box and
  ensure the certificate is saved in the certificate store.

**Step 4 –** In the Host Address box, provide either an IP address or server name for the SIEM
server.

**Step 5 –** In the Port box, provide the port number to communicate with the SIEM server.

**Step 6 –** Use the Mapping File for Events dropdown menu to select the SIEM product to receive
policy event notifications. Use the gear icon to the right of the dropdown to import a
custom mapping file. These mapping file formats are specifically designed for policy events.

**Step 7 –** Use the Mapping File for System Alerts dropdown menu to select the SIEM product to
receive Threat Prevention Security, Threat Prevention Operations, and Threat Prevention
Configuration event alerts.

Use the gear icon to the right of the dropdown to import a custom mapping file. These
mapping file formats are specifically designed for Threat Prevention system events.

**Step 8 –** Use the Mapping File for Authentication Analytics dropdown menu to select the SIEM
product to receive Authentication Analytics incident alerts.

Use the gear icon to the right of the dropdown to import a custom mapping file. These
mapping file formats are specifically designed for Analytics incidents.

**Step 9 –** Use the Mapping File for File Analytics dropdown menu to select the SIEM product to
receive File Analytics incident alerts.

Use the gear icon to the right of the dropdown to import a custom mapping file. These
mapping file formats are specifically designed for Analytics incidents.

**Step 10 –** _(Optional)_ Use the **Test** button to confirm the configuration settings.

**Step 11 –** Click **OK** to save the settings.

After you configure a SIEM server, assign it to events using the System Alerting window’s SIEM Tab or
the [Actions Tab](/docs/threatprevention/8.1/admin/policies/configuration/actions/overview.md) of a policy or the
[Actions Tab](/docs/threatprevention/8.1/admin/templates/configuration/actions.md) of a policy template.

**IBM QRadar Integration**

Netwrix has created a custom app for integration between Threat Prevention and QRadar. See the
[Active Directory App for QRadar](/docs/threatprevention/8.1/integrations/siemdashboard/qradar/overview.md) topic for additional
information. There is also a custom app for File Activity, that can receive data from either Threat
Prevention or Netwrix Activity Monitor. See the
[Netwrix Activity Monitor Documentation](https://helpcenter.netwrix.com/category/activitymonitor)
for additional information.

**Splunk Integration**

Netwrix has created custom apps for integration between Threat Prevention and Splunk. See the
[Active Directory App for Splunk](/docs/threatprevention/8.1/integrations/siemdashboard/activedirectory/overview.md) topic
and the [Threat Hunting App for Splunk](/docs/threatprevention/8.1/integrations/siemdashboard/threathunting/overview.md)
topic for additional information. There is also a custom app for File Activity, that can receive
data from either Threat Prevention or Netwrix Activity Monitor. See the
[Netwrix Activity Monitor Documentation](https://helpcenter.netwrix.com/category/activitymonitor)
for additional information.

## Add a Custom SIEM Mapping File

You can add custom SIEM mapping files. First create the mapping file and save it at a location
that the Administration Console can access. Threat Prevention stores the default mapping files in
the following folder:

**…\Netwrix\Netwrix Threat Prevention\SIWinConsole\SIEMTemplates\**

To add a custom SIEM mapping file:

![SIEM tab - Gear icon for Custom Mapping File](/images/threatprevention/8.1/admin/configuration/systemalerting/geariconformappingfile.webp)

**Step 1 –** Click **Configuration** > **Alerts** on the menu. The Netwrix Threat Prevention System
Alerting window opens.

**Step 2 –** On the SIEM tab, click **Configure**.

**Step 3 –** Click the **gear** icon for an alert type to open the SIEM Templates window. The new
mapping file is only available for the specific type you select.

![SIEM Templates window](/images/threatprevention/8.1/admin/configuration/systemalerting/siemtemplates.webp)

**Step 4 –** Click **Add** (+) to open the Import SIEM Mapping File window.

![Import SIEM Mapping File window](/images/threatprevention/8.1/admin/configuration/systemalerting/importfile.webp)

**Step 5 –** Select the mapping file you want and click **Open**. The SIEM Mapping File window closes
and the selected mapping file appears in the SIEM Templates window. It is now available in the
dropdown menu. Click **Close**.

**Step 6 –** Click **OK** to save the settings.

You can now select the new mapping file from the dropdown menu for the respective alert type.
