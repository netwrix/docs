---
document type: cmdlet
external help file: Imanami.GroupID.Management.dll-Help.xml
HelpUri: https://docs.netwrix.com/docs/directorymanager/11_2/managementshell/identitystore/setlogsettings
Locale: en-US
Module Name: Imanami.GroupID.Management
ms.date: 11/27/2026
PlatyPS schema version: 2024-05-01
title: Set-LogSettings
description: "Sets the file and Windows logging levels in Directory Manager configuration files in the Management Shell module folder."
keywords:
  - Set-LogSettings
  - log settings
  - logging level
  - configuration files
  - PowerShell cmdlet
---

# Set-LogSettings

## SYNOPSIS

Sets the file and Windows logging levels.

## SYNTAX

### __AllParameterSets

```
Set-LogSettings -IdentityStoreName <string> [-FileLoggingEvent <string>]
 [-WindowsLoggingEvent <string>]
```

## ALIASES

None.

## DESCRIPTION

Set-LogSettings overwrites the logging levels in Directory Manager configuration files on the computer where you run it. It looks for these configuration files: Imanami.GroupID.Snapin.dll.config, Imanami.GroupID.Reporting.exe.config, Imanami.EmailService.exe.config, Imanami.GroupID.Management.dll.config, Imanami.GroupID.Synchronize.exe.config, and imanami.groupid.taskScheduler.exe.config in the folder of the Management Shell module, and web.config in its GroupIDDataService and GroupIDSecurityService subfolders. It changes only the files that it finds. The command also records the change in the history of the identity store that you specify.

If the command finds none of the configuration files, it changes nothing and returns nothing.

## EXAMPLES

### Example 1: Log warnings

This example sets the file logging level and the Windows logging level to Warn, and records the change in the history of the AdStore9 identity store.

```powershell
Set-LogSettings -IdentityStoreName "AdStore9" -FileLoggingEvent Warn -WindowsLoggingEvent Warn
```

### Example 2: Use different levels for files and Windows

This example sets file logging to Debug and Windows logging to Error, and records the change in the history of the AdStore9 identity store.

```powershell
Set-LogSettings -IdentityStoreName "AdStore9" -FileLoggingEvent Debug -WindowsLoggingEvent Error
```

## PARAMETERS

### -FileLoggingEvent

Specifies the file logging level: All, Debug, Info, Warn, Error, or Off.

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
- All
- Debug
- Info
- Warn
- Error
- Off
HelpMessage: ''
```

### -IdentityStoreName

Specifies the name of the identity store in whose history the command records the change.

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

### -WindowsLoggingEvent

Specifies the Windows logging level: FailureAudit, SuccessAudit, Info, Warn, or Error.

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

The message "Logging settings updated." after the command saves the files. If it finds no configuration files, it returns nothing.

## NOTES

Get-LogSettings reads the settings of a client deployment, not the local configuration files that Set-LogSettings changes.

You can't run this cmdlet while you're connected to an identity store of the Directory Manager (GroupID) provider type.

## RELATED LINKS

- [Get-LogSettings](/docs/directorymanager/11.2/managementshell/identitystore/getlogsettings.md)
- [Get-Client](/docs/directorymanager/11.2/managementshell/identitystore/getclient.md)
