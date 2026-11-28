---
document type: cmdlet
external help file: Imanami.GroupID.Management.dll-Help.xml
HelpUri: https://docs.netwrix.com/docs/directorymanager/11_2/managementshell/general/getdatasource
Locale: en-US
Module Name: Imanami.GroupID.Management
ms.date: 11/27/2026
PlatyPS schema version: 2024-05-01
title: Get-DataSource
description: "List Directory Manager data sources, filter them by type, or get one data source by ID."
keywords:
  - Get-DataSource
  - data sources
  - data source type
  - Management Shell
---

# Get-DataSource

## SYNOPSIS

Gets Directory Manager data sources.

## SYNTAX

### __AllParameterSets

```
Get-DataSource [-Type <string>] [-Id <string>] [-IdentityStoreId <int>]
 [-SecurityToken <CustomClaimsPrincipal>] [-Credential <pscredential>]
```

## ALIASES

None.

## DESCRIPTION

Gets data sources. This command doesn't change anything.

If you specify neither Type nor Id, the command returns all data sources. Use Type to return the data sources of one type. Use Id to get one data source, including its file path and file server values.

You can't use Type and Id together. If you do, the command stops with an error.

## EXAMPLES

### Example 1: Get all data sources

This command returns all data sources.

```powershell
Get-DataSource
```

### Example 2: Get data sources of one type

This command returns the Excel data sources.

```powershell
Get-DataSource -Type "Excel"
```

### Example 3: Get one data source

This command returns the data source whose ID is 1.

```powershell
Get-DataSource -Id "1"
```

## PARAMETERS

### -Credential

The credentials to run this command under, as a PSCredential object. They take effect only when you also set IdentityStoreId to a value greater than 0. SecurityToken takes precedence if you supply it.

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

### -Id

The numeric ID of the data source to get. You can't use Id with Type. Run Get-DataSource without Id to find the value in the Id property.

```yaml
Type: System.String
DefaultValue: ''
SupportsWildcards: false
Aliases:
- dataSrcId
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

The ID of the identity store to authenticate against with the credentials in Credential. It takes effect for sign-in only when you also supply Credential.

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

A security token (CustomClaimsPrincipal object) whose context the command runs in.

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

### -Type

The type of data source to return. Accepted values are Excel, Access, MSSQL, Text, Oracle, ODBC, and SCIM. The values are case-sensitive. You can't use Type with Id.

```yaml
Type: System.String
DefaultValue: ''
SupportsWildcards: false
Aliases:
- dataSrcType
ParameterSets:
- Name: (All)
  Position: Named
  IsRequired: false
  ValueFromPipeline: false
  ValueFromPipelineByPropertyName: false
  ValueFromRemainingArguments: false
DontShow: false
AcceptedValues:
- Excel
- Access
- MSSQL
- Text
- Oracle
- ODBC
- SCIM
HelpMessage: ''
```

### CommonParameters

This cmdlet supports the common parameters: -Debug, -ErrorAction, -ErrorVariable,
-InformationAction, -InformationVariable, -OutBuffer, -OutVariable, -PipelineVariable,
-ProgressAction, -Verbose, -WarningAction, and -WarningVariable. For more information, see
[about_CommonParameters](https://go.microsoft.com/fwlink/?LinkID=113216).

## INPUTS

### None

You can't pipe objects to this command.

## OUTPUTS

### System.Object

The command returns objects of anonymous .NET types. Without Id, it returns one object for each data source, with the Id, Name, Type, ProviderTypeName, CreatedAt, and UpdatedAt properties. With Id, one object with the Id, Name, Type, CreatedAt, UpdatedAt, FilePath, and FileServer properties. CreatedAt and UpdatedAt are text in local time. UpdatedAt is empty if there's no last update date. FilePath and FileServer come from the configuration values of the data source.

### System.String

If the request fails, the command writes the error message as text.

## NOTES

None.

## RELATED LINKS

- [General commands](/docs/directorymanager/11.2/managementshell/general/overview.md)
