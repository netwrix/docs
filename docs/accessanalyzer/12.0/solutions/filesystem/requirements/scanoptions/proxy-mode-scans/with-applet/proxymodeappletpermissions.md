---
title: "Proxy Mode with Applet Permissions"
description: "Learn the permissions, privileges, and account requirements for File System scans in Proxy Mode with Applet in Access Analyzer, and how to verify the setup."
sidebar_position: 10
---

# Proxy Mode with Applet Permissions

When File System scans are run in proxy mode with applet, it means the File System applet is deployed to the Windows proxy server when the job is executed to conduct data collection. The proxy server where the applet is deployed initiates data collection processing and uses a local mode-type scan to each of the target hosts. The final step in data collection is to compress and transfer the data collected in the SQLite databases, or Tier 2 databases, back to the Access Analyzer Console server.

Configure the credentials with the following rights on the proxy servers:

- Group membership in the local Administrators group
- Granted the Backup files and directories local policy privilege
- Granted the Log on as a batch privilege

Additionally, the credential must have `WRITE` access to the `…\StealthAUDIT\FSAA` folder in the installation directory on the proxy server as well as on the Access Analyzer Console server. Whichever account runs the job needs this access — either the user account running the Access Analyzer application, when you execute jobs manually within the console, or the Schedule Service Account assigned within Access Analyzer, when jobs run as scheduled tasks.

:::tip
Remember, Remote Registry Service must be enabled on the host where the applet is deployed (for
Applet Mode or Proxy Mode with Applet scans) to determine the system platform and where to deploy
the applet.
:::


:::warning
The local policy, “Network access: Don't allow storage of passwords and credentials
for network authentication” must be disabled for the applet to start.
:::


Sensitive Data Discovery Auditing scans require .NET Framework 4.7.2 or later on the server where
the applet is deployed.


See the [Proxy Mode with Applet Port Requirements](/docs/accessanalyzer/12.0/solutions/filesystem/requirements/scanoptions/proxy-mode-scans/with-applet/proxymodeappletports.md) topic for firewall rule
information.

**Secure Proxy Communication Considerations**

For Proxy Mode with Applet scans, the certificate exchange mechanism and certificate exchange port
must be configured via the File System Access Auditing (FSAA) Data Collector Wizard before executing
a scan. See the
[FSAA Applet Certificate Management Overview](/docs/accessanalyzer/12.0/admin/datacollector/fsaa/certificatemanagement/certificatemanagement.md)
topic for additional information.

## Accounts Used
- **Job Execution:** Scheduled Task or Console User (launches the job)
- Console ↔ Applet: **Netwrix Access Analyzer (NAA) Computer Account (Kerberos)**
- Target Access (Applet ↔ Targets): Connection Profile Account

:::note
By default, the Applet will run as the connection profile account unless an additional credential is added to the connection profile using either **Task (Local)** or **Task (Domain)**.
:::

The account used in the connection profile associated with the File System scan jobs, should have the appropriate permissions required to access the target host. See the [File System Supported Platforms](https://docs.netwrix.com/docs/accessanalyzer/12_0/solutions/filesystem/requirements/filesystems/) page for specific requirements per target file system.

## Verify Proxy Mode with Applet scanning

To verify Proxy Mode with Applet scanning, check the following FSAA Data Collector Query Settings:
1. [Applet Settings](https://docs.netwrix.com/docs/accessanalyzer/12_0/admin/datacollector/fsaa/appletsettings/appletsettings) > Applet Launch Mechanism: MSTask Task Scheduler
2. [Scan Server Selection](https://docs.netwrix.com/docs/accessanalyzer/12_0/admin/datacollector/fsaa/scanserverselection) > “Specific Remote Server: “ **OR** “Specific Remote Servers by Host List”
