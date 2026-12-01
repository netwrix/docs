---
title: "Get-RolePermissionNames"
description: "Use the Get-RolePermissionNames commandlet in Directory Manager to list permission names you can assign to or revoke from a security role."
sidebar_position: 90
---

# Get-RolePermissionNames

The commandlet Get-RolePermissionNames helps user to see the names of the permissions that can be
assigned to / revoked from a security role in an identity store.

## Syntax

```
Get-RolePermissionNames
[-IncludeEntityTypes]
[<CommonParameters>]
```

## Required Parameter

- None

Example 1:

This example provides a list of permission names for a security role.

```
Get-RolePermissionNames
```

Example 2:

This example provides a list of permission names along with the category of a permission.

```
Get-RolePermissionNames -IncludeEntityTypes
```
