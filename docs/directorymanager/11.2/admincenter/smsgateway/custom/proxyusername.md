---
title: "ISmsGateway.ProxyUsername"
description: "Learn how the ISmsGateway.ProxyUsername property gets or sets the user name for connecting to a proxy server in Directory Manager when it requires a password."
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