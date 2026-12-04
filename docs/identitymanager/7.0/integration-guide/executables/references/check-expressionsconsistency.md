---
title: "Usercube-Check-ExpressionsConsistency"
description: "Use the Usercube-Check-ExpressionsConsistency tool to check C# expressions for compatibility with Identity Manager, with example command and arguments."
sidebar_position: 390
---

# Usercube-Check-ExpressionsConsistency

This tool is used to check the C# expressions consistency.

## Examples

The following example checks the C# expressions compatibility with Identity Manager.

Replace code attributes enclosed with `<>` with a custom value before entering the script in the command line.

```shell
.\Usercube-Check-ExpressionsConsistency.exe --database-connection-string "data source=.;Database=UsercubeV5demo;Integrated Security=SSPI;Min Pool Size=10;Encrypt=false" --output-path "C:\UsercubeDemo\Dump"
```

In case errors are found they will be displayed as:

```xml
In Custom/User/Directory User Connector.xml(12), Method "System.Linq.Enumerable.MaxBy" cannot be called on entities.
```

## Arguments

 | Argument Name | Type | Description | 
 | --- | --- | --- | 
 | --database-connection-string required | String | SQL database connection string. | 
 | --output-path | String | Full path of the folder in which the file containing expression compilation errors will be saved. | 
