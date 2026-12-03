---
title: "ISmsGateway.ProxyPassword"
description: "Get or set the password of the user account that connects to the proxy server when it requires a user name and password in Directory Manager."
sidebar_position: 60
---

# ISmsGateway.ProxyPassword

Gets or sets the password of the user account that will be used for connecting to the proxy server.

**Namespace:** Imanami.PublicInterfaces

**Assembly:** Imanami.PublicInterfaces.dll

**Syntax**

```
string ProxyPassword { get; set; }
```

**Return Value**

Type: [System.String](http://msdn.microsoft.com/en-us/library/system.string.aspx)

The password of the proxy account.

**Remarks**

Use this property if your proxy server requires a user name and password for connecting to it.

**See Also**

- [Implement and Deploy a Custom SMS Gateway](/docs/directorymanager/11.0/signin/smsgateway/implementcustom.md)
