---
title: Access Analyzer
description: What Netwrix Access Analyzer does, how its parts fit together, and where to begin.
sidebar_position: 1
slug: /
---

## What Access Analyzer Is

Netwrix Access Analyzer is a self-hosted web application that you install on a server you own. It scans your file servers and cloud storage platforms, and shows where sensitive data is stored and who can reach it. It belongs to the data security posture management (DSPM) category of products. [Requirements](../requirements/index.md) lists the supported operating systems and hardware, and [Key concepts](key-concepts.md) defines the terms used throughout.

![Access Analyzer Home page with the navigation sidebar, the Discovery summary tiles, System resources, and the Discovery and classification card with its running, queued, and paused counts and a source falling behind](/images/accessanalyzer/26.1/overview/home.webp)

## What It Does

### Sources

Access Analyzer collects permissions and inventory from SMB file servers (the **File Server** source type), Active Directory, Entra ID, and SharePoint Online. Each connected system is a source, and most will connect with a [service account](../configuration/service-accounts/index.md). [Sources](../configuration/sources/index.md) covers each type.

### Discovery, Classification, and Agents

Each source collects its own data through two processes:

1. **Discovery** runs on every source. It inventories shares, folders, files (and their metadata), and sites with their permissions, or pulls users, groups, and memberships from a directory service.
2. **Classification** runs on File Server and SharePoint Online sources. It reads each file's content, so it takes longer, and it starts after the source's first discovery run.

You choose what each process collects when you add the source. There's no scan to create and no start time to pick: with automatic runs on, the default, each process starts its next run as soon as the previous one has finished. When the server can't run every source at once, the refresh interval you set decides which sources go first. Runs happen on agents: the System agent built into the Access Analyzer server and any agents you deploy on other hosts. You can pin a source to agents by label. See [Discovery and classification](../admin/discovery-and-classification/index.md) and [Agents](../configuration/agents/index.md) for what they are and how to use them.

### Sensitive Data

Classifiers find sensitive data in file content and rate each finding **Critical**, **High**, **Medium**, or **Low**. Access Analyzer ships built-in classifiers, and you can copy them or build your own from patterns, word lists, and checksums. Classification records which classifiers reported a file and why, but never the matched text. See [Classifiers](../configuration/classifiers/index.md).

### Dashboards and Reports

Two dashboards, Data security and Active Directory, summarize what discovery and classification have found. Reports under **Data**, **Identity**, and **Compliance** each answer one question, such as which folders have broken permission inheritance or which files contain sensitive data. See [Dashboards and reports](../admin/dashboards-reports/index.md).

### Activity Data

Discovery shows _who_ can reach _what_ data. To see who used that access, you can connect [Netwrix Activity Monitor](../integrations/netwrix-activity-monitor.md), which streams the events it records on file servers, SharePoint Online, Microsoft 365 Copilot, and other systems to Access Analyzer. They fill the **Activity** tab of the Data security dashboard and the Activity Investigation report. See [Integrations](../integrations/index.md).

### Users and Sign-in

Every user in Access Analyzer can have one of three roles: Admin, User Admin, or Viewer. Admins can change anything, User Admins manage other accounts only, and Viewers have read-only access. Users can sign in with a local account or, after you connect a directory service, with Active Directory or Entra ID credentials. See [Users and roles](../admin/users.md) and [Single sign-on](../configuration/settings/single-sign-on.md) under [Settings](../configuration/settings/index.md).

## Where to Start

Start with [Installation](../install/index.md): pick a size, prepare the server, and run the installer. Then [sign in for the first time](../install/first-sign-in.md), change the one-time password, and connect a directory or leave that for later. After that, follow the [Guides](guides/index.md), one per platform, to populate your first report. Before a rollout, read [What's new](../release-notes/index.md) and [Known limitations](known-limitations.md).
