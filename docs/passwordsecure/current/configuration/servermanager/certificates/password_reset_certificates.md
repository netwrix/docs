---
title: "Password Reset certificates"
description: "Learn how Netwrix Password Secure creates a certificate for each Password Reset, how expiry dates are handled, and why to transfer it when moving the database."
sidebar_position: 50
---

# Password Reset certificates

## Netwrix Password Secure certificate overview

If a [Password Reset](/docs/passwordsecure/current/configuration/advancedview/clientmodule/passwordreset/password_reset.md) is created,
a corresponding certificate is created. This ensures that the passwords are transferred in encrypted
form.

![password-reset](/images/passwordsecure/9.2/configuration/server_manager/certificates/password-reset.webp)

:::note
The Password Reset certificate can't be replaced by your own certificate.
:::

:::note
The certificates for the Password Reset have an expiry date. However, this isn't checked. The
certificate thus doesn't need to be renewed.
:::

**CAUTION:** If the database is being moved to another server, it is essential that all Password
Reset certificate is also transferred.

#### Exporting and importing the certificate

The section [Certificates](/docs/passwordsecure/current/configuration/servermanager/certificates/certificates.md)explains how to back up the certificate and link it
again.
