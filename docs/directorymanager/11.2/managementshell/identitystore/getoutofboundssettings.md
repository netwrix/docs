---
document type: cmdlet
external help file: Imanami.GroupID.Management.dll-Help.xml
HelpUri: https://docs.netwrix.com/docs/directorymanager/11_2/managementshell/identitystore/getoutofboundssettings
Locale: en-US
Module Name: Imanami.GroupID.Management
ms.date: 11/27/2026
PlatyPS schema version: 2024-05-01
title: Get-OutOfBoundsSettings
description: "Gets the group membership limit and out-of-bounds alert settings of an identity store."
keywords:
  - Get-OutOfBoundsSettings
  - out-of-bounds
  - group membership limit
  - identity store
  - Management Shell
---

# Get-OutOfBoundsSettings

## SYNOPSIS

Gets the out-of-bounds settings of an identity store.

## SYNTAX

### __AllParameterSets

```
Get-OutOfBoundsSettings -IdentityStoreName <string>
```

## ALIASES

None.

## DESCRIPTION

Get-OutOfBoundsSettings returns the group membership limit of an identity store, the action to take at the limit, the orphan nested group setting, and the out-of-bounds alert settings. It also reports whether an SMTP server is configured. The cmdlet doesn't change anything.

## EXAMPLES

### Example 1: Get the out-of-bounds settings

This example gets the settings of the AdStore9 identity store and lists every property.

```powershell
Get-OutOfBoundsSettings -IdentityStoreName AdStore9 | Format-List -Property *
```

## PARAMETERS

### -IdentityStoreName

Name of the identity store. The name isn't case-sensitive.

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

### Imanami.Groups.Management.Commands.NewCommands.DTOs.OutOfBoundsConfigurations

One object with these properties: MaximumMembersPerGroup, WhenThresholdReach (PreventUpdation or NestIntoChildGroups), DeleteOrphanNestedGroups, AlertsEnabled, MembershipCountThreshold, MembershipPercentageThreshold, and SmtpConfigured.

A failure causes a terminating error.

## NOTES

You can't run this cmdlet while you're connected to an identity store of the Directory Manager (GroupID) provider type.

## RELATED LINKS

- [Set-OutOfBoundsSettings](/docs/directorymanager/11.2/managementshell/identitystore/setoutofboundssettings.md)
- [Set-SmtpServer](/docs/directorymanager/11.2/managementshell/identitystore/setsmtpserver.md)
