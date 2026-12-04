---
title: "Output Types"
description: "Learn which output types Netwrix Activity Monitor offers for sending activity events to 1Secure, Access Analyzer, Syslog, Threat Manager, or log files."
sidebar_position: 40
---

# Output Types

After you start monitoring a domain or a host/service, you can send its event stream to multiple outputs.
Activity Monitor has five output types:


- **Netwrix 1Secure** – Sends file activity events to Netwrix 1Secure via Netwrix Cloud Agent.

- **Netwrix Access Analyzer 26** – Sends activity events to Netwrix Access Analyzer 26 and above

- **File** – Creates an activity log as a TSV or JSON file for every day of activity. 
  Use this output type to integrate with Access Analyzer 12 and below.

- **Syslog** – Sends activity events to the configured SIEM server.
  For file servers, also use this option to send activity events to Netwrix Threat Manager.
  
- **Netwrix Threat Manager** – Sends Active Directory activity events to Netwrix Threat Manager

    :::note
    This output type is only available for Monitored Domains
    :::


See the [Output for Monitored Domains](/docs/activitymonitor/10.2/configuration/monitored-domains/output/output.md) topic and the
[Output for Monitored Hosts](/docs/activitymonitor/10.2/configuration/monitored-hosts/output/output.md) topic for information on adding an output.

Output configurations vary based on the type of domain/host selected.

## For Active Directory Domains

Output Properties window has the following tabs:

- [Log Files Tab](/docs/activitymonitor/10.2/configuration/outputs/logfiles.md), File output only
- [Syslog Tab](/docs/activitymonitor/10.2/configuration/outputs/syslog/syslog.md), Syslog output only
- [Threat Manager Tab](/docs/activitymonitor/10.2/configuration/outputs/threatmanager.md), Netwrix Threat Manager output only

## For File System Hosts

Output Properties window has the following tabs:

- [1Secure Cloud Agent Tab](/docs/activitymonitor/10.2/configuration/outputs/1secure.md), 1Secure output only
- [Access Analyzer 26 Tab](/docs/activitymonitor/10.2/configuration/outputs/accessanalyzer26.md), Access Analyzer 26 output only
- [Log Files Tab](/docs/activitymonitor/10.2/configuration/outputs/logfiles.md), File output only
- [Syslog Tab](/docs/activitymonitor/10.2/configuration/outputs/syslog/syslog.md), Syslog output only
- [Operations Tab](/docs/activitymonitor/10.2/configuration/outputs/operations/operations.md)
- [Path Filtering Tab](/docs/activitymonitor/10.2/configuration/outputs/pathfiltering/pathfiltering.md)
- [Protocols Tab](/docs/activitymonitor/10.2/configuration/outputs/protocols.md)
- [Account Exclusions Tab](/docs/activitymonitor/10.2/configuration/outputs/accountexclusions/accountexclusions.md)
- [Process Exclusions Tab](/docs/activitymonitor/10.2/configuration/outputs/processexclusions/processexclusions.md), Windows only
- [Additional Properties Tab](/docs/activitymonitor/10.2/configuration/outputs/additionalproperties.md)

## For Linux Hosts

In addition to common File System tabs, Linux outputs have the following tabs:

- [GID Exclusions Tab](/docs/activitymonitor/10.2/configuration/outputs/gidexclusions/gidexclusions.md)


## For Exchange Online Hosts

Output Properties window has the following tabs:

- [Log Files Tab](/docs/activitymonitor/10.2/configuration/outputs/logfiles.md), File output only
- [Syslog Tab](/docs/activitymonitor/10.2/configuration/outputs/syslog/syslog.md), Syslog output only
- [Operations Tab](/docs/activitymonitor/10.2/configuration/outputs/operations/operations.md)
- [Account Exclusions Tab](/docs/activitymonitor/10.2/configuration/outputs/accountexclusions/accountexclusions.md)
- Application Exclusions Tab
- Mailbox Exclusions Tab
- [Additional Properties Tab](/docs/activitymonitor/10.2/configuration/outputs/additionalproperties.md)


