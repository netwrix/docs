---
title: Key Concepts
description: The terms Access Analyzer uses for what it collects from, how it signs in, how and where discovery and classification run, and where results appear.
sidebar_position: 3
---

Most of Access Analyzer's vocabulary sits in the sidebar under **Discovery** and **Configuration**. The following terms come in the order a new administrator meets them. If you're coming from Access Analyzer Classic, [Coming from Access Analyzer Classic](coming-from-access-analyzer-classic.md) maps its concepts to these.

```mermaid
flowchart LR
    A[Service Account] -- signs in to --> B[Source]
    B -- owns --> C[Discovery and Classification]
    C -- runs on --> D[Agent]
    D -- makes --> E[Run]
    E -- fills --> F[Dashboards and Reports]
```

## Source and Source Type

A source is a system that Access Analyzer connects to and collects from. Its source type, one of **File Server**, **Active Directory**, **Entra ID**, or **SharePoint Online**, decides what discovery collects, whether the source has classification, and which Service Account type it needs. A File Server source named `fs-finance-01` pointing at `fs01.corp.example.com` has both discovery and classification. [Sources](../configuration/sources/index.md) covers adding and managing them.

## Service Account

A Service Account is a saved credential that Access Analyzer uses to authenticate to a source. Attach it to every source that needs it, and you can rotate the secret in one place. Its type must match the source: Username/password for File Server and Active Directory, Client ID/secret for Entra ID, and Client ID/certificate for SharePoint Online. A `corp-file-servers` account holding a domain user that can read the shares serves every File Server source in that domain. [Service accounts](../configuration/service-accounts/index.md) covers each type.

## Agent and the System Agent

An Agent is a Linux machine that runs discovery and classification. Every installation has the System agent, which runs on the Access Analyzer server and appears as **Default Agent** on the agents page; until you deploy more agents, every run happens there. Deploy more agents to reach segmented networks, keep collection traffic near the data, or reduce the load on the server. A source's runs can go to any agent unless you pin the source to an agent label. An agent named `agent-london` in the London office, with the London file servers pinned to its label, collects from them, so the traffic stays local. [Agents](../configuration/agents/index.md) explains when and how to add one.

## Label

A label is a `key=value` pair. Source labels organize sources, and the Sources page searches and filters by them. Agent labels sit on deployed agents, and a source's **Agent** setting pins its runs to the agents with one label. The two kinds don't interact. Give the source `fs-finance-01` the labels `site=london` and `team=finance` to find it with the London and finance sources, and give the agent `agent-london` the agent label `site=london`, then pin `fs-finance-01` to `site=london` so its runs go to that agent. See [Labels](../configuration/sources/labels.md) and [Agent labels](../configuration/agents/agent-labels.md).

## Discovery and Classification

Discovery and classification are the two processes a source owns. **Discovery** runs on every source type: on a file server or in SharePoint Online it inventories shares, folders, files, sites, and their permissions, and on Active Directory or Entra ID it collects users, groups, and memberships. **Classification** runs on File Server and SharePoint Online sources: it reads file content and runs classifiers against it, picking its files from what discovery found. Each source keeps its own settings for both, on the steps of its source page. `fs-finance-01` discovers its shares, then classifies the files in them with every published classifier. See [Discovery and classification](../admin/discovery-and-classification/index.md) and [Discovery and classification settings](../admin/discovery-and-classification/settings.md).

## Automatic Runs and Data Freshness

There are no schedules to set. With automatic runs on, the default, a process starts its next run as soon as its previous run and that run's report refresh have finished, so each source keeps collecting. Each process has a refresh interval, **Refresh at least every** 1 to 90 days, 5 by default: when the server can't run everything at once, the processes whose data is closest to going stale go first. A blackout schedule keeps automatic runs out of the hours you pick. Give `fs-finance-01` a 2-day interval for classification, and a blackout schedule on weekdays from 08:00 to 18:00, and its classification runs outside business hours and goes ahead of sources whose data is further from going stale when its own data nears 2 days old. See [Schedule and data freshness](../admin/discovery-and-classification/schedule-and-freshness.md).

## Run

A run is one pass of one process over one source, with its own status, object count, duration, steps, and logs. A discovery run ends with a report refresh, which brings its data into the dashboards and reports. **Run now** in the source dialog starts a run at once, and **Pause run**, **Resume run**, and **Stop run** control the run in progress. `fs-finance-01` adds a discovery run each time discovery finishes and starts again, and one run can end **Failed** while the next reaches **Completed**. [Run history](../admin/discovery-and-classification/history.md) lists every status.

## Sensitive Data Pattern and Pattern Group

A classifier decides whether a file holds one kind of sensitive data, such as credit card numbers or a national ID, and how severe the finding is: **Critical**, **High**, **Medium**, or **Low**. It's built from patterns, which are regular expressions or keyword lists that find candidate values, plus filters such as a nearby label or a passing checksum, and severity rules. Access Analyzer ships built-in classifiers, and you can copy them or build your own, such as one for your employee IDs. A source's classification runs every published classifier, the classifiers you select, or the classifiers that carry the labels you pick. See [Classifiers](../configuration/classifiers/index.md).

## Dashboard and Report

Dashboards and reports are where the results of discovery and classification appear. A dashboard gives the wide view of one area: counts, charts, and a detail table. A report answers one question, with filters tuned to it. Both refresh only when you click **Refresh**. After the first discovery run of `fs-finance-01` completes, the Data security dashboard counts the objects and permissions it collected, and the **Open Access** report lists the finance folders that Everyone or Domain Users can reach. [Dashboards and reports](../admin/dashboards-reports/index.md) maps each to the process that feeds it.

## Role

A role decides what a user can do; every user holds exactly one of three. **Admin** can do everything, including changing sources, agents, service accounts, classifiers, and settings, and running, pausing, and stopping discovery and classification. **User admin** manages user accounts and single sign-on only, with no access to dashboards or sources. **Viewer** has read-only access: they can follow sources and runs and read reports, but can't start, pause, or stop a run or read its logs. Give the storage team's on-call engineer the Viewer role: they can follow runs and read reports without changing a source. See [Users and roles](../admin/users.md).

## Objects and Identities

An object is one item a run counts, and what counts depends on the process and the source type. Discovery counts every share, folder, and file it inventories on a file server, and every site collection, site, list, library, folder, file, and list item in SharePoint Online. Classification counts the files it classifies. Discovery of a directory counts the users and groups it reads, plus the computers and managed service accounts it reads from Active Directory. A share that holds 4 folders and 9 files is 14 objects to File Server discovery: the share itself, the 4 folders, and the 9 files. The **Progress** column on the History page shows the count for each run; [Run history](../admin/discovery-and-classification/history.md#what-counts-as-an-object) lists what each process counts.

Identities are the users and groups that discovery of a directory collects. [Requirements](../requirements/index.md#size) states its sizes in objects and identities: a file server holding about 12 million objects, plus a domain with about 3,000 users and groups, fits the **small** size.
