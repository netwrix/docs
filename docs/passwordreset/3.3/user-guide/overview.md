---
title: "Using Password Reset"
description: "Learn how to open the Password Reset web interface, use URL parameters to open a specific page, and find the Enroll, Reset, Unlock, and Change pages."
sidebar_position: 1
---

# Using Password Reset

Password Reset is a web application. Users can access it from a web browser, or
from the Password Reset Client. The default URL for the Web Interface
is:` http://[server]/pwreset/`
See the [Password Reset Client](/docs/passwordreset/3.3/user-guide/password-reset-client.md) topic to install and configure the client application.

You can use URL parameters to open a specific page, and to set the user and domain names. For
example: `http://[server]/pwreset/apr.dll? cmd=enroll&username=johnsmith&domain=CORP`

Where [server] is the name or IP address of the server hosting the Web Interface.

![using_npr](/images/passwordreset/3.3/administration/using_npr.webp)

Users access the Enroll, Reset, Unlock, and Change features from the menu. These features are
explained on the following pages:

- [Enroll in Password Reset](/docs/passwordreset/3.3/user-guide/enroll.md)
- [Reset a Forgotten Password](/docs/passwordreset/3.3/user-guide/reset.md)
- [Unlock Your Account](/docs/passwordreset/3.3/user-guide/unlock.md)
- [Change Your Password](/docs/passwordreset/3.3/user-guide/change.md)
- [Error Messages](/docs/passwordreset/3.3/user-guide/error-messages.md)

:::warning
The connection between the Web Interface and Password Reset Server is always encrypted.
Install an SSL certificate on the web server and use HTTPS to encrypt connections from the browser
to the web server. See the
[Installing and Using an SSL Certificate](/docs/passwordreset/3.3/configuration/securing-password-reset.md#installing-and-using-an-ssl-certificate)
for steps to install and configure an SSL certificate.
:::
