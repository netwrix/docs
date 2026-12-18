---
document type: cmdlet
external help file: Imanami.GroupID.Management.dll-Help.xml
HelpUri: https://docs.netwrix.com/docs/directorymanager/11_2/managementshell/smartgroup/getsmartgroup
Locale: en-US
Module Name: Imanami.GroupID.Management
ms.date: 11/27/2026
PlatyPS schema version: 2024-05-01
title: Get-SmartGroup
description: "Gets Smart Groups, Dynasties, and Password Expiry groups that match your search criteria."
keywords:
  - Get-SmartGroup
  - retrieve Smart Groups
  - list Dynasties
  - Password Expiry group
  - Management Shell
sidebar_position: 20
---

# Get-SmartGroup

## SYNOPSIS

Gets Smart Groups, Dynasties, and Password Expiry groups.

## SYNTAX

### __AllParameterSets

```
Get-SmartGroup [[-Identity] <string[]>] [-SmartGroupType <string>] [-TopLevelOnly <bool>]
 [-GroupIDVersion <string>] [-SearchContainer <string[]>] [-ShouldReturnCollection]
 [-ExportMultiValued] [-ExportSeperator <string>] [-MaxItemsToDisplay <int>]
 [-SearchContainersScopeList <string[]>] [-LdapFilter <string>] [-SmartFilter <string>] [-Resolved]
 [-AttributesToLoad <string[]>] [-IdentityStoreId <int>] [-SecurityToken <CustomClaimsPrincipal>]
 [-Credential <pscredential>]
```

## ALIASES

None.

## DESCRIPTION

Get-SmartGroup searches the identity store for managed groups and returns their attributes. By default, it returns Smart Groups, Dynasties of all levels, and Password Expiry groups. Use SmartGroupType to return one kind. The command doesn't change anything.

The command leaves out expired groups unless your SmartFilter refers to IsExpired. It returns up to 1000 groups unless you change MaxItemsToDisplay.

## EXAMPLES

### Example 1: Get Smart Groups in a container

This example gets only Smart Groups from the Recruiting container and its subcontainers.

```powershell
Get-SmartGroup -SmartGroupType SmartGroup -SearchContainer "OU=Recruiting,DC=example,DC=com"
```

### Example 2: Get top-level Dynasties

This example gets only the top-level Dynasties in the Sales container.

```powershell
Get-SmartGroup -SmartGroupType SmartDynasty -TopLevelOnly $true -SearchContainer "OU=Sales,DC=example,DC=com"
```

### Example 3: Search several containers in another identity store

This example signs in to identity store 2 and gets managed groups whose display names start with S. It searches the first container with its subcontainers and the second container without them.

```powershell
$credential = Get-Credential
Get-SmartGroup -SearchContainer "OU=Recruiting,DC=example,DC=com","OU=Outsourcing,DC=example,DC=com" -SearchContainersScopeList "2","1" -LdapFilter "(displayName=S*)" -IdentityStoreId 2 -Credential $credential
```

## PARAMETERS

### -AttributesToLoad

Specifies the attributes to load instead of the default set. The command also loads the include list and the exclude list. Output properties for attributes that aren't loaded can be empty.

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

Returns each group in an exportable form, in which the member, additional owner, include, and exclude lists are single text values joined with the ExportSeperator value.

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

Specifies the text that separates joined values when you use ExportMultiValued. The default is a semicolon. The parameter name is spelled ExportSeperator.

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

### -GroupIDVersion

Specifies a GroupID version value.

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

Specifies the group. Use a distinguished name, GUID, SID, SAM account name, or name.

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

Specifies an LDAP filter that the groups must match, such as (displayName=S*).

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

Shows display names instead of raw identifiers for values such as the manager, include list and the exclude list, additional owners, and members.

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

### -SmartFilter

Specifies a filter, in LDAP filter syntax, on Directory Manager group properties. The names IsExpired, ExpirationPolicy, ExpirationDate, and GroupSecurity map to the matching Directory Manager attributes. A filter on IsExpired replaces the default exclusion of expired groups. For example, (IsExpired=true).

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

### -SmartGroupType

Limits the results to one kind of managed group. Specify SmartGroup, SmartDynasty, or PasswordExpirySmartGroup. If you omit it, the command returns all three kinds.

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
AcceptedValues:
- SmartGroup
- SmartDynasty
- PasswordExpirySmartGroup
HelpMessage: ''
```

### -TopLevelOnly

With SmartGroupType SmartDynasty, specify $true to return only top-level Dynasties. With $false, the command returns Dynasties of all levels.

```yaml
Type: System.Boolean
DefaultValue: 'False'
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

### System.String[]

You can pipe identities to Identity, by value or by property name. AttributesToLoad, SearchContainer, and SearchContainersScopeList also accept pipeline input.

### System.String

SmartGroupType, LdapFilter, and SmartFilter accept pipeline input.

## OUTPUTS

### System.Dynamic.ExpandoObject

By default, returns one object for each group, with properties such as Name, DistinguishedName, SAMAccountName, ManagedBy, Criteria, ManagedGroupType, IncludeRecipients, ExcludeRecipients, ExpirationDate, and ExpirationPolicy.

### Imanami.Groups.Management.Common.AttributeList+SmartGroupExport

With ExportMultiValued, returns one exportable object for each group, with multivalued lists joined into text.

### System.Collections.Generic.List[Imanami.GroupID.DataTransferObjects.DataContracts.Services.IdentityStoreObject]

With ShouldReturnCollection, returns the search results as one collection.

### System.String

If no group matches, returns the text NO Object Found. With ShouldReturnCollection, the empty collection follows the text. If an error occurs during the search, the command returns the error message as text.

## NOTES

You must connect to an identity store before you run this cmdlet.

A valid group management license is required.

## RELATED LINKS

- [New-SmartGroup](/docs/directorymanager/11.2/managementshell/smartgroup/newsmartgroup.md)
- [Set-SmartGroup](/docs/directorymanager/11.2/managementshell/smartgroup/setsmartgroup.md)
- [Update-Group](/docs/directorymanager/11.2/managementshell/smartgroup/updategroup.md)
- [Get-Group](/docs/directorymanager/11.2/managementshell/group/getgroup.md)
