---
title: "Set-PPESsprMailText"
description: "Use the Set-PPESsprMailText cmdlet to set the Entra SSPR email subject or text for a policy language in Password Policy Enforcer (PPE)."
sidebar_position: 212
---

# Set-PPESsprMailText

The **Set-PPESsprMailText** cmdlet sets the Microsoft Entra self-service password reset (SSPR) email subject or text for a policy language. An empty value clears the language override.

**SYNTAX**

**Set-PPESsprMailText** **-Language** `{English | Bulgarian | Chinese_Simplified | Chinese_Traditional | Croatian | Czech | Danish | Dutch | Estonian | Finnish | French | German | Greek | Hungarian | Italian | Japanese | Korean | Latvian | Lithuanian | Norwegian | Polish | Portuguese_Brazil | Portuguese_Portugal | Romanian | Russian | Slovak | Slovenian | Spanish | Swedish | Thai | Turkish}` **-PolicyName** `<_string_>` [**-Body** `<_string_>`] [**-Subject** `<_string_>`] [`<_CommonParameters_>`]

**PARAMETERS**

**-Language** `{English | Bulgarian | Chinese_Simplified | Chinese_Traditional | Croatian | Czech | Danish | Dutch | Estonian | Finnish | French | German | Greek | Hungarian | Italian | Japanese | Korean | Latvian | Lithuanian | Norwegian | Polish | Portuguese_Brazil | Portuguese_Portugal | Romanian | Russian | Slovak | Slovenian | Spanish | Swedish | Thai | Turkish}`

Specify the policy language. Valid values are: English, Bulgarian, Chinese_Simplified, Chinese_Traditional, Croatian, Czech, Danish, Dutch, Estonian, Finnish, French, German, Greek, Hungarian, Italian, Japanese, Korean, Latvian, Lithuanian, Norwegian, Polish, Portuguese_Brazil, Portuguese_Portugal, Romanian, Russian, Slovak, Slovenian, Spanish, Swedish, Thai, Turkish.

**-PolicyName** `<_string_>`

Specify the name of the policy.

**-Body** `<_string_>`

Specify the email body text. Use `[REASON]` in the body for the rejection message and `[USERNAME]` for the user name.

**-Subject** `<_string_>`

Specify the email subject.

`<_CommonParameters_>`

This cmdlet supports the common parameters: **Verbose**, **Debug**, **ErrorAction**,
**ErrorVariable**, **WarningAction**, **WarningVariable**, **OutBuffer**, **PipelineVariable**, and
**OutVariable**. See [about_CommonParameters](https://learn.microsoft.com/en-us/powershell/module/microsoft.powershell.core/about/about_commonparameters?view=powershell-7.5).

**EXAMPLE**

PS C:\> Set-PPESsprMailText -Language English -PolicyName "Example Policy" -Body "Example Body" -Subject "Example Subject"

```text
PolicyName     Language Subject         Body
----------     -------- -------         ----
Example Policy English  Example Subject Example Body
```
