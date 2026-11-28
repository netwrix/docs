---
document type: cmdlet
external help file: Imanami.GroupID.Management.dll-Help.xml
HelpUri: https://docs.netwrix.com/docs/directorymanager/11_2/managementshell/membership/getgroupmember
Locale: en-US
Module Name: Imanami.GroupID.Management
ms.date: 11/27/2026
PlatyPS schema version: 2024-05-01
title: Get-GroupMember
description: "Retrieves the members of a group from the identity store, optionally narrowed with an LDAP filter."
keywords:
  - Get-GroupMember
  - group members
  - group membership
  - LDAP filter
  - Directory Manager PowerShell
sidebar_position: 20
---

# Get-GroupMember

## SYNOPSIS

Retrieves the members of a group.

## SYNTAX

### __AllParameterSets

```
Get-GroupMember [-Identity] <string> [-ShouldReturnCollection] [-ExportMultiValued]
 [-ExportSeperator <string>] [-MaxItemsToDisplay <int>] [-ObjectType <string[]>]
 [-SearchContainer <string[]>] [-SearchContainersScopeList <string[]>] [-LdapFilter <string>]
 [-SmartFilter <string>] [-ServerFilter <string>] [-Resolved] [-AttributesToLoad <string[]>]
 [-IdentityStoreId <int>] [-SecurityToken <CustomClaimsPrincipal>] [-Credential <pscredential>]
```

## ALIASES

None.

## DESCRIPTION

Get-GroupMember reads the membership of the group that you specify with Identity and returns one object for each member. The command doesn't change any data.

Use LdapFilter to return only the members that match an LDAP search filter.

## EXAMPLES

### Example 1: Get all members of a group

This example returns the members of the Event Management group.

```powershell
Get-GroupMember -Identity "CN=Event Management,OU=Recruiting,DC=example,DC=com"
```

### Example 2: Filter members with an LDAP filter

This example returns the members of the Enrollment group whose display name begins with S.

```powershell
Get-GroupMember -Identity "CN=Enrollment,OU=Recruiting,DC=example,DC=com" -LdapFilter "(displayName=S*)"
```

### Example 3: Run the command as another account

This example returns the members of the Event Management group under another account in the identity store with ID 2.

```powershell
$credential = Get-Credential
Get-GroupMember -Identity "CN=Event Management,OU=Recruiting,DC=example,DC=com" -IdentityStoreId 2 -Credential $credential
```

## PARAMETERS

### -AttributesToLoad

Specifies the directory attributes to load for each member. Specify directory attribute names.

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

Specifies the group whose members you want. Use a distinguished name, GUID, SID, SAM account name, or name.

```yaml
Type: System.String
DefaultValue: ''
SupportsWildcards: false
Aliases:
- DistinguishedName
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

Specifies an LDAP search filter that the members must match, such as (displayName=S*). Don't put spaces around the equal sign, because the spaces become part of the filter.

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

Specifies the maximum number of items to return.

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

Specifies one or more object classes, such as user, group, or contact, to limit the members that the command returns.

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

Shows names instead of GUIDs for values that refer to other objects.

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

Specifies one or more containers, as distinguished names or GUIDs, to search.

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

Requests the results as a collection.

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

### System.String

You can pipe a group identity string to Identity.

## OUTPUTS

### System.Dynamic.ExpandoObject

One object for each member, with a standard set of properties such as DistinguishedName, Name, DisplayName, SAMAccountName, ObjectClass, and ObjectGuid. A property is empty when the command has no value for it. Other loaded attributes appear as additional properties.

### System.String

The command returns the text "No members found" when it finds no members or no matching group. It also returns messages as text if an error occurs.

## NOTES

You must connect to an identity store before you run this cmdlet.

A valid group management license is required.

## RELATED LINKS

- [Add-GroupMember](/docs/directorymanager/11.2/managementshell/membership/addgroupmember.md)
- [Remove-GroupMember](/docs/directorymanager/11.2/managementshell/membership/removegroupmember.md)
- [Get-Object](/docs/directorymanager/11.2/managementshell/membership/getobject.md)
- [Get-Group](/docs/directorymanager/11.2/managementshell/group/getgroup.md)
