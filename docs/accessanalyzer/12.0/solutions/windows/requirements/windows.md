---
title: "Windows Solution"
description: "Review Netwrix Access Analyzer Windows Solution requirements for RAM, CPU cores, and disk space on the Console server and SQL Server by environment size."
sidebar_position: 120
---

# Windows Solution

The core components for Netwrix Access Analyzer (formerly Enterprise Auditor) are the Access
Analyzer Console server, SQL Server, and Access Information Center. See the
[Requirements](/docs/accessanalyzer/12.0/requirements/overview.md) topic for the core requirements.

See the
[Target Windows Server and Desktop Requirements, Permissions, and Ports](/docs/accessanalyzer/12.0/solutions/windows/requirements/target.md) topic
for target environment requirements.

## Windows Solution Requirements on the Access Analyzer Console

**RAM, CPU, and Disk Space**

These are dependent upon the size of the target environment:

| Environment | Large  | Medium – Small |
| ----------- | ------ | -------------- |
| RAM         | 8+ GB  | 4+ GB          |
| Cores       | 4+ CPU | 2 CPU          |
| Disk Space  | 30 GB  | 30 GB          |

## Windows Solution Requirements on the SQL Server

**RAM, CPU, and Disk Space**

These are dependent upon the size of the target environment.

| Environment              | Large  | Medium – Small |
| ------------------------ | ------ | -------------- |
| RAM                      | 16+ GB | 16+ GB         |
| Cores                    | 8 CPU  | 4 CPU          |
| Number of Disks          | 4      | 4              |
| Operating System Disk    | 160 GB | 160 GB         |
| SQL Database Disk        | 300 GB | 70-120 GB      |
| SQL Transaction Log Disk | 80 GB  | 50 GB          |
| SQL TEMP DB Disk         | 160 GB | 100 GB         |
