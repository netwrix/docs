---
title: "Backup & Restoration"
description: "Learn how to back up and restore the Netwrix Activity Monitor Console and its deployed agents, including agent configuration settings and activity log files."
sidebar_position: 50
---

# Backup & Restoration

The Netwrix Activity Monitor is comprised of the following components:

- Activity Monitor Console - Controls configuration settings. See the
  [Administration](/docs/activitymonitor/10.0/admin/overview.md) topic for additional information.
- Deployed Agents - Monitor targeted servers and domains. See the
  [Agent Information](/docs/activitymonitor/10.0/install/agents/agents.md) topic for additional information.

The configuration settings are stored on individual agents, and the console stores which agents have
been deployed. Agents also store activity log files of monitored environments, which can optionally
be stored on a network share. This document describes the process for backing up and restoring the
Activity Monitor Console and the activity agents.

The sections in this document are:

- [Agent Backup](/docs/activitymonitor/10.0/troubleshooting/backuprestore/agentbackup.md)
- [Agent Restoration](/docs/activitymonitor/10.0/troubleshooting/backuprestore/agentrestore.md)
- [Console Backup](/docs/activitymonitor/10.0/troubleshooting/backuprestore/consolebackup.md)
- [Console Restoration](/docs/activitymonitor/10.0/troubleshooting/backuprestore/consolerestore.md)
