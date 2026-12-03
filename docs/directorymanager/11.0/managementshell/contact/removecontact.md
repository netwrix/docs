---
title: "Remove-Contact"
description: "Use the Remove-Contact cmdlet in Directory Manager to delete a contact from the directory, with syntax, the required Identity parameter, and an example."
sidebar_position: 30
---

# Remove-Contact

Use the **Remove-Contact** cmdlet to delete a contact from the directory.

## Syntax

```
Remove-Contact
-Identity <string[]>
[-IdentityStoreId <int>]
[-SecurityToken <CustomClaimsPrincipal>]
[-Credential <pscredential>]
[<CommonParameters>]
```

## Required Parameter

- Identity

Example:

The following command deletes the specified contact from the identity store.

```
Remove-Contact -Identity "OsamaContact"
```

See Also

- [All Commands](/docs/directorymanager/11.0/managementshell/commands.md)
- [Contact Commands](/docs/directorymanager/11.0/managementshell/contact/overview.md)
- [Parameters](/docs/directorymanager/11.0/managementshell/parameters.md)
