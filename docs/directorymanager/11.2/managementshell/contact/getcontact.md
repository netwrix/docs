---
document type: cmdlet
external help file: Imanami.GroupID.Management.dll-Help.xml
HelpUri: https://docs.netwrix.com/docs/directorymanager/11_2/managementshell/contact/getcontact
Locale: en-US
Module Name: Imanami.GroupID.Management
ms.date: 11/27/2026
PlatyPS schema version: 2024-05-01
title: Get-Contact
description: "Retrieves contacts from an identity store by identity, search container, or LDAP filter."
keywords:
  - Get-Contact
  - retrieve contact
  - search contacts
  - Directory Manager PowerShell
sidebar_position: 10
---

# Get-Contact

## SYNOPSIS

Retrieves contacts from the identity store.

## SYNTAX

### __AllParameterSets

```
Get-Contact [[-Identity] <string[]>] [-SearchContainer <string[]>] [-ShouldReturnCollection]
 [-MaxItemsToDisplay <int>] [-SearchContainersScopeList <string[]>] [-LdapFilter <string>]
 [-ServerFilter <string>] [-Resolved] [-AttributesToLoad <string[]>] [-IdentityStoreId <int>]
 [-SecurityToken <CustomClaimsPrincipal>] [-Credential <pscredential>]
```

## ALIASES

None.

## DESCRIPTION

Get-Contact searches the identity store and returns contact objects. It doesn't change anything.

You can find a contact by its identity, limit the search to one or more containers, or filter contacts with an LDAP filter. The command returns only objects of the contact object class. By default, it returns up to 1000 contacts.

## EXAMPLES

### Example 1: Get one contact and choose its attributes

This example returns the distinguished name, city, and title of one contact. AttributesToLoad replaces the default list of attributes.

```powershell
Get-Contact -Identity "CN=SampleContact,OU=SalesOU,DC=example,DC=com" -AttributesToLoad distinguishedName,l,title
```

### Example 2: Search a container only

This example returns the contacts in the SalesOU container and, because the scope is 1, skips its sub-containers.

```powershell
Get-Contact -SearchContainer "OU=SalesOU,DC=example,DC=com" -SearchContainersScopeList "1"
```

### Example 3: Filter contacts and return one collection

This example returns, as a single collection, up to 50 contacts whose display name begins with Sample.

```powershell
Get-Contact -LdapFilter "(displayName=Sample*)" -MaxItemsToDisplay 50 -ShouldReturnCollection
```

## PARAMETERS

### -AttributesToLoad

Specifies the directory attributes to load for each contact. The list replaces the default list, so include every attribute that you want to see.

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

Specifies the contact to retrieve. Use a name or a distinguished name. A GUID is also an accepted identity format. Specify one contact.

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

Specifies an LDAP filter that the returned contacts must match, such as (displayName=Sample*).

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

Specifies the maximum number of contacts to return.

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

Requests names instead of identifiers for values that refer to other objects.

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

Specifies the distinguished names of one or more containers to search.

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

Specifies the search scope of each container in SearchContainer, in the same order. Use 1 to search only the container, or 2 to include its sub-containers. The default is 2. One value applies to all containers; otherwise, supply a value for each container.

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

Specifies a server filter value.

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

Returns the search results as one collection of raw search result objects instead of one formatted object for each contact.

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

By property name, you can pipe values to Identity (or distinguishedName), SearchContainer, SearchContainersScopeList, and AttributesToLoad. You can also pipe identity strings to Identity.

### System.String

By property name, you can pipe values to LdapFilter and ServerFilter.

## OUTPUTS

### System.Dynamic.ExpandoObject

Without ShouldReturnCollection, one object for each contact. Depending on the attributes loaded, properties include DistinguishedName, Name, DisplayName, Description, ObjectGuid, and EmailAddress. Other loaded attributes appear as additional properties.

### System.Collections.Generic.List[Imanami.GroupID.DataTransferObjects.DataContracts.Services.IdentityStoreObject]

With ShouldReturnCollection, one list of the raw search results. Attribute values are under the AttributesBusinessObject property of each item.

### System.String

The text "No User Found" when no contact matches. With ShouldReturnCollection, an empty list follows the text. Error messages are also returned as text.

## NOTES

You must connect to an identity store before you run this cmdlet.

A valid user management license is required.

## RELATED LINKS

- [New-Contact](/docs/directorymanager/11.2/managementshell/contact/newcontact.md)
- [Set-Contact](/docs/directorymanager/11.2/managementshell/contact/setcontact.md)
- [Remove-Contact](/docs/directorymanager/11.2/managementshell/contact/removecontact.md)
