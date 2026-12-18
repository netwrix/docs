---
document type: cmdlet
external help file: Imanami.GroupID.Management.dll-Help.xml
HelpUri: https://docs.netwrix.com/docs/directorymanager/11_2/managementshell/mailbox/getmailbox
Locale: en-US
Module Name: Imanami.GroupID.Management
ms.date: 11/27/2026
PlatyPS schema version: 2024-05-01
title: Get-MailBox
description: "Find users that have a mailbox in the connected identity store by identity, mailbox database, container, or LDAP filter."
keywords:
  - Get-MailBox
  - retrieve mailbox
  - mailbox information
  - Management Shell
  - PowerShell cmdlet
sidebar_position: 10
---

# Get-MailBox

## SYNOPSIS

Gets users that have a mailbox in the connected identity store.

## SYNTAX

### __AllParameterSets

```
Get-MailBox [[-Identity] <string[]>] [-SearchContainer <string[]>] [-MailBoxStore <string>]
 [-ShouldReturnCollection] [-MaxItemsToDisplay <int>] [-SearchContainersScopeList <string[]>]
 [-LdapFilter <string>] [-ServerFilter <string>] [-Resolved] [-AttributesToLoad <string[]>]
 [-IdentityStoreId <int>] [-SecurityToken <CustomClaimsPrincipal>] [-Credential <pscredential>]
```

## ALIASES

None.

## DESCRIPTION

Get-MailBox searches the connected identity store for users that have a mailbox and returns the ones that match your criteria. It doesn't change anything. Users without a mailbox aren't returned.

You can narrow the search by identity, mailbox database, search container, or LDAP filter. If you specify no criteria, the cmdlet returns users with a mailbox, up to the MaxItemsToDisplay limit.

## EXAMPLES

### Example 1: Get one mailbox

This example gets the mailbox user named SampleMailBox.

```powershell
Get-MailBox -Identity "SampleMailBox"
```

### Example 2: List mailboxes in a mailbox database

This example returns up to 25 mailbox users whose mailbox is in the database with the specified distinguished name.

```powershell
Get-MailBox -MailBoxStore "CN=Mailbox Database 01,CN=Databases,CN=Exchange Administrative Group,CN=Administrative Groups,CN=ExampleOrg,CN=Microsoft Exchange,CN=Services,CN=Configuration,DC=example,DC=com" -MaxItemsToDisplay 25
```

### Example 3: Search one container with an LDAP filter

This example searches only the Sales container, without its subcontainers, for mailbox users with the last name Smith, and loads the name, distinguished name, title, and department attributes.

```powershell
Get-MailBox -SearchContainer "OU=Sales,DC=example,DC=com" -SearchContainersScopeList "1" -LdapFilter "(sn=Smith)" -AttributesToLoad "name","distinguishedName","title","department"
```

## PARAMETERS

### -AttributesToLoad

Specifies the directory attributes to load for each user. Your list replaces the standard set of attributes, so include every attribute that you want to read. The cmdlet also loads the email address attribute. Specify directory attribute names, not output property names, for example "title","department".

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

Specifies the mailbox user to return. Use a name, SAM account name, domain\name value, distinguished name, GUID, or SID. User principal names aren't accepted.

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

Specifies an LDAP search filter, such as (sn=Smith). Don't put spaces around the equal sign, because the spaces become part of the filter.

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

### -MailBoxStore

Returns only users whose mailbox is in this mailbox database. Specify the full distinguished name of the database, which is the value of the user's homeMDB attribute. The short database name doesn't match.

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

Specifies the maximum number of users to return. The default is 1000.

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

A switch to show resolved values for attributes that refer to other objects.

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

Specifies one or more containers to search, as distinguished names. Enclose each distinguished name in its own quotation marks and separate them with commas.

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

Specifies how deep to search each container. Enter 1 to search only the container, or 2 to also search its subcontainers. Specify one value for all containers, or one value for each container in the same order. The default is 2.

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

Returns the raw search results as one list instead of one formatted object for each user.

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

You can pipe string arrays to this cmdlet. Identity, SearchContainer, SearchContainersScopeList, and AttributesToLoad accept pipeline input.

### System.String

You can pipe strings to this cmdlet. MailBoxStore, LdapFilter, and ServerFilter accept pipeline input.

## OUTPUTS

### System.Dynamic.ExpandoObject

One object for each user. Depending on the attributes loaded and their values, useful properties include DistinguishedName, Name, DisplayName, SAMAccountName, EmailAddress, and ObjectGuid. Other loaded attributes appear as additional properties named after the attribute.

### System.Collections.Generic.List[Imanami.GroupID.DataTransferObjects.DataContracts.Services.IdentityStoreObject]

With ShouldReturnCollection, the cmdlet returns one list of the raw search results. The items aren't System.Dynamic.ExpandoObject objects; their attribute values are under AttributesBusinessObject.

### System.String

The cmdlet returns the text "No User Found" when no mailbox user matches. With ShouldReturnCollection, it also returns the empty list. If the search fails, it returns the error message as text.

## NOTES

You must connect to an identity store before you run this cmdlet.

A valid user management license is required.

## RELATED LINKS

- [New-MailBox](/docs/directorymanager/11.2/managementshell/mailbox/newmailbox.md)
- [Set-MailBox](/docs/directorymanager/11.2/managementshell/mailbox/setmailbox.md)
- [Remove-MailBox](/docs/directorymanager/11.2/managementshell/mailbox/removemailbox.md)
