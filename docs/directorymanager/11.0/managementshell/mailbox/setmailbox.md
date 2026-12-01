---
title: "Set-Mailbox"
description: "Use the Set-Mailbox commandlet in Directory Manager to modify mailbox properties such as city, country, department, and custom attributes with its parameters."
sidebar_position: 40
---

# Set-Mailbox

The **Set-Mailbox** commandlet modifies a mailbox in Directory. Most mailbox properties can be
directly modified by using the parameters of this commandlet.

## Syntax

```
Set-MailBox
-Identity <string>
[-FirstName <string>]
[-LastName <string>]
[-Title <string>]
[-City <string>]
[-State <string>]
[-Zip <string>]
[-Country <string>]
[-Initials <string>]
[-Address <string>]
[-Office <string>]
[-Business <string>]
[-Add <hashtable[]>]
[-Remove <hashtable[]>]
[-Replace <hashtable[]>]
[-Clear <string[]>]
[-Department <string>]
[-Company <string>]
[-Assistant <string>]
[-HomePage <string>]
[-Alias <string>]
[-EmailAddress <string>]
[-Description <string>]
[-Notes <string>]
[-AdministrativeNotes <string>]
[-DisplayName <string>]
[-SimpleDisplayName <string>]
[-CustomAttribute1 <string>]
[-CustomAttribute2 <string>]
[-CustomAttribute3 <string>]
[-CustomAttribute4 <string>]
[-CustomAttribute5 <string>]
[-CustomAttribute6   <string>]
[-CustomAttribute7 <string>]
[-CustomAttribute8 <string>]
[-CustomAttribute9 <string>]
[-CustomAttribute10 <string>]
[-CustomAttribute11 <string>]
[-CustomAttribute12 <string>]
[-CustomAttribute13 <string>]
[-CustomAttribute14 <string>]
[-CustomAttribute15 <string>]
[-Delimiter <string>]
[-IdentityStoreId <int>]
[-SecurityToken <CustomClaimsPrincipal>]
[-Credential <pscredential>]
[<CommonParameters>]

```

## Required Parameter

- Identity

Example:

The following commandlet modifies the country value of the specified mailbox in the connected
identity store.

```
Set-MailBox -Identity "OsamaMailBox" -Country "Pakistan"
```

See Also

- [All Commands](/docs/directorymanager/11.0/managementshell/commands.md)
- [Mailbox Commands](/docs/directorymanager/11.0/managementshell/mailbox/overview.md)
- [Parameters](/docs/directorymanager/11.0/managementshell/parameters.md)
