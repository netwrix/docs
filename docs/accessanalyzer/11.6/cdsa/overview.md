---
title: "Credential & Data Security Assessment Overview"
description: "Learn how the Enterprise Auditor CDSA job analyzes structured and unstructured data, Active Directory, and Windows, and which solutions must run first."
sidebar_position: 70
---

# Credential & Data Security Assessment Overview

Proper data security begins with a strong foundation. The Credential & Data Security Assessment
(CDSA) provides an in-depth analysis of the security of your structured and unstructured data, Active
Directory, and Windows infrastructure.

The CDSA job depends upon several Enterprise Auditor solutions for data collection. See the
[Requirements](/docs/accessanalyzer/11.6/requirements/overview.md)
topic for installation and database requirements.

## Supporting Solutions

At a minimum the following solutions need to run before the CDSA job to provide the data used to
generate the CDSA presentations:

- .Active Directory Inventory Solution

    - See the
      [.Active Directory Inventory Solution](/docs/accessanalyzer/11.6/solutions/activedirectoryinventory/overview.md)
      topic for additional information

- Active Directory Solution

    - See the
      [Active Directory Solution](/docs/accessanalyzer/11.6/solutions/activedirectory/overview.md)
      topic for additional information

- Active Directory Permissions Analyzer Solution

    - See the
      [Active Directory Permissions Analyzer Solution](/docs/accessanalyzer/11.6/solutions/activedirectorypermissionsanalyzer/overview.md)
      topic for additional information

- File System Solution

    - See the
      [File System Solution](/docs/accessanalyzer/11.6/solutions/filesystem/overview.md)
      topic for additional information

- Windows Solution

    - See the
      [Windows Solution](/docs/accessanalyzer/11.6/solutions/windows/overview.md)
      topic for additional information

The following additional solutions also provide data to the CDSA job:

- [Entra ID Solution](/docs/accessanalyzer/11.6/solutions/entraid/overview.md)
- [AWS Solution](/docs/accessanalyzer/11.6/solutions/aws/overview.md)
- [Box Solution](/docs/accessanalyzer/11.6/solutions/box/overview.md)
- [Dropbox Solution](/docs/accessanalyzer/11.6/solutions/dropbox/overview.md)
- [Exchange Solution](/docs/accessanalyzer/11.6/solutions/exchange/overview.md)
- [Oracle Solution](/docs/accessanalyzer/11.6/solutions/databases/oracle/overview.md)
- [SharePoint Solution](/docs/accessanalyzer/11.6/solutions/sharepoint/overview.md)
- [SQL Job Group](/docs/accessanalyzer/11.6/solutions/databases/sql/overview.md)

Additionally, the Sensitive Data Discovery Add-On also contributes to the CDSA presentations. See
the
[Sensitive Data Discovery Add-On](/docs/accessanalyzer/11.6/sensitivedatadiscovery/overview.md) topic
for additional information.