## For Microsoft Entra ID Hosts

Output Properties window has the following tabs:

- [Log Files Tab](/docs/activitymonitor/10.2/configuration/outputs/logfiles.md), File output only
- [Syslog Tab](/docs/activitymonitor/10.2/configuration/outputs/syslog/syslog.md), Syslog output only
- [Additional Properties Tab](/docs/activitymonitor/10.2/configuration/outputs/additionalproperties.md)
- [Operations Tab](/docs/activitymonitor/10.2/configuration/outputs/operations/operations.md)


## For SharePoint Hosts

Output Properties window has the following tabs:

- [Log Files Tab](/docs/activitymonitor/10.2/configuration/outputs/logfiles.md), File output only
- [Syslog Tab](/docs/activitymonitor/10.2/configuration/outputs/syslog/syslog.md), Syslog output only
- [Operations Tab](/docs/activitymonitor/10.2/configuration/outputs/operations/operations.md)
- [Path Filtering Tab](/docs/activitymonitor/10.2/configuration/outputs/pathfiltering/pathfiltering.md)
- [Account Exclusions Tab](/docs/activitymonitor/10.2/configuration/outputs/accountexclusions/accountexclusions.md)
- [Additional Properties Tab](/docs/activitymonitor/10.2/configuration/outputs/additionalproperties.md)

## For SharePoint Online Hosts

Output Properties window has the following tabs:

- [Access Analyzer 26 Tab](/docs/activitymonitor/10.2/configuration/outputs/accessanalyzer26.md), Access Analyzer 26 output only
- [Log Files Tab](/docs/activitymonitor/10.2/configuration/outputs/logfiles.md), File output only
- [Syslog Tab](/docs/activitymonitor/10.2/configuration/outputs/syslog/syslog.md), Syslog output only
- [Operations Tab](/docs/activitymonitor/10.2/configuration/outputs/operations/operations.md)
- [Additional Properties Tab](/docs/activitymonitor/10.2/configuration/outputs/additionalproperties.md)

## For SQL Server Hosts

Output Properties window has the following tabs:

- [Log Files Tab](/docs/activitymonitor/10.2/configuration/outputs/logfiles.md), File output only
- [Syslog Tab](/docs/activitymonitor/10.2/configuration/outputs/syslog/syslog.md), Syslog output only
- [Operations Tab](/docs/activitymonitor/10.2/configuration/outputs/operations/operations.md)
- [Objects Tab](/docs/activitymonitor/10.2/configuration/outputs/objects.md)
- [Account Exclusions Tab](/docs/activitymonitor/10.2/configuration/outputs/accountexclusions/accountexclusions.md)
- [Additional Properties Tab](/docs/activitymonitor/10.2/configuration/outputs/additionalproperties.md)

## For Windows File Server Hosts

Output Properties window has the following tabs:

- [1Secure Cloud Agent Tab](/docs/activitymonitor/10.2/configuration/outputs/1secure.md), 1Secure output only
- [Access Analyzer 26 Tab](/docs/activitymonitor/10.2/configuration/outputs/accessanalyzer26.md), Access Analyzer 26 output only
- [Log Files Tab](/docs/activitymonitor/10.2/configuration/outputs/logfiles.md), File output only
- [Syslog Tab](/docs/activitymonitor/10.2/configuration/outputs/syslog/syslog.md), Syslog output only
- [Operations Tab](/docs/activitymonitor/10.2/configuration/outputs/operations/operations.md)
- [Path Filtering Tab](/docs/activitymonitor/10.2/configuration/outputs/pathfiltering/pathfiltering.md)
- [Protocols Tab](/docs/activitymonitor/10.2/configuration/outputs/protocols.md)
- [Account Exclusions Tab](/docs/activitymonitor/10.2/configuration/outputs/accountexclusions/accountexclusions.md)
- [Additional Properties Tab](/docs/activitymonitor/10.2/configuration/outputs/additionalproperties.md)
