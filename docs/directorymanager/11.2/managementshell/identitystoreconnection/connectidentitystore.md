---
document type: cmdlet
external help file: Imanami.GroupID.Management.dll-Help.xml
HelpUri: https://docs.netwrix.com/docs/directorymanager/11_2/managementshell/identitystoreconnection/connectidentitystore
Locale: en-US
Module Name: Imanami.GroupID.Management
ms.date: 11/27/2026
PlatyPS schema version: 2024-05-01
title: Connect-IdentityStore
description: "Connect the Management Shell to a Directory Manager identity store with interactive, credential, or current-session sign-in."
keywords:
  - Connect-IdentityStore
  - connect to identity store
  - authentication mode
  - Management Shell
  - PowerShell cmdlet
sidebar_position: 10
---

# Connect-IdentityStore

## SYNOPSIS

Connects the Management Shell session to a Directory Manager identity store.

## SYNTAX

### __AllParameterSets

```
Connect-IdentityStore [-AuthenticationMode <string>] [-IdentityStoreId <int>]
 [-SecurityToken <CustomClaimsPrincipal>] [-Credential <pscredential>]
```

## ALIASES

None.

## DESCRIPTION

Connect-IdentityStore signs you in and connects the Management Shell session to an identity store. The AuthenticationMode parameter sets how you sign in. By default, the cmdlet opens an interactive sign-in window.

When the Management Shell starts, it connects to an identity store of the connected domain if one is available. If it can't, use this cmdlet to connect to the identity store that you need. After you connect, you can work in the directory according to your role and permissions.

## EXAMPLES

### Example 1: Connect with interactive sign-in

This example opens the sign-in window and, after you sign in, shows information about the identity store that you connected to.

```powershell
Connect-IdentityStore
Get-ConnectedStoreInformation | Format-List -Property *
```

### Example 2: Connect with a credential

This example prompts for a user name and password, connects to the identity store with ID 2 in Credential mode, and shows information about the connected store.

```powershell
$credential = Get-Credential
Connect-IdentityStore -AuthenticationMode "Credential" -IdentityStoreId 2 -Credential $credential
Get-ConnectedStoreInformation | Format-List -Property *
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

Specifies the user account to sign in with. Required when AuthenticationMode is Credential, and used only in that mode. To create the value, use Get-Credential.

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

Specifies the ID of the identity store to connect to. Required when AuthenticationMode is Credential, and used only in that mode. To find the ID, use the Id property that Get-IdentityStore returns in a connected session, or the ID line that Connect-IdentityStore returns.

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

Accepts a security token as a CustomClaimsPrincipal object. To choose how you sign in to the identity store, use AuthenticationMode.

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

After it connects, the cmdlet returns five lines of text, labeled ID, Name, Connection, Type, and User. They show the identity store's ID, name, connection, and type, and your display name. If it can't connect, it returns a text message instead.

## NOTES

You don't need an existing connection to an identity store to use Credential or Web mode. Integrated mode uses the sign-in of the current session.

## RELATED LINKS

- [Get-Token](/docs/directorymanager/11.2/managementshell/identitystoreconnection/gettoken.md)
- [Get-ConnectedStoreInformation](/docs/directorymanager/11.2/managementshell/general/getconnectedstoreinformation.md)
- [Get-ConnectedUser](/docs/directorymanager/11.2/managementshell/general/getconnecteduser.md)
- [Get-IdentityStore](/docs/directorymanager/11.2/managementshell/identitystore/getidentitystore.md)
