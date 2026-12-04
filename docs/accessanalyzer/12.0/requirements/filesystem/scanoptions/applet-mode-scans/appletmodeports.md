---
title: "Applet Mode Port Requirements"
description: "Review the firewall ports Access Analyzer needs for FSAA and Sensitive Data Discovery Auditing scans in applet mode: TCP 445 (SMB), 8767, and 8766."
sidebar_position: 20
---

# Applet Mode Port Requirements

The following firewall settings are required when executing the Access Auditing (FSAA)
and/or Sensitive Data Discovery Auditing scans in applet mode for communication between Access
Analyzer and the host:

| Communication Direction                            | Protocol | Ports | Description                              |
| -------------------------------------------------- | -------- | ----- | ---------------------------------------- |
| Access Analyzer Console to Windows Server          | TCP      | 445   | SMB                                      |
| Between Access Analyzer Console and Windows Server | TCP      | 8767  | FSAA Applet Certificate Exchange         |
| Between Access Analyzer Console and Windows Server | TCP      | 8766  | FSAA Applet HTTPS communication security |

:::note
The FSAA applet https requests configuration port 8766 and the FSAA Applet Certificate
Exchange port 8767 can be customized on the Applet Settings page of the File System Access Auditor
Data Collector Wizard.
:::


:::info
Configure target hosts to respond to ping requests.

:::
