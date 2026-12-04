---
title: "Windows Solution"
description: "Review Netwrix Enterprise Auditor Windows Solution requirements, including RAM, CPU, and disk space for the Console server and SQL Server by environment size."
sidebar_position: 120
---

# Windows Solution

The core components for Netwrix Enterprise Auditor are the Enterprise Auditor Console server, SQL
Server, and Access Information Center. See the
[Requirements](/docs/accessanalyzer/11.6/requirements/overview.md)
topic for the core requirements.

See the
[Target Windows Server and Desktop Requirements, Permissions, and Ports](/docs/accessanalyzer/11.6/requirements/windows/target.md)
topic for target environment requirements.

## Windows Solution Requirements on the Enterprise Auditor Console

**RAM, CPU, and Disk Space**

These depend on the size of the target environment:

| Environment | Large  | Medium – Small |
| ----------- | ------ | -------------- |
| RAM         | 8+ GB  | 4+ GB          |
| Cores       | 4+ CPU | 2 CPU          |
| Disk Space  | 30 GB  | 30 GB          |

## Windows Solution Requirements on the SQL Server

**RAM, CPU, and Disk Space**

These depend on the size of the target environment.

| Environment              | Large  | Medium – Small |
| ------------------------ | ------ | -------------- |
| RAM                      | 16+ GB | 16+ GB         |
| Cores                    | 8 CPU  | 4 CPU          |
| Number of Disks          | 4      | 4              |
| Operating System Disk    | 160 GB | 160 GB         |
| SQL Database Disk        | 300 GB | 70-120 GB      |
| SQL Transaction Log Disk | 80 GB  | 50 GB          |
| SQL TEMP DB Disk         | 160 GB | 100 GB         |
