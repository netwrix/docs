---
title: "Windows File Server Activity Auditing Configuration"
description: "Learn how to deploy an Activity Agent so Netwrix Activity Monitor can monitor Windows file servers, including Windows File System Clusters and DFS Namespaces."
sidebar_position: 80
---

# Windows File Server Activity Auditing Configuration

In order for the Netwrix Activity Monitor to monitor Windows file server activity, an Activity Agent
must be deployed to the server. It can't be deployed to a proxy server. However, additional
considerations are needed when targeting a Windows File System Clusters or DFS Namespaces.

## Windows File System Clusters

to monitor a Windows File System Cluster, an Activity Agent needs to be deployed on all
nodes that comprise the Windows File System Cluster. The credential used to deploy the Activity
Agent must have the following permissions on the server:

- Membership in the local Administrators group
- READ and WRITE access to the archive location for Archiving feature only

It is also necessary to enable the Remote Registry Service on the Activity Agent server.

For integration between the Activity Monitor and Access Analyzer, the credential used by Access
Analyzer to read the activity log files must also have this permission.

After the agent has been deployed, modify the HOST parameter in the
`SBTFilemon.ini` file to be the name of the cluster. For integration with Netwrix Access Analyzer
(formerly Enterprise Auditor), this must be an exact match to the name of the cluster in the Master
Host Table.

## DFS Namespaces

to monitor activity on DFS Namespaces, an Activity Agent needs to be deployed on all DFS
servers.

:::note
Use the FileSystem > 0.Collection > 0-FSDFS System Scans Job in Netwrix Access Analyzer
(formerly Enterprise Auditor) to identify all DFS servers.
:::


The credential used to deploy the Activity Agent must have the following permissions on the server:

- Membership in the local Administrators group
- READ and WRITE access to the archive location for Archiving feature only

It is also necessary to enable the Remote Registry Service on the Activity Agent server.

For integration between the Activity Monitor and Access Analyzer, the credential used by Access
Analyzer to read the activity log files must also have this permission.
