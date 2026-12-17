---
title: "Group Reports Quick Reference Guide"
description: "Compare Access Information Center group reports for Active Directory and Entra ID groups, including membership, effective access, and permissions."
sidebar_position: 10
---

# Group Reports Quick Reference Guide

The following reports are available for selection within the Group Audit interface for an Active
Directory Group:

| Report                                                   | Description                                                                                                                                                                                                                                                     |
| -------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| [Attribute Changes Report](/docs/accessinformationcenter/12.0/resource-audit/group/attributechanges.md)          | Provides specific details for every attribute change to the audited group during the selected date range.                                                                                                                                                       |
| [Effective Access Report](/docs/accessinformationcenter/12.0/resource-audit/group/effectiveaccess.md)            | Provides insight into every resource the audited group has access to and what level of access has been granted. Effective access is a calculation based on several variables according to the type of resource. This report includes a Permission Source table. |
| [Member Changes Report](/docs/accessinformationcenter/12.0/resource-audit/group/memberchanges.md)                | Provides specific details for any membership changes to the audited group during the selected date range.                                                                                                                                                       |
| [Member Of Report](/docs/accessinformationcenter/12.0/resource-audit/group/memberof.md)                          | Provides a list of all groups of which the audited group is a member. This report includes a Membership Paths table.                                                                                                                                            |
| [Members Report](/docs/accessinformationcenter/12.0/resource-audit/group/members.md)                             | Provides a list of all trustees, users, and groups with membership in the audited group. This report includes a Membership Paths table.                                                                                                                         |
| [Members Report for a Built-in Group](/docs/accessinformationcenter/12.0/resource-audit/group/membersbuiltin.md) | Provides a list of all trustees, users, and groups with membership in the audited built-in group. This report includes a Membership Paths table.                                                                                                                |
| [Object Permissions Report](/docs/accessinformationcenter/12.0/resource-audit/group/objectpermissions.md)        | Provides details on Active Directory permissions to the object.                                                                                                                                                                                                 |
| [Permissions Report](/docs/accessinformationcenter/12.0/resource-audit/group/permissions.md)                     | Provides a list of all resources where the audited group has been assigned permissions.                                                                                                                                                                         |

## Entra ID Group Reports

The following reports are available for selection within the Group Audit interface for an Entra ID
(formerly Azure Active Directory) group:

| Report                                                                   | Description                                                                                                                                                                                                                                                              |
| ------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| [Effective Access Report for Entra ID Group](/docs/accessinformationcenter/12.0/resource-audit/group/effectiveaccess-entra.md) | Provides insight into every resource the audited Entra ID group has access to and what level of access has been granted. Effective access is a calculation based on several variables according to the type of resource. This report includes a Permission Source table. |
| [Member Of Report for Entra ID Group](/docs/accessinformationcenter/12.0/resource-audit/group/memberof-entra.md)               | Provides a list of all Entra ID groups of which the audited group is a member. This report includes a Membership Paths table.                                                                                                                                            |
| [Members Report for Entra ID Group](/docs/accessinformationcenter/12.0/resource-audit/group/members-entra.md)                  | Provides a list of all trustees, users, and groups with membership in the audited Entra ID group. This report includes a Membership Paths table.                                                                                                                         |
| [Permissions Report for Entra ID Group](/docs/accessinformationcenter/12.0/resource-audit/group/permissions-entra.md)          | Provides a list of all resources where the audited Entra ID group has been assigned permissions.                                                                                                                                                                         |
