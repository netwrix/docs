---
title: "Remove-User"
description: "Use the Remove-User commandlet in Directory Manager to delete a user from the directory, with syntax, the required Identity parameter, and an example."
sidebar_position: 40
---

# Remove-User

Use the **Remove-User** commandlet to delete a user from directory.

## Syntax

```
Remove-User
-Identity <string[]>
[-IdentityStoreId <int>]
[-SecurityToken <CustomClaimsPrincipal>]
[-Credential <pscredential>]
[<CommonParameters>]
```

## Required Parameter

- Identity

Example:

The following command deletes a user with the specified name.

```
Remove-User -Identity "osama"
```

See Also

- [All Commands](/docs/directorymanager/11.0/managementshell/commands.md)
- [User Commands](/docs/directorymanager/11.0/managementshell/user/overview.md)
- [Parameters](/docs/directorymanager/11.0/managementshell/parameters.md)
