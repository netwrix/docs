---
title: "Active Directory Reports Quick Reference"
description: "Find which Active Directory reports are available in the Resources pane of Access Information Center at the node, domain, domain object, and exception levels."
sidebar_position: 10
---

# Active Directory Reports Quick Reference

The following Active Directory reports are available for selection within the Resources pane.

## Active Directory Node Reports

The following reports are available at the Active Directory node level:

| Report                                    | Description                                                                                                                           |
| ----------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------- |
| [Domain Summary Report](/docs/accessinformationcenter/12.0/resource-audit/activedirectory/domainsummary.md) | Provides a top-level view of domains that Access Analyzer has scanned.                                                                          |
| [Exceptions Report](/docs/accessinformationcenter/12.0/resource-audit/activedirectory/exceptions.md)        | Provides a list of exceptions that were found across the targeted Active Directory environment. This report includes a Details table. |

## Active Directory > Domain Level Reports

The following reports are available at the domain level:

| Report                                                                    | Description                                                                                                   |
| ------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------- |
| Activity Report                                                           | Shows but has no data at the domain level.                                                              |
| [Exceptions Report](/docs/accessinformationcenter/12.0/resource-audit/activedirectory/domain/exceptions.md)                                 | Provides a list of exceptions found on the selected domain. This report includes a Details table.             |
| [Membership Changes Report](/docs/accessinformationcenter/12.0/resource-audit/activedirectory/domain/membershipchanges.md)                  | Provides a list of groups that had membership changes on the selected domain during the specified date range. |
| [Principal Attribute Changes Report](/docs/accessinformationcenter/12.0/resource-audit/activedirectory/domain/principalattributechanges.md) | Provides change event information by trustee on the selected domain during the specified date range.          |

## Active Directory > Domain > Domain Object Level Report

The following reports are available at the domain object level:

| Report                                            | Description                                                                                                                           |
| ------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------- |
| [Access Report](/docs/accessinformationcenter/12.0/resource-audit/activedirectory/domainobject/access.md)           | Provides information on the level of access trustees have at the domain object level. This report includes a Permission Source table. |
| [Permissions Report](/docs/accessinformationcenter/12.0/resource-audit/activedirectory/domainobject/permissions.md) | Provides the trustees that have rights on the selected Active Directory object.                                                       |

## Active Directory > Domain > Exceptions Node Report

The following report is available at the Exceptions node level:

| Report                                        | Description                                                                                                           |
| --------------------------------------------- | --------------------------------------------------------------------------------------------------------------------- |
| [Exceptions Report](/docs/accessinformationcenter/12.0/resource-audit/activedirectory/exceptions/exceptions.md) | Provides the trustees that have rights on the selected Active Directory object. This report includes a Details table. |

## Active Directory > Domain > Exceptions > Exception Type Level Report

The following report is available at the exception type level:

| Report                                                      | Description                                                                                                                                                                                                                         |
| ----------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| [Exceptions by Type Report](/docs/accessinformationcenter/12.0/resource-audit/activedirectory/exceptions/exceptionsbytype.md) | Provides details on the selected exception type. An exception is a problem or risk to Active Directory security. Each of these reports includes a Member Of table. Certain exception types also include a Members table. |
