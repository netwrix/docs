---
document type: cmdlet
external help file: Imanami.GroupID.Management.dll-Help.xml
HelpUri: https://docs.netwrix.com/docs/directorymanager/11_2/managementshell/identitystore/setidentitystoreauthenticationtypes
Locale: en-US
Module Name: Imanami.GroupID.Management
ms.date: 11/27/2026
PlatyPS schema version: 2024-05-01
title: Set-IdentityStoreAuthenticationTypes
description: "Enables or disables enrollment and authentication types for a Directory Manager identity store."
keywords:
  - Set-IdentityStoreAuthenticationTypes
  - authentication types
  - enrollment
  - identity store
  - PowerShell cmdlet
---

# Set-IdentityStoreAuthenticationTypes

## SYNOPSIS

Sets enrollment and enables or disables an authentication type for an identity store.

## SYNTAX

### __AllParameterSets

```
Set-IdentityStoreAuthenticationTypes -IdentityStoreName <string> [-EnrollmentEnabled <bool>]
 [-AuthenticationTypeOperation <string>] [-AuthenticationType <string>]
```

## ALIASES

None.

## DESCRIPTION

Set-IdentityStoreAuthenticationTypes overwrites authentication settings of an identity store. It can turn enrollment on or off, and it can enable or disable one authentication type at a time.

To change enrollment, specify EnrollmentEnabled. To change an authentication type, specify both AuthenticationType and AuthenticationTypeOperation.

When you change an authentication type, the command also applies the new state to that type in the policy of each role in the identity store that has it.

When you disable a type, the command also stops enforcing it for those roles.

For every role that has a minimum number of authentication factors that is higher than the number of its enforced and enabled types, the command lowers the minimum to that number.

If the identity store doesn't have the authentication type that you specify, the command writes a warning and doesn't change any authentication type. To enable or disable SMS Verification, SMS must be configured for the identity store. Otherwise, the command writes a warning and skips the operation. Email Verification requires SMTP settings for the identity store.

## EXAMPLES

### Example 1: Turn on enrollment

This example turns on enrollment for the AdStore9 identity store, and then shows the enrollment and authentication type states.

```powershell
Set-IdentityStoreAuthenticationTypes -IdentityStoreName "AdStore9" -EnrollmentEnabled $true
Get-IdentityStoreAuthenticationTypes -IdentityStoreName "AdStore9"
```

### Example 2: Enable an authentication type

This example enables the Email Verification authentication type for the AdStore9 identity store, and then shows the states.

```powershell
Set-IdentityStoreAuthenticationTypes -IdentityStoreName "AdStore9" -AuthenticationType "Email Verification" -AuthenticationTypeOperation enable
Get-IdentityStoreAuthenticationTypes -IdentityStoreName "AdStore9"
```

### Example 3: Disable an authentication type

This example disables SMS Verification for the AdStore9 identity store, and then shows its authentication types.

```powershell
Set-IdentityStoreAuthenticationTypes -IdentityStoreName "AdStore9" -AuthenticationType "SMS Verification" -AuthenticationTypeOperation disbale
Get-IdentityStoreAuthenticationTypes -IdentityStoreName "AdStore9"
```

## PARAMETERS

### -AuthenticationType

Specifies the name of one authentication type of the identity store, such as SMS Verification or Email Verification. The name is not case-sensitive. To list the types, use Get-IdentityStoreAuthenticationTypes.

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

### -AuthenticationTypeOperation

Specifies what to do with the authentication type. Specify enable to enable the type, or disbale to disable it. Required when you specify AuthenticationType. Spell the value as it appears in the accepted values.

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
AcceptedValues:
- enable
- disbale
HelpMessage: ''
```

### -EnrollmentEnabled

Specifies whether enrollment is on for the identity store. Specify $true or $false. If you omit it, the command doesn't change the enrollment setting.

```yaml
Type: System.Nullable`1[System.Boolean]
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

### -IdentityStoreName

Specifies the name of the identity store.

```yaml
Type: System.String
DefaultValue: ''
SupportsWildcards: false
Aliases: []
ParameterSets:
- Name: (All)
  Position: Named
  IsRequired: true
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

### System.String

You can pipe an authentication type name to AuthenticationType, by value or by property name.

## OUTPUTS

### None

The command doesn't return an object. It reports skipped operations as warnings, and it reports an enrollment change as a verbose message.

## NOTES

You can't run this cmdlet while you're connected to an identity store of the Directory Manager (GroupID) provider type.

## RELATED LINKS

- [Get-IdentityStoreAuthenticationTypes](/docs/directorymanager/11.2/managementshell/identitystore/getidentitystoreauthenticationtypes.md)
- [Get-IdentityStoreRoles](/docs/directorymanager/11.2/managementshell/identitystore/getidentitystoreroles.md)
- [Set-IdentityStore](/docs/directorymanager/11.2/managementshell/identitystore/setidentitystore.md)
