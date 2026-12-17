---
title: "ShortMessage.Validate"
description: "Learn how the Directory Manager Validate method checks message length and phone numbers and returns True if all validation checks pass."
sidebar_position: 60
---

# ShortMessage.Validate

The Validate method validates the following:

- Message length shouldn't be zero.
- Message length shouldn't be greater than what is specified in the MacLength property.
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