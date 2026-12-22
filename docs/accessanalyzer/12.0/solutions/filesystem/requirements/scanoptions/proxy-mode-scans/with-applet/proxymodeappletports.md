---
title: "Proxy Mode with Applet Port Requirements"
description: "Review the firewall ports Access Analyzer needs for proxy mode with applet scans, including SMB, certificate exchange, and NetApp and Windows file server rules."
sidebar_position: 20
---

# Proxy Mode with Applet Port Requirements

The following firewall settings are required for communication between Access Analyzer and the
proxy server when running Access Auditing (FSAA) and/or Sensitive Data Discovery Auditing scans in
proxy mode with applet:

| Communication Direction                                  | Protocol | Ports | Description                              |
| -------------------------------------------------------- | -------- | ----- | ---------------------------------------- |
| Access Analyzer Console to Windows Proxy Server          | TCP      | 445   | SMB                                      |
| Between Access Analyzer Console and Windows Proxy Server | TCP      | 8767  | FSAA Applet Certificate Exchange         |
| Between Access Analyzer Console and Windows Server       | TCP      | 8766  | FSAA Applet HTTPS communication security |

:::note
The FSAA applet https requests configuration port 8766 and the FSAA Applet Certificate
Exchange port 8767 can be customized on the Applet Settings page of the File System Access Auditor
Data Collector Wizard.
:::


The following firewall settings are required for communication between the proxy server and the
target host when running Access Auditing (FSAA) and/or Sensitive Data Discovery Auditing scans in
proxy mode with applet:

| Communication Direction                    | Protocol | Ports | Description |
| ------------------------------------------ | -------- | ----- | ----------- |
| Windows Proxy Server to File Server/Device | TCP      | 445   | SMB         |

## Additional Firewall Rules for NetApp Data ONTAP Devices

:::tip
Remember, NetApp communication security is configured on the Scan Settings page of the File System
Access Auditor Data Collector Wizard. One additional firewall setting is required when targeting
either a NetApp Data ONTAP 7-Mode device or a NetApp Data ONTAP Cluster-Mode device. The required
setting is dependent upon how the NetApp communication security option is configured:
:::


| Communication Direction                  | Protocol | Ports | Description                         |
| ---------------------------------------- | -------- | ----- | ----------------------------------- |
| Access Analyzer Console to NetApp Device | TCP      | 80    | HTTP NetApp communication security  |
| Access Analyzer Console to NetApp Device | TCP      | 443   | HTTPS NetApp communication security |

## Additional Firewall Rules for Windows File Servers

The following firewall setting is also required when targeting a Windows file server:

| Communication Direction                   | Protocol | Ports | Description                |
| ----------------------------------------- | -------- | ----- | -------------------------- |
| Access Analyzer Console to Windows Server | TCP      | 135   | for pre-scan access checks |

:::info
Configure target hosts to respond to ping requests.

:::
