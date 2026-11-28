---
document type: cmdlet
external help file: Imanami.GroupID.Management.dll-Help.xml
HelpUri: https://docs.netwrix.com/docs/directorymanager/11_2/managementshell/identitystore/getsmsconfiguration
Locale: en-US
Module Name: Imanami.GroupID.Management
ms.date: 11/27/2026
PlatyPS schema version: 2024-05-01
title: Get-SmsConfiguration
description: "Gets the SMS gateway and message text configured for an identity store."
keywords:
  - Get-SmsConfiguration
  - SMS gateway
  - SMS text
  - identity store
  - Directory Manager PowerShell
---

# Get-SmsConfiguration

## SYNOPSIS

Gets the SMS configuration of an identity store.

## SYNTAX

### __AllParameterSets

```
Get-SmsConfiguration -IdentityStoreName <string>
```

## ALIASES

None.

## DESCRIPTION

Get-SmsConfiguration shows the SMS configuration of an identity store. The result combines the details of the SMS gateway that the identity store uses with the SMS message text of the identity store. If the identity store has no SMS configuration, the command returns nothing. This command doesn't change anything.

## EXAMPLES

### Example 1: Show the SMS configuration of an identity store

This example shows all properties of the SMS configuration of the AdStore9 identity store.

```powershell
Get-SmsConfiguration -IdentityStoreName AdStore9 | Format-List
```

## PARAMETERS

### -IdentityStoreName

Specifies the name of the identity store. The name isn't case-sensitive.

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

### None

You can't pipe objects to this cmdlet.

## OUTPUTS

### Imanami.Groups.Management.Commands.NewCommands.DTOs.SmsConfiguration

Returns one object with these properties: Name, Description, URL, and UserName of the SMS gateway, and Text, which is the SMS message text of the identity store. Returns nothing if the identity store has no SMS configuration.

## NOTES

To change the configuration, use Set-SmsConfiguration. To list the available gateways, use Get-SmsGateways.

## RELATED LINKS

- [Set-SmsConfiguration](/docs/directorymanager/11.2/managementshell/identitystore/setsmsconfiguration.md)
- [Get-SmsGateways](/docs/directorymanager/11.2/managementshell/identitystore/getsmsgateways.md)
- [Set-IdentityStore](/docs/directorymanager/11.2/managementshell/identitystore/setidentitystore.md)
