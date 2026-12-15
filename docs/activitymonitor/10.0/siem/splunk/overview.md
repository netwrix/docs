---
title: "File Activity Monitor App for Splunk"
description: "Install the Netwrix File Activity Monitor App for Splunk and configure a UDP data input so Activity Monitor or Threat Prevention events reach Splunk."
sidebar_position: 20
---

# File Activity Monitor App for Splunk

Netwrix File Activity monitoring solutions enable organizations to successfully, efficiently,
and affordably monitor file access and permission changes across Windows and Network Attached
Storage (NAS) file systems in real-time. Using the preconfigured Netwrix File Activity Monitor
App for Splunk, users can quickly understand all file activities as a whole, for specific resources
or users, as well as patterns of activity indicative of threats such as crypto ransomware or data
exfiltration attempts. With full control over the data, users can create custom searches, all while
enabling Splunk to correlate file system activity with any log source.

This document describes how to integrate Netwrix products with the Netwrix File Activity
Monitor App for Splunk found in Splunkbase. Any Netwrix product can be configured to monitor file
system activity and send the monitored events to Splunk. After installing this app, ensure that
either theActivity Monitor, Threat Prevention, or Access Analyzer has been configured to send events
to Splunk. See the product user guide on the
[Netwrix Technical Knowledge Center](https://helpcenter.netwrix.com/) for additional information.

## App Installation in Splunk

After downloading the Netwrix File Activity Monitor App for Splunk from [Splunkbase](https://splunkbase.splunk.com/), follow the
[guide](https://docs.splunk.com/Documentation/AddOns/released/Overview/Installingadd-ons) provided by
Splunk to install the app.

:::note
to use the Ransomware dashboard within the app, install
[Splunk User Behavior Analytics](https://www.splunk.com/en_us/products/premium-solutions/user-behavior-analytics.html)
(any version) and the [Machine Learning Toolkit](https://splunkbase.splunk.com/app/2890/) app for
Splunk (version 2.0.0+).
:::


The Netwrix: File Activity Monitor tab will appear within the Splunk web interface. Once
installation of the Netwrix File Activity Monitor App for Splunk is complete, it must be
configured to receive data from either theActivity Monitor or Threat Prevention.

## Initial Configuration of the Splunk App

To configure Splunk to receive data from Netwrix products, complete the following steps:

**Step 1 –** Determine the IP Address of the Splunk Console, e.g. run the ifconfig command. This
information is required for the following sections:

- See the Syslog Tab section in the
  [Netwrix Activity Monitor Documentation](https://helpcenter.netwrix.com/category/activitymonitor)
  for information on how to configure the Activity Monitor to send data to QRadar.
- See the SIEM Tab section in the
  [Netwrix Threat Prevention Documentation](https://helpcenter.netwrix.com/category/threatprevention)
  for information on how to configure Threat Prevention to send data to QRadar.

**Step 2 –** Navigate to the Settings menu in the Splunk web interface and click Data Inputs.

**Step 3 –** Select UDP.

**Step 4 –** Click New and add a new data input with Port 514. If another Splunk UDP input is
already using 514, another value (515 or higher) can be used as long as it isn't blocked by the
network. Remember to configure the port within the Netwrix product configuration to align with
this change.

**Step 5 –** Click Next.

**Step 6 –** Under Input Settings, enter the following information:

- Source Type – Enter one of the following options:
    - For data coming from the Netwrix Activity Monitor – NAM
    - For data coming from Threat Prevention – ThreatPrevention
- App context – Select Search and Reporting
- Host – Select IP
- Index – Select Default

**Step 7 –** Review and save the new settings. Remember, before using the Netwrix File
Activity Monitor App for Splunk, the related Netwrix products must be configured to send data to
Splunk.

**Step 8 –** Test that the configuration is working correctly. Check the **Search and Reporting**
app inside of the web console for Splunk (search for **NAM or ThreatPrevention**). There should be
logs of events which are generated as soon as Splunk starts receiving data. If there are no events,
use a packet sniffer to ensure that packets are being sent correctly between the hosts, and diagnose
any possible network issues.

The Netwrix File Activity Monitor App for Splunk can now display activity data from either the
Netwrix Activity Monitor or Netwrix Threat Prevention.
