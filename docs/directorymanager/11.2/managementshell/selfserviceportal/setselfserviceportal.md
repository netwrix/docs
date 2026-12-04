---
document type: cmdlet
external help file: Imanami.GroupID.Management.dll-Help.xml
HelpUri: https://docs.netwrix.com/docs/directorymanager/11_2/managementshell/selfserviceportal/setselfserviceportal
Locale: en-US
Module Name: Imanami.GroupID.Management
ms.date: 11/27/2026
PlatyPS schema version: 2024-05-01
title: Set-SelfServicePortal
description: "Changes the settings of a Self-Service portal."
keywords:
  - Set-SelfServicePortal
  - Self-Service portal
  - Management Shell
  - PowerShell cmdlet
unlisted: true
---

# Set-SelfServicePortal

## SYNOPSIS

Changes the settings of a Self-Service portal.

## SYNTAX

### __AllParameterSets

```
Set-SelfServicePortal -PortalName <string> [-NewName <string>] [-SiteNameIIS <string>]
 [-UrlIIS <string>] [-Functionality <Functionality>] [-WindowsLoggingLevel <WindowsLoggingLevel>]
 [-FileLoggingLevel <FileLoggingLevel>] [-Locality <string>] [-SupportURL <string>]
 [-SupportEmail <string>] [-EnableImanamiHelp <bool>] [-IdentityStoreNames <string[]>]
 [-IdentityStoreOperation <string>]
```

## ALIASES

None.

## DESCRIPTION

Set-SelfServicePortal overwrites the settings that you specify for a Self-Service portal, and can delete the portal's old IIS virtual directory and the design files of identity stores that you remove. Settings whose parameters you omit keep their values, with one exception: if you specify SiteNameIIS without UrlIIS, the IIS URL of the portal changes to the default URL of that site.

You can rename the portal, move it to another IIS site, change its IIS URL, change its functionality mode, logging levels, locality, support details, and help setting, and add or remove identity stores. When you move the portal to another IIS site, the command deletes the virtual directory from the old site. A change to the name, IIS site, or URL also updates the client that Directory Manager keeps for the portal.

To add or remove identity stores, specify both IdentityStoreNames and IdentityStoreOperation. When you remove an identity store, the command deletes the design file of that store from the portal. At least one identity store must remain linked to the portal.

## EXAMPLES

No example is provided for this cmdlet.

## PARAMETERS

### -EnableImanamiHelp

Specifies whether the portal's ImanamiHelp setting is on ($true) or off ($false). Get-SelfServicePortal shows the current value in the ImanamiHelp property.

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

### -FileLoggingLevel

The file logging level of the portal. Accepted values are All, Debug, Info, Warn, Error, Fatal, and Off.

```yaml
Type: System.Nullable`1[log4net.FileLoggingLevel]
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
- All
- Debug
- Info
- Warn
- Error
- Fatal
- Off
HelpMessage: ''
```

### -Functionality

The functionality mode of the portal. The parameter accepts General, GroupManagement, IdentityManagement, EntitlementManagement, and Others. General is full functionality, GroupManagement is group management only, IdentityManagement is identity management only, EntitlementManagement is entitlement management only, and Others is other links only.

```yaml
Type: System.Nullable`1[Imanami.SelfService.Functionality]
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
- General
- GroupManagement
- IdentityManagement
- EntitlementManagement
- Others
HelpMessage: ''
```

### -IdentityStoreNames

The names of the identity stores to add or remove. Each name must belong to an identity store that supports Self-Service portals. You must also specify IdentityStoreOperation.

```yaml
Type: System.String[]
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

### -IdentityStoreOperation

The action to take with the stores in IdentityStoreNames. Accepted values are add and remove. If you specify it, you must also specify IdentityStoreNames.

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
- add
- remove
HelpMessage: ''
```

### -Locality

The locality of the portal. The value must be one of the supported localities, which Get-SspInfo lists in SupportedLocalities.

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

### -NewName

The new name of the portal. The maximum length depends on the length of the installation path on the computer where you run the command.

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

### -PortalName

The name of the portal to change. The command matches the whole name and ignores case.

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

### -SiteNameIIS

The IIS site to move the portal to. The value must be a site that has an Imanami certificate, which Get-SspInfo lists in SiteNamesIIS.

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

### -SupportEmail

The support email address of the portal. It must be a valid email address.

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

### -SupportURL

The support URL of the portal. Specify an absolute URL, such as https://support.example.com.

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

### -UrlIIS

The base IIS URL of the portal, without the portal name, such as https://portal.example.com/. Specify an absolute URL. The command adds a trailing slash if the value doesn't end with one.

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

### -WindowsLoggingLevel

The Windows event log logging level of the portal. Accepted values are FailureAudit, SuccessAudit, Info, Warn, and Error.

```yaml
Type: System.Nullable`1[log4net.WindowsLoggingLevel]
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
- FailureAudit
- SuccessAudit
- Info
- Warn
- Error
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

A message that says the Self-Service portal was updated. If an error occurs while the command looks up or updates the portal, it writes the error message as a string.

## NOTES

The command works with the portal engine, IIS, and portal files on the computer where you run it. It requires IIS 7.0 or later.

You can't run this cmdlet while you're connected to an identity store of the Directory Manager (GroupID) provider type.

## RELATED LINKS

- [Get-SelfServicePortal](/docs/directorymanager/11.2/managementshell/selfserviceportal/getselfserviceportal.md)
- [Get-SspInfo](/docs/directorymanager/11.2/managementshell/selfserviceportal/getsspinfo.md)
- [Remove-SelfServicePortal](/docs/directorymanager/11.2/managementshell/selfserviceportal/removeselfserviceportal.md)
