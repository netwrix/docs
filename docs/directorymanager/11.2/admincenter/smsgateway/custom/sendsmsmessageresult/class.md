---
title: "ShortMessage class"
description: "Review the Directory Manager ShortMessage class, a DTO for text messages, with its access code, message, phone number, and reference ID members."
sidebar_position: 150
---

# ShortMessage class

ShortMessage is a DTO (Data Transfer Object) class that defines the elements of the text message.

Following is a list of its members with description:

- [ShortMessage.AccessCode](/docs/directorymanager/11.2/admincenter/smsgateway/custom/shortmessage/accsscode.md)
- [ShortMessage.MaxLength](/docs/directorymanager/11.2/admincenter/smsgateway/custom/shortmessage/maxlength.md)
- [ShortMessage.Message](/docs/directorymanager/11.2/admincenter/smsgateway/custom/shortmessage/message.md)
- [ShortMessage.PhoneNumbers](/docs/directorymanager/11.2/admincenter/smsgateway/custom/shortmessage/phonenumbers.md)
- [ShortMessage.ReferenceId](/docs/directorymanager/11.2/admincenter/smsgateway/custom/shortmessage/referenceid.md)
- [ShortMessage.Validate](/docs/directorymanager/11.2/admincenter/smsgateway/custom/shortmessage/validate.md)

| Member                                                | Description                                                                                                                   |
| ----------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------- |
| [ShortMessage.AccessCode](/docs/directorymanager/11.2/admincenter/smsgateway/custom/shortmessage/accsscode.md) property     | Gets or sets the confirmation code that will be sent to registered mobile phone users.                                        |
| [ShortMessage.MaxLength](/docs/directorymanager/11.2/admincenter/smsgateway/custom/shortmessage/maxlength.md) property       | Defines the maximum length of an SMS message.                                                                                 |
| [ShortMessage.Message](/docs/directorymanager/11.2/admincenter/smsgateway/custom/shortmessage/message.md) property           | Gets or sets the supporting message text that will be sent to registered mobile phone users along with the confirmation code. |
| [ShortMessage.PhoneNumbers](/docs/directorymanager/11.2/admincenter/smsgateway/custom/shortmessage/phonenumbers.md) property | Gets or sets the list of phone numbers to send the message to.                                                                |
| [ShortMessage.ReferenceId](/docs/directorymanager/11.2/admincenter/smsgateway/custom/shortmessage/referenceid.md) property   | Gets or sets the reference ID for the text message.                                                                           |
| [ShortMessage.Validate](/docs/directorymanager/11.2/admincenter/smsgateway/custom/shortmessage/validate.md) method           | Validates various elements in an SMS message, such as message length and phone number.                                        |