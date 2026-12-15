---
title: "Send Active Directory Event Data from Netwrix Threat Prevention to Netwrix Access Analyzer"
description: "Configure Netwrix Threat Prevention to send Active Directory event data to Netwrix Activity Monitor so Netwrix Access Analyzer can collect it for auditing."
sidebar_position: 20
---

# Send Active Directory Event Data from Netwrix Threat Prevention to Netwrix Access Analyzer

When you configure Netwrix Threat Prevention to monitor a domain, you can provide the event data
collected by the policies to Netwrix Access Analyzer (formerly Enterprise Auditor) for auditing and
analysis. This is accomplished by configuring Threat Prevention to send data to Netwrix Activity
Monitor, which in turn creates the activity log files that Access Analyzer collects.

:::note
You can only configure Threat Prevention to send event data to one Netwrix application,
either Netwrix Activity Monitor or Netwrix Threat Manager but not both. However, you can configure
the Activity Monitor with outputs for Access Analyzer and Threat Manager.
:::


Configure this integration.

:::info
As a best practice, use the API Server option of the Activity Monitor for
this integration between Threat Prevention and Access Analyzer.
:::


**Step 1 –** In the Threat Prevention Administration Console, click **Configuration** > **Netwrix
Threat Manager Configuration** on the menu. The Netwrix Threat Manager Configuration window opens.

**Step 2 –** On the Event Sink tab, configure the following:

- Netwrix Threat Manager URI – Enter the name of the Activity Monitor agent host and port, which is
  4499 by default, in the following format:

    `amqp://localhost:4499`

    You must use localhost, even if Activity Monitor and Threat Prevention are installed on
    different servers.

- App Token – Leave this field blank for integration with Activity Monitor
- Policies – The table displays all policies created in Threat Prevention along with a State icon
  indicating if the policy is active. Check the **Send** box for the policies you want that monitor
  the target domain activity.

**Step 3 –** Click **Save**.

Threat Prevention now sends all real-time event data from the selected policies to Activity
Monitor. You can add additional policies to this data stream through the Netwrix Threat Manager
Configuration window or by selecting the **Send to Netwrix Threat Manager** option on the Actions
tab of the respective policy.
