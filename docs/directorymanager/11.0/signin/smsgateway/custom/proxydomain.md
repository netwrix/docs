---
title: "ISmsGateway.ProxyDomain"
description: "Get or set the domain name or IP address of the proxy server used for SMS gateway communication with the ProxyDomain property in Directory Manager."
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

If communication with the SMS gateway is through a proxy server, this property can be used to set
the domain name or IP address of that proxy server.

**See Also**

- [Implement and Deploy a Custom SMS Gateway](/docs/directorymanager/11.0/signin/smsgateway/implementcustom.md)
