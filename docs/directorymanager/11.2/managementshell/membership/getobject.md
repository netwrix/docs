---
document type: cmdlet
external help file: Imanami.GroupID.Management.dll-Help.xml
HelpUri: https://docs.netwrix.com/docs/directorymanager/11_2/managementshell/membership/getobject
Locale: en-US
Module Name: Imanami.GroupID.Management
ms.date: 11/27/2026
PlatyPS schema version: 2024-05-01
title: Get-Object
description: "Searches the identity store for directory objects by identity, container, object class, or LDAP filter."
keywords:
  - Get-Object
  - search directory objects
  - LDAP filter
  - SearchContainer
  - Directory Manager PowerShell
sidebar_position: 30
---

# Get-Object

## SYNOPSIS

Retrieves directory objects that match your criteria.

## SYNTAX

### __AllParameterSets

```
Get-Object [[-Identity] <string[]>] [-ShouldReturnCollection] [-ExportMultiValued]
 [-ExportSeperator <string>] [-MaxItemsToDisplay <int>] [-ObjectType <string[]>]
 [-SearchContainer <string[]>] [-SearchContainersScopeList <string[]>] [-LdapFilter <string>]
 [-SmartFilter <string>] [-ServerFilter <string>] [-Resolved] [-AttributesToLoad <string[]>]
 [-IdentityStoreId <int>] [-SecurityToken <CustomClaimsPrincipal>] [-Credential <pscredential>]
```

## ALIASES

None.

## DESCRIPTION

Get-Object searches the identity store and returns the objects that match your criteria, such as users, groups, and contacts. The command doesn't change any data.

You can look up an object by its identity, or search containers and narrow the results by object class or with an LDAP filter. By default, the command returns up to 1,000 objects.

## EXAMPLES

### Example 1: Search two containers for users

This example returns objects of the user object class whose display name begins with S from two containers and their sub-containers.

```powershell
Get-Object -SearchContainer "OU=Recruiting,DC=example,DC=com","OU=Outsourcing,DC=example,DC=com" -ObjectType "user" -LdapFilter "(displayName=S*)"
```

### Example 2: Find an object in one container only

This example returns the Event Management group if it is directly in the Recruiting container, without searching sub-containers.

```powershell
Get-Object -Identity "CN=Event Management,OU=Recruiting,DC=example,DC=com" -SearchContainer "OU=Recruiting,DC=example,DC=com" -SearchContainersScopeList "1"
```

### Example 3: Load more attributes and limit the results

This example returns up to 50 objects of the user object class and also loads their department and company attributes.

```powershell
Get-Object -ObjectType "user" -MaxItemsToDisplay 50 -AttributesToLoad "department","company"
```

## PARAMETERS

### -AttributesToLoad

Specifies directory attributes to load in addition to the ones that the command always loads: distinguished name, common name, GUID, SID, display name, object class, container, and the creation and change times. Specify directory attribute names, such as department.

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

Returns multivalued properties as single text values that are easier to export. ExportSeperator sets the separator.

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

Specifies the object to return. Use a distinguished name, GUID, SID, domain\name value, SAM account name, or name. With a domain\name value, the part after the backslash is matched against the SAM account name.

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

Specifies an LDAP search filter, such as (displayName=S*). Don't put spaces around the equal sign, because the spaces become part of the filter.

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

Specifies the maximum number of objects to return. The default is 1,000.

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

### -ObjectType

Specifies one or more object classes to return, such as user, group, or contact. If you specify several values, an object can match any of them. In Active Directory, computer objects also belong to the user object class, so the user value matches them too.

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

### -Resolved

For groups, shows names instead of GUIDs for values such as the manager, additional owners, and members. Load the manager, additional owner, or member attributes with AttributesToLoad.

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

Specifies one or more containers to search, as distinguished names or GUIDs. Enclose each distinguished name in its own quotation marks and separate them with commas, for example: "OU=Recruiting,DC=example,DC=com","OU=Outsourcing,DC=example,DC=com".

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

Returns all results as one list object instead of one object for each result. The list holds the raw search results, so Resolved doesn't apply.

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

Specifies a filter on group properties that Directory Manager stores, written in LDAP filter syntax. The value can't be empty.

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

You can pipe an identity to Identity.

## OUTPUTS

### System.Dynamic.ExpandoObject

One object for each result. Group results and other results have different property sets. By default, the command loads the distinguished name, common name, GUID, SID, display name, object class, container, and creation and change times. Other properties, such as the SAM account name and description, have values only when you load their attributes with AttributesToLoad. A property is empty when the command has no value for it. Other loaded attributes appear as additional properties.

### System.Collections.Generic.List[Imanami.GroupID.DataTransferObjects.DataContracts.Services.IdentityStoreObject]

With ShouldReturnCollection, one list of the raw search results. Each item has properties such as ObjectType, and its attribute values are under AttributesBusinessObject.

### System.String

The command returns the text "NO Object Found" when nothing matches, and returns error messages as text.

## NOTES

You must connect to an identity store before you run this cmdlet.

A valid user management or group management license is required.

## RELATED LINKS

- [Set-Object](/docs/directorymanager/11.2/managementshell/membership/setobject.md)
- [Get-GroupMember](/docs/directorymanager/11.2/managementshell/membership/getgroupmember.md)
- [Get-Group](/docs/directorymanager/11.2/managementshell/group/getgroup.md)
- [Get-User](/docs/directorymanager/11.2/managementshell/user/getuser.md)
- [Get-Contact](/docs/directorymanager/11.2/managementshell/contact/getcontact.md)
