---
title: "Database Server Requirements"
description: "Review Threat Manager database server requirements, including supported Windows Server versions, .NET components, and PostgreSQL antivirus guidance."
sidebar_position: 20
---

# Database Server Requirements

:::note
Use this information when the database server is separate from the application server.
:::


The Windows server can be physical or virtual. The following Windows server operating systems are
supported:

- Windows Server 2022
- Windows Server 2019
- Windows Server 2016

Additionally the server must meet these requirements:

- English (United States) language installation

**Additional Server Requirements**

The following are additional requirements for the database server:

- .NET 8.0
- .NET Desktop Runtime 8.0
- ASP.NET Core 8.0
- VC++ redist v14.28.29914

**Additional Considerations**

Address the following considerations:

- When running antivirus scans against the PostgreSQL v14 database, exclude the PostgreSQL data
  folder from the scans to prevent database complications.
- For performance reasons, disable Windows File Indexing on the drive containing the Threat Manager
  database.
- Never run Disk Defragmentation jobs on the drive containing the Threat Manager
  PostgreSQL database. Defragmentation can cause operational issues with the PostgreSQL database.
