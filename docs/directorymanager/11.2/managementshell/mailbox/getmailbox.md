---
title: "Get-Mailbox"
description: "Use the Get-Mailbox commandlet in Directory Manager to retrieve basic information about mailboxes that match your criteria, with syntax and an example."
sidebar_position: 10
---

# Get-Mailbox

Use the Get-Mailbox commandlet to retrieve basic information about a mailbox that match your given
criteria.

## Syntax

```
Get-MailBox
[[-Identity] <string[]>]
[-SearchContainer <string[]>]
[-SearchContainersScopeList <string>]
[-MailBoxStore <string>]
[-ShouldReturnCollection]
[-MaxItemsToDisplay <int>]
[-ObjectType <string[]>]
[-LdapFilter <string>]
[-SmartFilter <string>]
[-ServerFilter <string>]
[-AttributesToLoad <string[]>]
[-IdentityStoreId <int>]
[-SecurityToken <CustomClaimsPrincipal>]
[-Credential <pscredential>]
[<CommonParameters>]
```

## Required Parameter

- None

Example:

The following command retrieves the specified mailbox from the connected identity store.

```
Get-MailBox -Identity "OsamaMailBox"
```

**See Also**

- [All Commands](/docs/directorymanager/11.2/managementshell/commands.md)
- [Mailbox Commands](/docs/directorymanager/11.2/managementshell/mailbox/overview.md)
- [Parameters](/docs/directorymanager/11.2/managementshell/parameters.md)
