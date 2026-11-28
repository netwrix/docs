---
document type: cmdlet
external help file: Imanami.GroupID.Management.dll-Help.xml
HelpUri: https://docs.netwrix.com/docs/directorymanager/11_2/managementshell/user/getuser
Locale: en-US
Module Name: Imanami.GroupID.Management
ms.date: 11/27/2026
PlatyPS schema version: 2024-05-01
title: Get-User
description: "Gets users from the connected identity store by identity, search container, or LDAP filter."
keywords:
  - Get-User
  - retrieve user
  - user search
  - LDAP filter
  - Management Shell
sidebar_position: 10
---

# Get-User

## SYNOPSIS

Gets users from an identity store.

## SYNTAX

### __AllParameterSets

```
Get-User [[-Identity] <string[]>] [-SearchContainer <string[]>] [-ShouldReturnCollection]
 [-MaxItemsToDisplay <int>] [-SearchContainersScopeList <string[]>] [-LdapFilter <string>]
 [-ServerFilter <string>] [-Resolved] [-AttributesToLoad <string[]>] [-IdentityStoreId <int>]
 [-SecurityToken <CustomClaimsPrincipal>] [-Credential <pscredential>]
```

## ALIASES

None.

## DESCRIPTION

Get-User searches the identity store for objects of the user object class and returns their attributes. In Active Directory, the results can include computer accounts, because they also have the user object class. The command doesn't change anything.

Without parameters, it returns up to 1000 objects. Use Identity, SearchContainer, and LdapFilter to narrow the search, and use MaxItemsToDisplay to change the limit.

## EXAMPLES

### Example 1: Get a user by identity

This example gets one user by SAM account name.

```powershell
Get-User -Identity "jsmith"
```

### Example 2: Search a container with a filter

This example searches only the Sales container for users whose last name is Smith, returns at most 5 results, and loads the distinguishedName, mail, and displayName attributes.

```powershell
Get-User -SearchContainer "OU=Sales,DC=example,DC=com" -SearchContainersScopeList "1" -LdapFilter "(sn=Smith)" -MaxItemsToDisplay 5 -AttributesToLoad distinguishedName,mail,displayName
```

## PARAMETERS

### -AttributesToLoad

Specifies the attributes to load. When you use this parameter, the command loads the attributes that you list instead of its default set, so other output properties can be empty. Include every attribute that you need.

```yaml
Type: System.String[]
DefaultValue: ''
SupportsWildcards: false
Aliases: []
ParameterSets:
- Name: (All)
  Position: Named
  IsRequired: false
  ValueFromPipeline: true
  ValueFromPipelineByPropertyName: true
  ValueFromRemainingArguments: false
DontShow: false
AcceptedValues: []
HelpMessage: ''
```

### -Credential

Specifies the user account to run the command as. Use it together with IdentityStoreId. To create the value, use Get-Credential.

```yaml
Type: System.Management.Automation.PSCredential
DefaultValue: ''
SupportsWildcards: false
Aliases:
- PSCredential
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

Specifies the user. Use a distinguished name, GUID, SID, SAM account name, DOMAIN\name, or name. A user principal name is not accepted, and wildcards are not supported.

```yaml
Type: System.String[]
DefaultValue: ''
SupportsWildcards: false
Aliases:
- distinguishedName
ParameterSets:
- Name: (All)
  Position: 0
  IsRequired: false
  ValueFromPipeline: true
  ValueFromPipelineByPropertyName: true
  ValueFromRemainingArguments: false
DontShow: false
AcceptedValues: []
HelpMessage: ''
```

### -IdentityStoreId

Specifies the ID of the identity store to sign in to with the account in Credential. Use it together with Credential.

```yaml
Type: System.Int32
DefaultValue: ''
SupportsWildcards: false
Aliases:
- storeid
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

### -LdapFilter

Specifies an LDAP filter that the results must match, such as (department=Sales). You can use an asterisk as a wildcard at the start or end of a value.

