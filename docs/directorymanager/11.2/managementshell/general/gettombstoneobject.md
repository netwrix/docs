---
document type: cmdlet
external help file: Imanami.GroupID.Management.dll-Help.xml
HelpUri: https://docs.netwrix.com/docs/directorymanager/11_2/managementshell/general/gettombstoneobject
Locale: en-US
Module Name: Imanami.GroupID.Management
ms.date: 11/27/2026
PlatyPS schema version: 2024-05-01
title: Get-TombstoneObject
description: "Searches the connected identity store for deleted objects, including tombstone objects, and returns their information."
keywords:
  - Get-TombstoneObject
  - tombstone objects
  - deleted objects
  - restore deleted group
  - Directory Manager PowerShell
sidebar_position: 60
---

# Get-TombstoneObject

## SYNOPSIS

Gets information about deleted objects in the connected identity store.

## SYNTAX

### __AllParameterSets

```
Get-TombstoneObject [[-Identity] <string[]>] [-SearchContainer <string[]>] [-ShouldReturnCollection]
 [-ExportMultiValued] [-ExportSeperator <string>] [-MaxItemsToDisplay <int>]
 [-SearchContainersScopeList <string[]>] [-LdapFilter <string>] [-ServerFilter <string>] [-Resolved]
 [-AttributesToLoad <string[]>] [-IdentityStoreId <int>] [-SecurityToken <CustomClaimsPrincipal>]
 [-Credential <pscredential>]
```

## ALIASES

None.

## DESCRIPTION

Get-TombstoneObject searches for deleted objects. When you delete an object from Active Directory, the directory marks it as deleted, removes most of its properties, and moves it to a special container. Such an object is called a tombstone object. The search also includes objects that Directory Manager has marked as deleted. The command doesn't change any data.

You can search by identity, containers, or an LDAP filter. By default, the command returns up to 1,000 objects. If nothing matches, it returns the text "No Group Found".

## EXAMPLES

### Example 1: Get all deleted objects

This example returns the deleted objects in the connected identity store.

```powershell
Get-TombstoneObject
```

### Example 2: Filter by common name

This example returns up to 50 deleted objects whose common names start with the letter S, and shows resolved values.

```powershell
Get-TombstoneObject -LdapFilter "(cn=S*)" -MaxItemsToDisplay 50 -Resolved
```

### Example 3: Find an object as another account

This example looks for a deleted object by its GUID, under another account in the identity store with ID 2, and returns the result as one collection.

```powershell
$credential = Get-Credential
Get-TombstoneObject -Identity "3f2b8c1e5d474a9b9c0e7a1d2e6f4b83" -ShouldReturnCollection -IdentityStoreId 2 -Credential $credential
```

## PARAMETERS

### -AttributesToLoad

Specifies attributes to load.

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

### -ExportMultiValued

Requests multivalued attributes in a form that you can export.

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

### -ExportSeperator

Specifies the separator for the values of multivalued attributes.

```yaml
Type: System.String
DefaultValue: ';'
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

Specifies the deleted object to find, for example by GUID or name. The directory changes the distinguished name of a tombstone object, so the GUID is a dependable choice.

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

Specifies an LDAP filter for the search, for example (cn=S*). Don't put spaces around the equal sign.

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

Specifies the maximum number of objects to return.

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

Shows resolved values, such as names, instead of stored identifiers in formatted results.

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

Specifies one or more containers to search, by distinguished name or GUID. To set whether subcontainers are included, use SearchContainersScopeList.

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

Specifies the search scope for each container in SearchContainer, in the same order. Specify 1 to search only the container, or 2 to include its subcontainers. If you specify one value, it applies to all containers. The default is 2.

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

Specifies a server filter.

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

Returns all results as one list of identity store objects instead of one formatted object for each result.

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

You can pipe string arrays to Identity, SearchContainer, SearchContainersScopeList, and AttributesToLoad.

### System.String

LdapFilter and ServerFilter accept pipeline input.

## OUTPUTS

### System.Dynamic.ExpandoObject

Without ShouldReturnCollection, one object for each result. Useful properties include DistinguishedName, Name, DisplayName, and ObjectGuid.

### List[Imanami.GroupID.DataTransferObjects.DataContracts.Services.IdentityStoreObject]

With ShouldReturnCollection, one list that contains all results.

### System.String

The text "No Group Found" when nothing matches. With ShouldReturnCollection, the command also returns the empty list. The command returns error messages as text.

## NOTES

You must connect to an identity store before you run this cmdlet. The command requires a valid Group Management license.

## RELATED LINKS

- [Restore-TombstoneObject](/docs/directorymanager/11.2/managementshell/general/restoretombstoneobject.md)
