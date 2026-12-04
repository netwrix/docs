---
document type: cmdlet
external help file: Imanami.GroupID.Management.dll-Help.xml
HelpUri: https://docs.netwrix.com/docs/directorymanager/11_2/managementshell/mailbox/removemailbox
Locale: en-US
Module Name: Imanami.GroupID.Management
ms.date: 11/27/2026
PlatyPS schema version: 2024-05-01
title: Remove-MailBox
description: "Delete mailbox-enabled user accounts, not only their mailboxes, from the connected identity store with the Remove-MailBox cmdlet."
keywords:
  - Remove-MailBox
  - delete mailbox
  - delete user account
  - Management Shell
  - PowerShell cmdlet
sidebar_position: 30
---

# Remove-MailBox

## SYNOPSIS

Deletes mailbox-enabled user accounts from the connected identity store.

## SYNTAX

### __AllParameterSets

```
Remove-MailBox -Identity <string[]> [-IdentityStoreId <int>]
 [-SecurityToken <CustomClaimsPrincipal>] [-Credential <pscredential>]
```

## ALIASES

None.

## DESCRIPTION

Remove-MailBox deletes the whole user account from the directory, not only the mailbox. It acts only on users that have a mailbox. If an identity doesn't match a mailbox user, the cmdlet reports that it doesn't exist in the identity store and doesn't delete it.

Use a distinguished name to identify exactly one account.

## EXAMPLES

### Example 1: Delete one mailbox user

This example deletes the user account named SampleMailBox and then searches for it to confirm that it's gone. The search returns "No User Found" when the account no longer exists.

```powershell
Remove-MailBox -Identity "CN=SampleMailBox,OU=Sales,DC=example,DC=com"
Get-MailBox -Identity "CN=SampleMailBox,OU=Sales,DC=example,DC=com"
```

### Example 2: Delete two accounts with a credential

This example prompts for a user name and password, deletes two mailbox users in the identity store with ID 2 as that account, and then searches for both accounts in the same store.

```powershell
$credential = Get-Credential
Remove-MailBox -Identity "CN=John Smith,OU=Sales,DC=example,DC=com","CN=Brian Regan,OU=Sales,DC=example,DC=com" -IdentityStoreId 2 -Credential $credential
Get-MailBox -Identity "CN=John Smith,OU=Sales,DC=example,DC=com" -IdentityStoreId 2 -Credential $credential
Get-MailBox -Identity "CN=Brian Regan,OU=Sales,DC=example,DC=com" -IdentityStoreId 2 -Credential $credential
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

Specifies one or more mailbox users to delete. Use a distinguished name, GUID, SID, SAM account name, or name. User principal names aren't accepted.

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

You can pipe identities to this cmdlet.

## OUTPUTS

### System.String

The cmdlet returns a line of text for each identity. Each line names the identity and the result, for example "Removed Successfully" or "Does Not Exist In Identity Store". A partial-success line begins with "Removal of" and can include a message from the service. Other results report that a workflow was triggered, or that the removal succeeded partially or was unsuccessful.

## NOTES

You must connect to an identity store before you run this cmdlet.

A valid user management license is required.

## RELATED LINKS

- [Get-MailBox](/docs/directorymanager/11.2/managementshell/mailbox/getmailbox.md)
- [New-MailBox](/docs/directorymanager/11.2/managementshell/mailbox/newmailbox.md)
- [Set-MailBox](/docs/directorymanager/11.2/managementshell/mailbox/setmailbox.md)
