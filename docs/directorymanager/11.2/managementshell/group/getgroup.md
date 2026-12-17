---
document type: cmdlet
external help file: Imanami.GroupID.Management.dll-Help.xml
HelpUri: https://docs.netwrix.com/docs/directorymanager/11_2/managementshell/group/getgroup
Locale: en-US
Module Name: Imanami.GroupID.Management
ms.date: 11/27/2026
PlatyPS schema version: 2024-05-01
title: Get-Group
description: "Retrieves groups from the identity store by identity, container, LDAP filter, or smart filter."
keywords:
  - Get-Group
  - retrieve groups
  - LDAP filter
  - SearchContainer
  - Directory Manager PowerShell
sidebar_position: 30
---

# Get-Group

## SYNOPSIS

Retrieves groups from the connected identity store.

## SYNTAX

### __AllParameterSets

```
Get-Group [[-Identity] <string[]>] [-SearchContainer <string[]>] [-ShouldReturnCollection]
 [-ExportMultiValued] [-ExportSeperator <string>] [-MaxItemsToDisplay <int>]
 [-SearchContainersScopeList <string[]>] [-LdapFilter <string>] [-SmartFilter <string>]
 [-ServerFilter <string>] [-Resolved] [-AttributesToLoad <string[]>] [-IdentityStoreId <int>]
 [-SecurityToken <CustomClaimsPrincipal>] [-Credential <pscredential>]
```

## ALIASES

None.

## DESCRIPTION

Get-Group searches the identity store and returns the groups that match your criteria. The results include unmanaged groups and groups that Directory Manager manages. The command doesn't change any data.

You can find a specific group by its identity, or you can search containers and narrow the results with an LDAP filter or a smart filter. By default, the command returns up to 1,000 groups and loads a standard set of group attributes.

## EXAMPLES

### Example 1: Get one group by distinguished name

This example returns the Training group.

```powershell
Get-Group -Identity "CN=Training,OU=Recruiting,DC=example,DC=com"
```

### Example 2: Search two containers with an LDAP filter

This example returns groups whose display name begins with S from the first container only and from the second container with its sub-containers, under another account in the identity store with ID 2.

```powershell
$credential = Get-Credential
Get-Group -SearchContainer "OU=Recruiting,DC=example,DC=com","OU=Outsourcing,DC=example,DC=com" -SearchContainersScopeList "1","2" -LdapFilter "(DisplayName=S*)" -IdentityStoreId 2 -Credential $credential
```

### Example 3: Find groups that aren't expired and show names

This example returns up to 100 groups that match the smart filter for groups that aren't expired. It shows names instead of GUIDs for owners and members.

```powershell
Get-Group -SmartFilter "(IsExpired=False)" -Resolved -MaxItemsToDisplay 100
```

## PARAMETERS

### -AttributesToLoad

Specifies the directory attributes to load for each group. Your list replaces the standard set of attributes, so include every attribute that you want to read. Specify directory attribute names, not output property names, for example `"description","info","extensionAttribute1"`.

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

Returns multivalued properties, such as Member and AdditionalOwner, as single text values that are easier to export. ExportSeperator sets the separator.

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

Specifies the text that separates the values when you use ExportMultiValued. The default is a semicolon.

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

Specifies the group to return. Use a distinguished name, GUID, SID, domain\name value, SAM account name, or name.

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

Specifies an LDAP search filter, such as (DisplayName=S*). Don't put spaces around the equal sign, because the spaces become part of the filter.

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

Specifies the maximum number of groups to return. The default is 1,000.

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

Shows names instead of GUIDs for values such as the manager, additional owners, and members.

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

Specifies one or more containers to search, as distinguished names or GUIDs. Enclose each distinguished name in its own quotation marks and separate them with commas, as in Example 2.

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

Specifies the search scope for the containers in SearchContainer. Use 1 to search only the container, or 2 to also search its sub-containers. Specify one value for all containers, or one value for each container in the same order. The default is 2.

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

Accepts a string value as a server filter. The value can't be empty.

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

Returns all results as one list object instead of one object for each group. The list holds the raw search results, so Resolved and ExportMultiValued don't apply.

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

### -SmartFilter

Specifies a filter on group properties that Directory Manager stores, written in LDAP filter syntax. You can filter on GroupSecurity, ExpirationPolicy, ExpirationDate, and IsExpired. For example: (IsExpired=False). GroupSecurity values are Private, Semi_Private, and Public. ExpirationPolicy is the number of days in the expiration policy. IsExpired is True or False. The value can't be empty.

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

### CommonParameters

This cmdlet supports the common parameters: -Debug, -ErrorAction, -ErrorVariable,
-InformationAction, -InformationVariable, -OutBuffer, -OutVariable, -PipelineVariable,
-ProgressAction, -Verbose, -WarningAction, and -WarningVariable. For more information, see
[about_CommonParameters](https://go.microsoft.com/fwlink/?LinkID=113216).

## INPUTS

### System.String[]

You can pipe string arrays to this cmdlet. Identity, SearchContainer, SearchContainersScopeList, and AttributesToLoad accept pipeline input.

### System.String

You can pipe strings to this cmdlet. LdapFilter, SmartFilter, and ServerFilter accept pipeline input.

## OUTPUTS

### System.Dynamic.ExpandoObject

Without ExportMultiValued, one object for each group. Depending on the attributes loaded and their values, useful properties include DistinguishedName, Name, DisplayName, Description, SAMAccountName, ObjectGuid, ManagedBy, AdditionalOwner, Member, Security, ExpirationPolicy, ExpirationDate, and IsExpired. Other loaded attributes appear as additional properties.

### Imanami.Groups.Management.Common.AttributeList+GroupExport

With ExportMultiValued, one object for each group, in which Member and AdditionalOwner are single text values joined by ExportSeperator.

### System.Collections.Generic.List[Imanami.GroupID.DataTransferObjects.DataContracts.Services.IdentityStoreObject]

With ShouldReturnCollection, the command returns one list of the raw search results. The items aren't the formatted group objects that the ExpandoObject and GroupExport outputs return: each item has properties such as ObjectName and ObjectType, and its attribute values are under AttributesBusinessObject. Resolved and ExportMultiValued don't apply to this output.

### System.String

The command returns the text NO Object Found when no group matches.

## NOTES

You must connect to an identity store before you run this cmdlet.

A valid group management license is required.

## RELATED LINKS

- [New-Group](/docs/directorymanager/11.2/managementshell/group/newgroup.md)
- [Set-Group](/docs/directorymanager/11.2/managementshell/group/setgroup.md)
- [Move-Group](/docs/directorymanager/11.2/managementshell/group/movegroup.md)
- [Remove-Group](/docs/directorymanager/11.2/managementshell/group/remove-group.md)
- [Get-SmartGroup](/docs/directorymanager/11.2/managementshell/smartgroup/getsmartgroup.md)
