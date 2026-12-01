---
title: "ISmsGateway.ProxyDomain"
description: "Use the ISmsGateway.ProxyDomain property in Directory Manager to get or set the domain name or IP address of the proxy server for the SMS gateway."
sidebar_position: 40
---

# ISmsGateway.ProxyDomain

Gets or sets the domain name or IP address of the proxy server.

**Namespace:** Imanami.PublicInterfaces

**Assembly:** Imanami.PublicInterfaces.dll

**Syntax**

```
string ProxyDomain { get; set; }
```

**Return Value**

Type: [System.String](http://msdn.microsoft.com/en-us/library/system.string.aspx)

The domain name or IP address of the proxy server.

**Remarks**

If communication with the SMS gateway is through a proxy server, use this property to set
the domain name or IP address of that proxy server.