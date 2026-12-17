---
title: "Get-PPESsprMailText"
description: "Use the Get-PPESsprMailText cmdlet to get the Entra SSPR email subject and text for a policy language in Password Policy Enforcer (PPE)."
sidebar_position: 142
---

# Get-PPESsprMailText

The **Get-PPESsprMailText** cmdlet gets the Microsoft Entra self-service password reset (SSPR) email subject and text for a policy language.

**SYNTAX**

**Get-PPESsprMailText** **-Language** `{English | Bulgarian | Chinese_Simplified | Chinese_Traditional | Croatian | Czech | Danish | Dutch | Estonian | Finnish | French | German | Greek | Hungarian | Italian | Japanese | Korean | Latvian | Lithuanian | Norwegian | Polish | Portuguese_Brazil | Portuguese_Portugal | Romanian | Russian | Slovak | Slovenian | Spanish | Swedish | Thai | Turkish}` **-PolicyName** `<_string_>` [`<_CommonParameters_>`]

**PARAMETERS**

**-Language** `{English | Bulgarian | Chinese_Simplified | Chinese_Traditional | Croatian | Czech | Danish | Dutch | Estonian | Finnish | French | German | Greek | Hungarian | Italian | Japanese | Korean | Latvian | Lithuanian | Norwegian | Polish | Portuguese_Brazil | Portuguese_Portugal | Romanian | Russian | Slovak | Slovenian | Spanish | Swedish | Thai | Turkish}`

Specify the policy language. Valid values are: English, Bulgarian, Chinese_Simplified, Chinese_Traditional, Croatian, Czech, Danish, Dutch, Estonian, Finnish, French, German, Greek, Hungarian, Italian, Japanese, Korean, Latvian, Lithuanian, Norwegian, Polish, Portuguese_Brazil, Portuguese_Portugal, Romanian, Russian, Slovak, Slovenian, Spanish, Swedish, Thai, Turkish.

**-PolicyName** `<_string_>`

Specify the name of the policy.

`<_CommonParameters_>`

This cmdlet supports the common parameters: **Verbose**, **Debug**, **ErrorAction**,
**ErrorVariable**, **WarningAction**, **WarningVariable**, **OutBuffer**, **PipelineVariable**, and
**OutVariable**. See [about_CommonParameters](https://learn.microsoft.com/en-us/powershell/module/microsoft.powershell.core/about/about_commonparameters?view=powershell-7.5).

**EXAMPLE**

PS C:\> Get-PPESsprMailText -Language English -PolicyName "ExamplePolicy"

```text
PolicyName Language Subject Body
---------- -------- ------- ----
Policy     English
```
