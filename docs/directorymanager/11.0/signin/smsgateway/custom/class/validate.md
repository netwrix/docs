---
title: "ShortMessage.Validate"
description: "The Validate method in Directory Manager checks message length, the MacLength property, and phone numbers, and returns True if all checks pass."
sidebar_position: 60
---

# ShortMessage.Validate

The Validate method validates the following:

- Message length should not be zero.
- Message length should not be greater than what is specified in the MacLength property.
- PhoneNumbers must be provided.
- PhoneNumber should be valid.

**Namespace:** Imanami.directorymanager.DataTransferObjects.DataContracts.SMS

**Assembly:** Imanami.directorymanager.DataTransferObjects.dll

**Syntax**

```
public bool Validate(IValidationDictionary validationDictionary)
```

**Return Value**

Type: [System.Boolean](http://msdn.microsoft.com/en-us/library/system.boolean.aspx)

True if all validation checks are passed.

See Also

- [ShortMessage class](/docs/directorymanager/11.0/signin/smsgateway/custom/class/class.md)
