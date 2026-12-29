---
title: Coming From Access Analyzer Classic
description: Map Access Analyzer Classic hosts, host lists, Connection Profiles, jobs, and schedules to sources, labels, service accounts, discovery, and agents in 26.1.
sidebar_position: 3.5
---

If you've administered Access Analyzer Classic, the Windows console product, most of what you did there has a counterpart in Access Analyzer 26.1 under a different name. This page maps each Access Analyzer Classic concept to its Access Analyzer equivalent, notes what works differently, and links to the page that covers it. [Key concepts](key-concepts.md) defines each Access Analyzer term on its own.

Access Analyzer doesn't convert an Access Analyzer Classic installation. Data that Access Analyzer Classic collected stays in its own database, and Access Analyzer starts collecting with each source's first discovery run.

Access Analyzer runs on its own Linux server, not on the Windows server that runs Access Analyzer Classic. [Requirements](../requirements/index.md) lists what that server needs.

## Concept Mapping

| Access Analyzer Classic | Access Analyzer | What's different |
|---|---|---|
| Host | [Source](../configuration/sources/index.md) | A source is one system that Access Analyzer scans, and its source type is **File Server**, **Active Directory**, **Entra ID**, or **SharePoint Online**. A File Server source covers a Windows, NetApp, Dell PowerScale, or Nutanix Files server. Each source runs its own discovery and, for File Server and SharePoint Online, its own classification. |
| Host List | [Labels](../configuration/sources/labels.md) on sources | There are no host lists, and nothing runs against a group of sources: each source runs its own processes. Labels are `key=value` pairs that organize sources, and the Sources page can [filter by them](../configuration/sources/labels.md#filter-the-sources-page-by-labels) to show one group of sources at a time. To bring a host list's hosts across, [import its Access Analyzer 11 or 12 export](../configuration/sources/import-sources.md#import-an-access-analyzer-11-or-12-host-list), which creates a source for each host and labels it by domain and operating system. |
| Host Discovery and Host Inventory | [Add sources](../configuration/sources/index.md#add-a-source) or [import them from a CSV file](../configuration/sources/import-sources.md) | Access Analyzer doesn't search the network for hosts. You add each source yourself, or add many at once from a CSV file. In Access Analyzer, discovery means collecting a source's objects and permissions, not finding hosts. |
| Connection Profile | [Service account](../configuration/service-accounts/index.md) | A service account holds one credential, and its type must match the source type. Passwords don't carry over from Access Analyzer Classic, so you enter each one again when you create the service account. After you save it, Access Analyzer never shows or exports the password, secret, or key. |
| Job, Job Group, and Data Collector | [Discovery and classification](../admin/discovery-and-classification/index.md) on each source | There are no jobs, job groups, or scans. Each source carries its own discovery and classification settings, its schedule, and its agent, and runs its processes itself. There are no per-job queries; the source type decides what each process collects. |
| File System Access Auditing (FSAA), SharePoint Access Auditing (SPAA), ADInventory, and AzureADInventory Data Collectors | [Discovery and classification settings](../admin/discovery-and-classification/settings.md) | **Discovery** collects shares, folders, files, sites, and their permissions from File Server and SharePoint Online sources, and users, groups, and memberships from Active Directory and Entra ID sources, plus computers and managed service accounts from Active Directory. **Classification** reads file content on File Server and SharePoint Online sources. |
| Sensitive Data Discovery (SDD) criteria | [Classifiers](../configuration/classifiers/index.md) | A classifier combines patterns, filters, and severity rules for one kind of sensitive data. Classification runs the classifiers you select on the source's **Classification** step. |
| Schedule | [Schedule and data freshness](../admin/discovery-and-classification/schedule-and-freshness.md) on each source | There are no start times or frequencies. With **Enable automatic discovery** or **Enable automatic classification** on, the default, the process starts its next run as soon as the previous one has finished. **Refresh at least every** sets how many days the data may age, and decides which sources go first when the server can't run them all at once. A [blackout schedule](../admin/discovery-and-classification/schedule-and-freshness.md#blackout-schedules) keeps automatic runs out of the days and times you name, such as business hours. With automatic runs off, a process runs only when someone clicks **Run now**. There's no Windows Task Scheduler and no Schedule Service Account. |
| Proxy Server and Applet | [Agent](../configuration/agents/index.md) | An agent is a machine that runs discovery and classification, and [Prepare the host](../configuration/agents/deploy-agent.md#prepare-the-host) lists what it needs. Every installation has the System agent on the Access Analyzer server. To add an agent, you generate an install command on the Agents page and run it on the host. You can pin a source to agents by [agent label](../configuration/agents/agent-labels.md), in the **Agent** field of its **Connection** step. |
| Storage Profile | No equivalent | Access Analyzer stores what it collects on its own server, so there's no database to set up or point it at. |
| ADActivity Data Collector and file system activity tables | [Netwrix Activity Monitor integration](../integrations/netwrix-activity-monitor.md) | An Activity Monitor agent sends events to Access Analyzer as they happen, instead of Access Analyzer reading activity log files. Dashboards and reports show file server, SharePoint Online, and Microsoft 365 Copilot activity; none of them shows Active Directory activity. |
| Analysis Tasks, Action Modules, and reports | [Dashboards and reports](../admin/dashboards-reports/index.md) | Access Analyzer ships built-in dashboards and reports that read the results of discovery and classification directly. There are no analysis or action steps to configure. |
| Published Reports and the Web Console | [Dashboards and reports](../admin/dashboards-reports/index.md) in the Access Analyzer web interface | Every user signs in to the same web application in a browser. There's no separate console to install. |
| Role Based Access | [Role](../admin/users.md) | Each user holds one of three roles: **Admin**, **User admin**, or **Viewer**. |

## Related Pages

- [Key concepts](key-concepts.md)
- [Import sources from a CSV file](../configuration/sources/import-sources.md)
- [Service accounts](../configuration/service-accounts/index.md)
- [Discovery and classification](../admin/discovery-and-classification/index.md)
- [Agents](../configuration/agents/index.md)
