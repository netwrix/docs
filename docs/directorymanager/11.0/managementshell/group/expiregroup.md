---
title: "Expire-Group"
description: "Use the Expire-Group commandlet in Directory Manager to temporarily expire a group and stop all notifications to it, with syntax and an example."
sidebar_position: 20
---

# Expire-Group

The **Expire-Group** commandlet expires a group temporarily. All notifications to the expired group
will be stopped.

You can view events related to this commandlet in GroupID portal, against the **History** node in
the left panel.

## Syntax

```
Expire-Group
-Identity <string[]>
[-IdentityStoreId <int>]
[-SecurityToken <CustomClaimsPrincipal>]
[-Credential <pscredential>]
[<CommonParameters>]
```

## Required Parameter

- Identity

Example:

The following command expires the specified group from the connected identity store.

```
Expire-Group –Identity "CN=Training,OU=Local Recruiting,DC=HR,DC=Imanami,DC=US"
```

See Also

- [All Commands](/docs/directorymanager/11.0/managementshell/commands.md)
- [Group Commands](/docs/directorymanager/11.0/managementshell/group/overview.md)
- [Parameters](/docs/directorymanager/11.0/managementshell/parameters.md)
