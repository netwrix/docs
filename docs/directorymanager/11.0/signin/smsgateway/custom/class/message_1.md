---
title: "SendSmsMessageResult.Message"
description: "Find the ShortMessage object that the ISmsGateway.SendShortMessage method processed, with its syntax, namespace, and return value in Directory Manager."
sidebar_position: 20
---

# SendSmsMessageResult.Message

Returns the
[ShortMessage class](/docs/directorymanager/11.0/signin/smsgateway/custom/class/class.md)
object processed by the
[ISmsGateway.SendShortMessage](/docs/directorymanager/11.0/signin/smsgateway/custom/sendshortmessage.md)
method.

**Namespace:** Imanami.directorymanager.DataTransferObjects.DataContracts.SMS

**Assembly:** Imanami.directorymanager.DataTransferObjects.dll

**Syntax**

```
public ShortMessage Message;
```

**Return Value**

Type: Imanami.directorymanager.DataTransferObjects.DataContracts.SMS.ShortMessage

Object containing elements of the text message.

See Also

- [SendSmsMessageResult class](/docs/directorymanager/11.0/signin/smsgateway/custom/class/class_1.md)
- [ShortMessage class](/docs/directorymanager/11.0/signin/smsgateway/custom/class/class.md)
- [Implement and Deploy a Custom SMS Gateway](/docs/directorymanager/11.0/signin/smsgateway/implementcustom.md)
