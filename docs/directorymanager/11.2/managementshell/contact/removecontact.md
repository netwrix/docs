---
document type: cmdlet
external help file: Imanami.GroupID.Management.dll-Help.xml
HelpUri: https://docs.netwrix.com/docs/directorymanager/11_2/managementshell/contact/removecontact
Locale: en-US
Module Name: Imanami.GroupID.Management
ms.date: 11/27/2026
PlatyPS schema version: 2024-05-01
title: Remove-Contact
description: "Deletes one or more contacts from the identity store."
keywords:
  - Remove-Contact
  - delete contact
  - Directory Manager PowerShell
sidebar_position: 30
---

# Remove-Contact

## SYNOPSIS

Deletes contacts from the identity store.

## SYNTAX

### __AllParameterSets

```
Remove-Contact -Identity <string[]> [-IdentityStoreId <int>]
 [-SecurityToken <CustomClaimsPrincipal>] [-Credential <pscredential>]
```

## ALIASES

None.

## DESCRIPTION

Remove-Contact deletes contacts from the identity store.

For each value in Identity, the command searches for a matching contact and deletes it. If no contact matches, including when the identity belongs to an object that isn't a contact, the command reports that it does not exist and deletes nothing for that value.

## EXAMPLES

### Example 1: Delete a contact by distinguished name

This example deletes one contact and then searches for it again to confirm that it no longer exists.

```powershell
Remove-Contact -Identity "CN=SampleContact,OU=SalesOU,DC=example,DC=com"
Get-Contact -Identity "CN=SampleContact,OU=SalesOU,DC=example,DC=com"
```

### Example 2: Delete two contacts under another account

This example deletes two contacts while signed in to the identity store with ID 2 under another account, and then searches for them.

```powershell
$credential = Get-Credential
Remove-Contact -Identity "CN=SampleContact2,OU=SalesOU,DC=example,DC=com","CN=SampleContact3,OU=SalesOU,DC=example,DC=com" -IdentityStoreId 2 -Credential $credential
Get-Contact -SearchContainer "OU=SalesOU,DC=example,DC=com" -IdentityStoreId 2 -Credential $credential
```

## PARAMETERS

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

Specifies one or more contacts to delete. Use a name or a distinguished name. A GUID is also an accepted identity format. Use a distinguished name to identify exactly one contact.

```yaml
Type: System.String[]
DefaultValue: ''
SupportsWildcards: false
Aliases:
- DistinguishedName
ParameterSets:
- Name: (All)
  Position: Named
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

### CommonParameters

This cmdlet supports the common parameters: -Debug, -ErrorAction, -ErrorVariable,
-InformationAction, -InformationVariable, -OutBuffer, -OutVariable, -PipelineVariable,
-ProgressAction, -Verbose, -WarningAction, and -WarningVariable. For more information, see
[about_CommonParameters](https://go.microsoft.com/fwlink/?LinkID=113216).

## INPUTS

### System.String[]

You can pipe identity strings to Identity. By property name, Identity binds from an Identity or DistinguishedName property.

## OUTPUTS

### System.String

One text message for each identity. The message says that the contact was removed, that a workflow was triggered, that the removal partly succeeded or was unsuccessful, or that the contact does not exist in the identity store. Error messages are also returned as text.

## NOTES

You must connect to an identity store before you run this cmdlet.

A valid user management license is required.

## RELATED LINKS

- [Get-Contact](/docs/directorymanager/11.2/managementshell/contact/getcontact.md)
- [New-Contact](/docs/directorymanager/11.2/managementshell/contact/newcontact.md)
- [Set-Contact](/docs/directorymanager/11.2/managementshell/contact/setcontact.md)
