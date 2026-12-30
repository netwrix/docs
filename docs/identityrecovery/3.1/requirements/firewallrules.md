---
title: "Firewall Rules for Forest Server Backups"
description: "Find the TCP port 9001 firewall rules Identity Recovery needs between the domain controller and application server for forest server backups."
sidebar_position: 60
---

# Firewall Rules for Forest Server Backups

The following firewall settings are required for communicating with Identity Recovery
and the domain controller when executing a domain controller backup. The firewall rules must be
configured on both the domain controller and the application server.

| Communication Direction                 | Protocol | Ports | Description            |
| --------------------------------------- | -------- | ----- | ---------------------- |
| Domain Controller to Application Server | TCP      | 9001  | Outbound Communication |
| Application Server to Domain Controller | TCP      | 9001  | Inbound Communication  |

:::note
9001 is the default port. If a different port is specified on the Netwrix Recovery Server
Configuration page of the Identity Recovery Setup wizard while installing the
application, then that specific port is applicable here.

:::

## Firewall Rule for the Server Restore Agent

During a forest recovery, Identity Recovery installs the Server Restore agent on each target server and connects to it to monitor the restore. When the agent starts, it creates an inbound Windows Firewall rule named **Netwrix Server Restore** for TCP port 9010.

| Communication Direction           | Protocol | Ports | Description           |
| --------------------------------- | -------- | ----- | --------------------- |
| Recovery machine to Target Server | TCP      | 9010  | Inbound Communication |

If a network firewall sits between the machine that runs the recovery and the target servers, allow this traffic.
