---
document type: cmdlet
external help file: Imanami.GroupID.Management.dll-Help.xml
HelpUri: https://docs.netwrix.com/docs/directorymanager/11_2/managementshell/identitystore/getuserrole
Locale: en-US
Module Name: Imanami.GroupID.Management
ms.date: 11/27/2026
PlatyPS schema version: 2024-05-01
title: Get-UserRole
description: "Gets the highest-priority role or all roles of a user in an identity store."
keywords:
  - Get-UserRole
  - user role
  - identity store roles
  - Directory Manager client
  - Directory Manager PowerShell
sidebar_position: 120
---

# Get-UserRole

## SYNOPSIS

Gets the role names of a user in an identity store.

## SYNTAX

### __AllParameterSets

```
Get-UserRole [-Identity] <string> [-IdentityStoreName <string>] [-ClientName <string>] [-All]
```

## ALIASES

None.

## DESCRIPTION

Get-UserRole shows the names of the roles that a user has in an identity store. A user can have different roles in different Directory Manager clients.

Without All, the command writes the warning "Showing highest priority only." and returns the name of the highest-priority role. This also applies when you use ClientName. With All, it returns every role name in priority order, starting with the highest priority. ClientName limits the roles to those for one client.

If you omit IdentityStoreName, the command uses the connected identity store. This command doesn't change anything.

## EXAMPLES

### Example 1: Get the highest-priority role in the connected identity store

This example gets the highest-priority role of the testingaccount user in the connected identity store.

```powershell
Get-UserRole -Identity testingaccount
```

### Example 2: Get the role for one client in a specific identity store

This example gets the highest-priority role of the testingaccount@example.com user for the Admin Center client in the AdStore9 identity store.

```powershell
Get-UserRole -Identity testingaccount@example.com -IdentityStoreName AdStore9 -ClientName 'Admin Center'
```

### Example 3: Get all roles of several users

This example sends two user names through the pipeline and gets all roles of each user in the connected identity store.

```powershell
'euser1', 'euser2' | Get-UserRole -All
```

## PARAMETERS

### -All

Returns the names of all the user's roles in priority order. Without it, the command returns only the highest-priority role.

```yaml
Type: System.Management.Automation.SwitchParameter
DefaultValue: ''
SupportsWildcards: false
Aliases: []
ParameterSets:
- Name: (All)
  Position: Named
  IsRequired: false
  ValueFromPipeline: false
  ValueFromPipelineByPropertyName: false
  ValueFromRemainingArguments: false
DontShow: false
AcceptedValues: []
HelpMessage: ''
```

### -ClientName

Specifies the name of a Directory Manager client to limit the roles to, such as Admin Center. The name isn't case-sensitive. To list clients, use Get-Client.

```yaml
Type: System.String
DefaultValue: ''
SupportsWildcards: false
Aliases: []
ParameterSets:
- Name: (All)
  Position: Named
  IsRequired: false
  ValueFromPipeline: false
  ValueFromPipelineByPropertyName: false
  ValueFromRemainingArguments: false
DontShow: false
AcceptedValues: []
HelpMessage: ''
```

### -Identity

Specifies the user. Enter the exact sAMAccountName, common name, user principal name, object GUID, SID, or distinguished name. The value must match only one user.

```yaml
Type: System.String
DefaultValue: ''
SupportsWildcards: false
Aliases: []
ParameterSets:
- Name: (All)
  Position: 0
  IsRequired: true
  ValueFromPipeline: true
  ValueFromPipelineByPropertyName: true
  ValueFromRemainingArguments: false
DontShow: false
AcceptedValues: []
HelpMessage: ''
```

### -IdentityStoreName

Specifies the name of the identity store. The name isn't case-sensitive. Required when the shell isn't connected to an identity store. If you omit it, the command uses the connected identity store.

```yaml
Type: System.String
DefaultValue: ''
SupportsWildcards: false
Aliases: []
ParameterSets:
- Name: (All)
  Position: Named
  IsRequired: false
  ValueFromPipeline: false
  ValueFromPipelineByPropertyName: false
  ValueFromRemainingArguments: false
DontShow: false
AcceptedValues: []
HelpMessage: ''
```

### CommonParameters

This cmdlet supports the common parameters: -Debug, -ErrorAction, -ErrorVariable,
-InformationAction, -InformationVariable, -OutBuffer, -OutVariable, -PipelineVariable,
-ProgressAction, -Verbose, -WarningAction, and -WarningVariable. For more information, see
[about_CommonParameters](https://go.microsoft.com/fwlink/?LinkID=113216).

## INPUTS

### System.String

You can pipe user identities to this cmdlet. You can also pipe objects that have an Identity property.

## OUTPUTS

### System.String

Returns role names. Without All, returns one name, the highest-priority role. With All, returns a collection of names in priority order.

For piped input, the command writes the role names for each user in turn. The strings don't include the user name. To keep roles with their user, run the command once for each user.

## NOTES

If the shell isn't connected to an identity store, you must specify IdentityStoreName.

## RELATED LINKS

- [Get-ConnectedUserRole](/docs/directorymanager/11.2/managementshell/general/getconnecteduserrole.md)
- [Get-IdentityStoreRoles](/docs/directorymanager/11.2/managementshell/identitystore/getidentitystoreroles.md)
- [Get-Client](/docs/directorymanager/11.2/managementshell/identitystore/getclient.md)
