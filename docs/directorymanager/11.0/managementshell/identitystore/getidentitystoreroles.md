---
title: "Get-IdentityStoreRoles"
description: "Use the Get-IdentityStoreRoles commandlet in Directory Manager to retrieve the name, priority, criteria, and permissions of security roles in an identity store."
sidebar_position: 70
---

# Get-IdentityStoreRoles

The commandlet **Get-IdentityStoreRoles** retrieves information about the security roles associated
with an identity store. The information includes role name, role priority, role criteria and role
permissions.

## Syntax

```
Get-IdentityStoreRoles
[-IdentityStoreName] <String> [[-RoleName] <String>]
[[-Subset] <String>]
[-IdentityStoreId <Int32>]
[-SecurityToken <CustomClaimsPrincipal>]
[-Credential <PSCredential>]
[-WarningAction <ActionPreference>]
[-InformationAction <ActionPreference>]
[-WarningVariable <String>]
[-InformationVariable <String>]
[-PipelineVariable <String>]
[<CommonParameters>]
```

## Required Parameter

- IdentityStoreName

Example 1:

This example retrieves information of customrole1 role in AdStore1 identity store.

```
Get-IdentityStoreRoles -IdentityStoreName AdStore1 -RoleName customrole1
```

Example 2:

This example provides information about all roles in adstore1 identity store.

```
Get-IdentityStoreRoles -IdentityStoreName adstore1
```

Example 3:

This example retrieves information about two security roles – customrole1 and customrole2 – in
AdStore1 identity store through the pipeline operator.

```
'customrole1', 'customrole2' | Get-IdentityStoreRoles -IdentityStoreName AdStore1
```

See Also

- [All Commands](/docs/directorymanager/11.0/managementshell/commands.md)
- [Identity Store Commands](/docs/directorymanager/11.0/managementshell/identitystore/overview.md)
- [Parameters](/docs/directorymanager/11.0/managementshell/parameters.md)