```yaml
Type: System.String
DefaultValue: ''
SupportsWildcards: false
Aliases: []
ParameterSets:
- Name: (All)
  Position: Named
  IsRequired: false
  ValueFromPipeline: true
  ValueFromPipelineByPropertyName: true
  ValueFromRemainingArguments: false
DontShow: false
AcceptedValues: []
HelpMessage: ''
```

### -MaxItemsToDisplay

Specifies the maximum number of objects to return. The default is 1000.

```yaml
Type: System.Int32
DefaultValue: '1000'
SupportsWildcards: false
Aliases:
- maximumItemsToDisplay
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

### -Resolved

Requests resolved (display) values in the output instead of raw identifiers.

```yaml
Type: System.Management.Automation.SwitchParameter
DefaultValue: ''
SupportsWildcards: false
Aliases:
- ShowResolvedValues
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

### -SearchContainer

Specifies the distinguished names of the containers to search.

```yaml
Type: System.String[]
DefaultValue: ''
SupportsWildcards: false
Aliases: []
ParameterSets:
- Name: (All)
  Position: Named
  IsRequired: false
  ValueFromPipeline: true
  ValueFromPipelineByPropertyName: true
  ValueFromRemainingArguments: false
DontShow: false
AcceptedValues: []
HelpMessage: ''
```

### -SearchContainersScopeList

Sets the search scope for the containers in SearchContainer. Specify 1 to search only the container, or 2 to also search its subcontainers. The default is 2. Specify one value to apply to all containers, or one value for each container. Other values cause an error.

```yaml
Type: System.String[]
DefaultValue: '2'
SupportsWildcards: false
Aliases: []
ParameterSets:
- Name: (All)
  Position: Named
  IsRequired: false
  ValueFromPipeline: true
  ValueFromPipelineByPropertyName: true
  ValueFromRemainingArguments: false
DontShow: false
AcceptedValues:
- '1'
- '2'
HelpMessage: ''
```

### -SecurityToken

Specifies a security token, as a CustomClaimsPrincipal object, under which the command runs.

```yaml
Type: Imanami.STS.Core.Models.CustomClaimsPrincipal
DefaultValue: ''
SupportsWildcards: false
Aliases:
- token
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

### -ServerFilter

Specifies a server filter for the search.

```yaml
Type: System.String
DefaultValue: ''
SupportsWildcards: false
Aliases: []
ParameterSets:
- Name: (All)
  Position: Named
  IsRequired: false
  ValueFromPipeline: true
  ValueFromPipelineByPropertyName: true
  ValueFromRemainingArguments: false
DontShow: false
AcceptedValues: []
HelpMessage: ''
```

### -ShouldReturnCollection

Returns the search results as one collection of identity store objects instead of separate formatted objects.

```yaml
Type: System.Management.Automation.SwitchParameter
DefaultValue: ''
SupportsWildcards: false
Aliases:
- ReturnCollection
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

### System.String[]

You can pipe identities to Identity, by value or by property name. AttributesToLoad, SearchContainer, and SearchContainersScopeList also accept pipeline input.

### System.String

LdapFilter and ServerFilter accept pipeline input.

## OUTPUTS

### System.Dynamic.ExpandoObject

By default, returns one object for each user, with properties such as Name, DisplayName, DistinguishedName, SAMAccountName, UserPrincipalName, ObjectGuid, ObjectClass, Description, Manager, and WhenCreated. Other loaded attributes appear as additional properties.

### System.Collections.Generic.List[Imanami.GroupID.DataTransferObjects.DataContracts.Services.IdentityStoreObject]

With ShouldReturnCollection, returns the search results as one collection.

### System.String

If no object matches, returns the text No User Found. With ShouldReturnCollection, the empty collection follows the text. If an error occurs during the search, the command returns the error message as text.

## NOTES

You must connect to an identity store before you run this cmdlet.

A valid Directory Manager license is required.

## RELATED LINKS

- [Get-Object](/docs/directorymanager/11.2/managementshell/membership/getobject.md)
- [New-User](/docs/directorymanager/11.2/managementshell/user/newuser.md)
- [Set-User](/docs/directorymanager/11.2/managementshell/user/setuser.md)
