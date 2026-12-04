---
title: "SPAA: Agent Settings"
description: "Configure the SharePoint Agent Service in Access Analyzer by enabling agent service scans, setting a network port, and choosing the agent service identity."
sidebar_position: 70
---

# SPAA: Agent Settings

Use the Agent Settings page to configure the SharePoint Agent Service. It's a wizard page for
the category of Scan SharePoint Access.

![Agent Settings page](/images/accessanalyzer/11.6/admin/datacollector/spaa/agentsettings.webp)

The **Enable Agent Service Scans** checkbox enables collecting SharePoint data through the agent
services instead of directly from SharePoint. This option requires you to enter a **Network Port**.
Agent Service Identity radio buttons are:

- Use Job Credentials when job has same credentials as agent services
- Use Custom Identity for other agent service credential scenarios
    - Specify identity in the format `spn:name` or `upn:name`
    - You may substitute the token `%HOST%` for the host name

This option requires you to install the SharePoint Agent on the application server. See the
[SharePoint Agent Installation](/docs/accessanalyzer/11.6/install/sharepointagent/overview.md)
topic for additional information.
