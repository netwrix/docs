---
title: "Resource Audit Overview"
description: "Learn how Netwrix Access Information Center Resource Audit reports show permissions, effective access, membership, user activity, and changes for resources."
sidebar_position: 40
---

# Resource Audit Overview

The Resource Audit interface is where Netwrix Access Information Center users view reports on
resources that Enterprise Auditor has collected data for. For the purposes of the Access Information
Center, a resource refers to file system servers, SharePoint farms, shared folders, and so on.
Reports include permissions, effective access, membership, user activity, changes, and sensitive
criteria matches. Most Enterprise Auditor solutions can send data to the Access Information Center.
Additionally, the Access Information Center Flexible Imports feature and Enterprise Auditor's AnyID
Connectors solution to introduce data from target environments not available with the
default solutions. See the All Solutions topic of the
[Netwrix Enterprise Auditor Documentation](https://helpcenter.netwrix.com/category/accessanalyzer)
for additional information on the data collection options.

Use the Access Information Center search features, located on the home page, to open the other
audit interfaces. These other interfaces show reports on users, groups, computers, and sensitive
content.

The Access Information Center can also be used to model changes to file system permissions, allowing
the Access Information Center user to understand what changes in group membership are needed to
modify access to a specific resource, as well as the impact such a change would have across the
organization's other resources.

## Resource Reports

The Resource reports provide insight into:

- The permissions applied to a particular resource
- The effective access to a particular resource
- What users and groups doing with their access
- What potentially sensitive data exists across the targeted environment

See the following topics for additional information on specific resource reports:

- [File System Reports](/docs/accessinformationcenter/11.6/resourceaudit/filesystem/overview.md)
- [SharePoint Reports](/docs/accessinformationcenter/11.6/resourceaudit/sharepoint/overview.md)
- [Active Directory Reports](/docs/accessinformationcenter/11.6/resourceaudit/activedirectory/overview.md)
- [Amazon (AWS) Reports](/docs/accessinformationcenter/11.6/resourceaudit/aws/overview.md)
- [Dropbox Reports](/docs/accessinformationcenter/11.6/resourceaudit/dropbox/overview.md)
- [Exchange Reports](/docs/accessinformationcenter/11.6/resourceaudit/exchange/overview.md)
- [MongoDB Reports](/docs/accessinformationcenter/11.6/resourceaudit/mongodb/overview.md)
- [MySQL Reports](/docs/accessinformationcenter/11.6/resourceaudit/mysql/overview.md)
- [Oracle Reports](/docs/accessinformationcenter/11.6/resourceaudit/oracle/overview.md)
- [PostgreSQL Reports](/docs/accessinformationcenter/11.6/resourceaudit/postgresql/overview.md)
- [SQL Server Reports](/docs/accessinformationcenter/11.6/resourceaudit/sql/overview.md)
- [Flexible Imports Feature](/docs/accessinformationcenter/11.6/resourceaudit/flexibleimports/overview.md)

## User Reports

The User reports provide insight into:

- The resources a particular user has access to
- What a user is doing with their access

See the
[User Reports](/docs/accessinformationcenter/11.6/resourceaudit/user/overview.md)
topic for additional information.

## Group Reports

The Group reports provide insight into:

- The resources a particular group has access to
- The members of the group
- What group membership changes have occurred

See the
[Group Reports](/docs/accessinformationcenter/11.6/resourceaudit/group/overview.md)
topic for additional information.

## Computer Reports

The Computer reports provide insight into:

- Everywhere a particular computer has access
- What a computer is doing with it's access
- What Active Directory permissions are applied to the computer object

See the
[Computer Reports](/docs/accessinformationcenter/11.6/resourceaudit/computer/overview.md)
topic for additional information.

## Sensitive Content Reports

The Sensitive Content reports provide insight into which files contain specific sensitive data.

See the
[Sensitive Content Reports](/docs/accessinformationcenter/11.6/resourceaudit/sensitivecontent/overview.md)
topic for additional information.

## Flexible Imports

Reports associated with the flexible imports provide insight into:

- The permissions applied to a particular resource
- What trustees are doing with their access
- What potentially sensitive data exists across the targeted environment

See the
[Flexible Imports Feature](/docs/accessinformationcenter/11.6/resourceaudit/flexibleimports/overview.md)
topic for additional information.

## Access & Membership Change Modeling

Access and membership change modeling allows Access Information Center users to see what steps must
be taken to adjust a trustee’s access to a specific resource, as well as what impact the changes
will have on that trustee’s access across the targeted file system and Active Directory
environments.

See the
[Change Modeling](/docs/accessinformationcenter/11.6/resourceaudit/changemodeling/overview.md)
topic for additional information.
