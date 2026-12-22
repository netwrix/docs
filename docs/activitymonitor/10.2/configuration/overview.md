---
title: "Configuration"
description: "Set up Activity Monitor monitoring: enable auditing on each data source, add monitored domains and hosts, and send events to outputs."
sidebar_position: 40
---

# Configuration

After you install the console and deploy agents, configure what Activity Monitor monitors and where
it sends the events. You do these steps once, then revisit them when your environment changes.

1. **Enable auditing on the data source.** Each data source needs auditing turned on or a
   connection prepared before agents can collect events. See
   [Data Source Setup](/docs/activitymonitor/10.2/configuration/data-sources/overview.md).
2. **Add the domain or host to the console.** Use the Monitored Domains tab for Active Directory
   and the Monitored Hosts & Services tab for every other target. For Windows file servers, you can
   do this when you deploy the agent. See
   [Monitored Domains Tab](/docs/activitymonitor/10.2/configuration/monitored-domains/overview.md) and
   [Monitored Hosts & Services Tab](/docs/activitymonitor/10.2/configuration/monitored-hosts/overview.md).
3. **Choose the outputs and filters.** Send the event stream to Netwrix 1Secure, Netwrix Access
   Analyzer, Netwrix Threat Manager, a log file, or a SIEM, and filter what each output receives.
   See [Output Types](/docs/activitymonitor/10.2/configuration/outputs/overview.md).

When configuration is complete, search the collected events with the
[Search Feature](/docs/activitymonitor/10.2/search/overview.md).
