---
document type: cmdlet
external help file: Imanami.GroupID.Management.dll-Help.xml
HelpUri: https://docs.netwrix.com/docs/directorymanager/11_2/managementshell/selfserviceportal/getselfserviceportal
Locale: en-US
Module Name: Imanami.GroupID.Management
ms.date: 11/27/2026
PlatyPS schema version: 2024-05-01
title: Get-SelfServicePortal
description: "Gets the Self-Service portals and their settings."
keywords:
  - Get-SelfServicePortal
  - Self-Service portal
  - Management Shell
  - PowerShell cmdlet
unlisted: true
---

# Get-SelfServicePortal

## SYNOPSIS

Gets Self-Service portals.

## SYNTAX

### __AllParameterSets

```
Get-SelfServicePortal [-Name <string>] [-PreviousVersion]
```

## ALIASES

None.

## DESCRIPTION

Get-SelfServicePortal returns information about Self-Service portals. The command doesn't change any settings.

Without parameters, the command returns all portals. With Name, it returns the portal that has that name. With PreviousVersion, it returns only the portals whose version differs from the installed Directory Manager version. If you specify both parameters, the command uses Name and ignores PreviousVersion.

## EXAMPLES

No example is provided for this cmdlet.

## PARAMETERS

### -Name

The name of the portal to get. The command matches the whole name and ignores case. If you omit it, the command doesn't filter by name. Wildcard characters are not supported.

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

### -PreviousVersion

Returns only the portals whose version differs from the installed Directory Manager version. The command ignores this switch when you specify Name.

```yaml
Type: System.Management.Automation.SwitchParameter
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

### Imanami.Groups.Management.Commands.NewCommands.DTOs.SelfServicePortal.SelfServicePortal

One object for each portal that the command returns. Its properties are Name, URLs, PhysicalPath, SiteIIS, PortalURL, IdentityStores, Locality, Functionality, SupportEmail, SupportURL, ImanamiHelp, FileLoggingLevel, WindowsLoggingLevel, and UpdateToDate. IdentityStores contains identity store names. UpdateToDate is True when the portal version matches the installed Directory Manager version. URLs contains one entry for each page of the portal's functionality mode. PortalURL is the base IIS URL of the portal, without the portal name, which you set with the UrlIIS parameter of Set-SelfServicePortal. SiteIIS is the IIS site, which you set with SiteNameIIS, and ImanamiHelp is the setting that EnableImanamiHelp changes.

### System.String

A message when no portal exists, when no portal has the specified name, or when PreviousVersion finds no matching portal. If an error occurs while the command processes the request, it writes the error message as a string.

## NOTES

The command works with the portal engine, IIS, and portal files on the computer where you run it.

You can't run this cmdlet while you're connected to an identity store of the Directory Manager (GroupID) provider type.

## RELATED LINKS

- [Get-SspInfo](/docs/directorymanager/11.2/managementshell/selfserviceportal/getsspinfo.md)
- [Set-SelfServicePortal](/docs/directorymanager/11.2/managementshell/selfserviceportal/setselfserviceportal.md)
- [Invoke-SelfServicePortal](/docs/directorymanager/11.2/managementshell/selfserviceportal/invokeselfserviceportal.md)
- [Remove-SelfServicePortal](/docs/directorymanager/11.2/managementshell/selfserviceportal/removeselfserviceportal.md)
