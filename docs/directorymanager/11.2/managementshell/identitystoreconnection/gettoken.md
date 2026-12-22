---
document type: cmdlet
external help file: Imanami.GroupID.Management.dll-Help.xml
HelpUri: https://docs.netwrix.com/docs/directorymanager/11_2/managementshell/identitystoreconnection/gettoken
Locale: en-US
Module Name: Imanami.GroupID.Management
ms.date: 11/27/2026
PlatyPS schema version: 2024-05-01
title: Get-Token
description: "Sign in and get the bearer token for a Directory Manager session as a text string with the Get-Token cmdlet."
keywords:
  - Get-Token
  - security token
  - bearer token
  - Management Shell
  - PowerShell cmdlet
sidebar_position: 20
---

# Get-Token

## SYNOPSIS

Gets a bearer token from Directory Manager and returns it as a string.

## SYNTAX

### __AllParameterSets

```
Get-Token [-AuthenticationMode <string>] [-IdentityStoreId <int>]
 [-SecurityToken <CustomClaimsPrincipal>] [-Credential <pscredential>]
```

## ALIASES

None.

## DESCRIPTION

Get-Token signs you in with the method that AuthenticationMode specifies and returns the bearer token for that sign-in. With Integrated mode, it returns the token of the current session. With Credential mode, it signs in to the identity store that you specify with the account that you supply. By default, it opens an interactive sign-in window.

The output is a text string. It isn't a CustomClaimsPrincipal object, which is the type that the SecurityToken parameter accepts.

## EXAMPLES

### Example 1: Get the token of the current session

This example stores the token of the current session in a variable.

```powershell
$token = Get-Token -AuthenticationMode "Integrated"
```

### Example 2: Get a token with a credential

This example prompts for a user name and password, signs in to the identity store with ID 2 in Credential mode, and stores the token in a variable.

```powershell
$credential = Get-Credential
$token = Get-Token -AuthenticationMode "Credential" -IdentityStoreId 2 -Credential $credential
```

## PARAMETERS

### -AuthenticationMode

Specifies how the cmdlet signs you in. Enter a name or its number:

- Integrated or 1: Uses the current session.
- Credential or 2: Signs in with IdentityStoreId and Credential. Both are required in this mode.
- Web or 3: Opens an interactive sign-in window.

If you omit this parameter, the cmdlet uses Web. The value 0 and names other than these are rejected.

```yaml
Type: System.String
DefaultValue: 'Web'
SupportsWildcards: false
Aliases:
- mode
ParameterSets:
- Name: (All)
  Position: Named
  IsRequired: false
  ValueFromPipeline: false
  ValueFromPipelineByPropertyName: false
  ValueFromRemainingArguments: false
DontShow: false
AcceptedValues:
- 'Integrated'
- 'Credential'
- 'Web'
- '1'
- '2'
- '3'
HelpMessage: ''
```

### -Credential

Specifies the user account to sign in with. Required when AuthenticationMode is Credential. When you supply it together with IdentityStoreId, the command also runs as this account. To create the value, use Get-Credential.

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

### -IdentityStoreId

Specifies the ID of the identity store to sign in to. Required when AuthenticationMode is Credential. Use it together with Credential. To find the ID, use the Id property that Get-IdentityStore returns in a connected session, or the ID line that Connect-IdentityStore returns.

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

### None

You can't pipe objects to this cmdlet.

## OUTPUTS

### System.String

The bearer token. If the sign-in doesn't succeed or a required value is missing, the cmdlet returns a text message instead.

## NOTES

Integrated mode uses the sign-in of the current session, so the session must already be signed in.

## RELATED LINKS

- [Connect-IdentityStore](/docs/directorymanager/11.2/managementshell/identitystoreconnection/connectidentitystore.md)
- [Get-ConnectedUser](/docs/directorymanager/11.2/managementshell/general/getconnecteduser.md)
- [Get-IdentityStore](/docs/directorymanager/11.2/managementshell/identitystore/getidentitystore.md)
