---
title: "Discovery service certificates"
description: "Learn why a Password Secure discovery service certificate needs no renewal and must be transferred when the database moves to another server."
sidebar_position: 40
---

# Discovery service certificates

## Discovery service certificate overview

If a discovery service is created, a corresponding certificate is also created:

![installation_with_parameters_202](/images/passwordsecure/9.2/configuration/server_manager/certificates/installation_with_parameters_202.webp)

:::note
The discovery service certificate can't be replaced by your own certificate.
:::

:::note
The certificates for the discovery service have an expiry date. However, this isn't checked.
The certificate thus doesn't need to be renewed.
:::

:::warning
If the database is being moved to another server, it is **essential that the discovery
service certificate is also transferred!**
:::

#### Exporting and importing the certificate

The section [Certificates](/docs/passwordsecure/9.3/configuration/servermanager/certificates/certificates.md)explains how to back up the certificate and link it
again.
