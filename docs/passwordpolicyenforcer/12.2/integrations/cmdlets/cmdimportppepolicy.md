---
title: "Import-PPEPolicy"
description: "Learn how to use the Import-PPEPolicy cmdlet to import a Password Policy Enforcer policy from a file, with syntax, the -File parameter, and an example."
sidebar_position: 170
---

# Import-PPEPolicy

The **Import-PPEPolicy** cmdlet imports a Password Policy Enforcer policy from a file.

:::note
This cmdlet calls the **PPE Tool**. You must be an administrator to run this cmdlet. Start
PowerShell with the **Run as Administrator** option.
:::


**SYNTAX**

**Import-PPEPolicy** **-File**] `<_string_>` [`<_CommonParameters_>`]

**PARAMETERS**

**-File** `<_string_>`

Name of the policy file. Can also use **-F** or **-f**.

`<_CommonParameters_>`

This cmdlet supports the common parameters: **Verbose**, **Debug**, **ErrorAction**,
**ErrorVariable**, **WarningAction**, **WarningVariable**, **OutBuffer**, **PipelineVariable**, and
**OutVariable**. See [about_CommonParameters](https://learn.microsoft.com/en-us/powershell/module/microsoft.powershell.core/about/about_commonparameters?view=powershell-7.5).

**EXAMPLE**

PS C:\> Import-PPEPolicy -File "C:\PPE\EvalPolicy"

Config import successful.
