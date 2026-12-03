---
title: "Remove-User"
description: "Learn the syntax and parameters of the Remove-User commandlet in Directory Manager, and see an example that deletes a user from the directory by identity."
sidebar_position: 40
---

# Remove-User

Use the Remove-User commandlet to delete a user from directory.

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
