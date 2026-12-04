---
title: "MailSetting"
description: "Set the MailSetting properties in Usercube, including Identifier, LanguageCode, and MailProperty for notification emails, with an example."
sidebar_position: 6
---

 


## Examples
The following example indicates that notifications for users from `Directory_User` are to be sent to the email addresses contained by the `Email` property.

```xml
<MailSetting MailProperty="Directory_User:Email"/>
```


## Properties

|Property|Details|
|---|---|
| Identifier <span class="optionalAttribute">default value: MailSettings</span> | **Type:** String **Description:** Unique identifier of the setting. |
| LanguageCode optional | **Type:** String **Description:** Language code for the notifications sent by server-side tasks, formatted using the ISO 639-1 standard. For example, "en-US" represents American English. |
| MailProperty optional | **Type:** String **Description:** Property whose values are to be used by Usercube to send emails. |

