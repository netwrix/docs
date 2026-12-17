---
title: "ISmsGateway.ProxyUsername"
description: "Get or set the user name used to connect to a proxy server that requires a user name and password with the Directory Manager ISmsGateway interface."
sidebar_position: 80
---

# ISmsGateway.ProxyUsername

Gets or sets the user name for connecting to the proxy server.

**Namespace:** Imanami.PublicInterfaces

**Assembly:** Imanami.PublicInterfaces.dll

**Syntax**

```
string ProxyUsername { get; set; }
```

**Return Value**

Type: [System.String](http://msdn.microsoft.com/en-us/library/system.string.aspx)

The user name of the proxy account.

**Remarks**

Use this property if your proxy server requires a user name and password for connecting to it.

**See Also**

- [Implement and Deploy a Custom SMS Gateway](/docs/directorymanager/11.0/signin/smsgateway/implementcustom.md)
