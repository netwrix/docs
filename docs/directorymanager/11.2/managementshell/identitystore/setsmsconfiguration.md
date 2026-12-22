---
document type: cmdlet
external help file: Imanami.GroupID.Management.dll-Help.xml
HelpUri: https://docs.netwrix.com/docs/directorymanager/11_2/managementshell/identitystore/setsmsconfiguration
Locale: en-US
Module Name: Imanami.GroupID.Management
ms.date: 11/27/2026
PlatyPS schema version: 2024-05-01
title: Set-SmsConfiguration
description: "Sets or removes the SMS gateway of an identity store and sets the SMS message text."
keywords:
  - Set-SmsConfiguration
  - SMS gateway
  - SMS text
  - identity store
  - Directory Manager PowerShell
---

# Set-SmsConfiguration

## SYNOPSIS

Sets the SMS gateway and SMS message text of an identity store.

## SYNTAX

### __AllParameterSets

```
Set-SmsConfiguration -IdentityStoreName <string> [-SmsGatewayName <string>] [-SmsText <string>]
```

## ALIASES

None.

## DESCRIPTION

Set-SmsConfiguration overwrites or removes parts of the SMS configuration of an identity store.

- To set the gateway, specify the name of an existing gateway in SmsGatewayName. If the identity store has no SMS configuration yet, you must also specify SmsText. This command selects an existing SMS gateway. It doesn't create one.
- To remove the gateway and keep the message text, specify an empty string in SmsGatewayName.
- To change the message text, specify SmsText. The text can have up to 160 characters and must contain the [CODE] placeholder.

The command returns an error if the gateway name doesn't exist or the text doesn't meet these rules.

## EXAMPLES

### Example 1: Set the gateway and message text

This example sets the ExampleGateway SMS gateway and the message text for the AdStore9 identity store, and then reads back the configuration. Replace ExampleGateway with a name that Get-SmsGateways returns.

```powershell
Set-SmsConfiguration -IdentityStoreName AdStore9 -SmsGatewayName 'ExampleGateway' -SmsText 'Your verification code is [CODE].'
Get-SmsConfiguration -IdentityStoreName AdStore9 | Format-List -Property Name, Text
```

### Example 2: Change only the message text

This example changes the SMS message text of an identity store that already has an SMS configuration, and then reads it back.

```powershell
Set-SmsConfiguration -IdentityStoreName AdStore9 -SmsText 'Use code [CODE] to verify your identity.'
Get-SmsConfiguration -IdentityStoreName AdStore9 | Format-List -Property Name, Text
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

### -SmsGatewayName

Specifies the name of an existing SMS gateway. The name isn't case-sensitive. To list gateway names, use Get-SmsGateways. Specify an empty string to remove the gateway from the identity store and keep the message text.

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

### -SmsText

Specifies the SMS message text. It can have up to 160 characters and must contain [CODE] in uppercase. Required when you set a gateway for an identity store that has no SMS configuration. A value that contains only spaces doesn't change the text.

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

### CommonParameters

This cmdlet supports the common parameters: -Debug, -ErrorAction, -ErrorVariable,
-InformationAction, -InformationVariable, -OutBuffer, -OutVariable, -PipelineVariable,
-ProgressAction, -Verbose, -WarningAction, and -WarningVariable. For more information, see
[about_CommonParameters](https://go.microsoft.com/fwlink/?LinkID=113216).

## INPUTS

### None

You can't pipe objects to this cmdlet.

## OUTPUTS

### None

This cmdlet doesn't return output.

## NOTES

To check the result, use Get-SmsConfiguration.

## RELATED LINKS

- [Get-SmsConfiguration](/docs/directorymanager/11.2/managementshell/identitystore/getsmsconfiguration.md)
- [Get-SmsGateways](/docs/directorymanager/11.2/managementshell/identitystore/getsmsgateways.md)
- [Set-IdentityStore](/docs/directorymanager/11.2/managementshell/identitystore/setidentitystore.md)
