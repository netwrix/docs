---
title: "Exceptions Node Reports"
description: "Find which exception types Access Analyzer reports for a domain, including circular nesting, empty groups, large tokens, and stale users."
sidebar_position: 60
---

# Exceptions Node Reports

The following report is available at the **Exceptions** node:

- [Exceptions Report](/docs/accessinformationcenter/12.0/resource-audit/activedirectory/exceptions/exceptions.md)

The Exceptions node displays when Access Analyzer identifies exceptions on the selected domain. When
present, expand it to view the exception type level reports. The following nodes may show
under the Exceptions node for a domain when that exception type appears:

- Circular Nesting – Groups with circular references in their effective membership
- Deeply Nested – Groups with deep levels of membership nesting
- Empty Group – Groups with no membership
- Large Groups – Groups with a large amount of effective members
- Large Token – Users with a large amount of authorization groups in their token
- Single Member Group – Groups with a single direct member
- Stale Membership – Groups with a high percentage of effective members that are stale users
- Stale Users – Users who have not logged onto the domain for an extended period of time

The Exceptions report for each exception type level displays filtered exception information. See the
[Exceptions by Type Report](/docs/accessinformationcenter/12.0/resource-audit/activedirectory/exceptions/exceptionsbytype.md) topic for additional information.
