---
title: "Getting Started Workflow"
description: "Follow the Netwrix Activity Monitor workflow: meet requirements, install the application, deploy agents, configure monitoring, and search events."
sidebar_position: 20
---

# Getting Started Workflow

After you read [what Activity Monitor does](/docs/activitymonitor/10.2/getting-started/overview.md), the following
workflow takes you from requirements to activity monitoring.

## Requirements

Install the Activity Monitor console on a server or workstation. Then deploy agents to the target
environment and configure them to monitor activity. Each supported environment has different
requirements. See the following topics for additional information:

- Console machine [Requirements](/docs/activitymonitor/10.2/requirements/overview.md)
- [Activity Agent Server Requirements](/docs/activitymonitor/10.2/requirements/activity-agent.md) for monitoring:

    - Windows File servers
    - NAS devices
    - Microsoft Entra ID
    - SharePoint On-Premise
    - SharePoint Online
    - Exchange Online
    - SQL Servers

- [AD Agent Server Requirements](/docs/activitymonitor/10.2/requirements/ad-agent.md) for monitoring Active Directory
- [Linux Agent Server Requirements](/docs/activitymonitor/10.2/requirements/linux-agent.md) for monitoring Linux file servers

## Install and deploy agents

After the requirements are in place, install the application and deploy agents. See the following
topics for additional information:

- [Install Application](/docs/activitymonitor/10.2/install/application.md)
- [Agent Information](/docs/activitymonitor/10.2/install/agents/agents.md)
- [Import License Key](/docs/activitymonitor/10.2/install/importlicensekey.md)

## Configure monitoring

After you deploy the agents, enable auditing on each data source and configure the monitoring of
the target environment. For Windows file servers, you can add the host when you deploy the agent. For
all other target environments, you add the host after you deploy the agent. You also choose where
the collected data goes (outputs). See the following topics for additional information:

- [Configuration](/docs/activitymonitor/10.2/configuration/overview.md)
- [Data Source Setup](/docs/activitymonitor/10.2/configuration/data-sources/overview.md)
- [Monitored Domains Tab](/docs/activitymonitor/10.2/configuration/monitored-domains/overview.md) for Active Directory monitoring
- [Monitored Hosts & Services Tab](/docs/activitymonitor/10.2/configuration/monitored-hosts/overview.md) for all other target environments

## Search activity event data

You can query the activity logs the activity agents create from within the console. Set filters to
view monitored events. See the [Search Feature](/docs/activitymonitor/10.2/search/overview.md) topic for additional
information.
